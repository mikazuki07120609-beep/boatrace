#!/usr/bin/env python3
"""その日のレースの直前情報と結果を、締切の前後に公式サイトから読み取る(GitHub Actions で開催中ずっと動かす)。

公式の配布ファイル(番組表・競走成績)には、直前情報(展示タイム・スタート展示など)と、
レース直後の結果(払戻金)がないので、BOAT RACE オフィシャルウェブサイトの各レースのページを読む。
サーバーに負担をかけないよう、
  - 直前情報: 締切の20分前から締切の3分後までのレースだけ、出るまで2分おきに読む(1レース多くても十数回)
  - 結果: 締切の3分後から、出るまで2分おきに読む(1レース1回で取れることが多い)
  - 読むたびに数秒あける
締切の時刻は、読んだページの上にある公式の「締切予定時刻」(レースが遅れると変わる)に合わせ、番組表の時刻は使わない。
読み取った内容は data/live/YYYYMMDD/{場コード}.json に入れ、すぐにリポジトリへ送る。
公式の締切が番組表と違うレースは、data/live/YYYYMMDD/dl.json にもまとめる(開催一覧のページが読む)。
レースのページは、このファイルを開くたびに読みに来る(サイトを作り直さなくても、展示と結果が出る)。
秘密の値があれば、同じファイルを Cloudflare R2 にも置く(scripts/r2.py。ページは先にそちらを読む)。

実行が遅れて始まった・止まっていた間のレースも、締切を過ぎてから直前情報・結果を読みに行って取り直す(取りこぼしの取り直し)。

  python3 scripts/live.py --loop 345          # 345分まで(今日の分が終わっても夜のあいだも待ち、朝5時から次の日の分を始める)
  python3 scripts/live.py --once              # 1回だけ
  python3 scripts/live.py --backfill 3 --push # 昨日から3日前までの取りこぼしを取り直す(past.yml の mode=live)
  python3 scripts/live.py --parse before FILE # 保存したページを読み取って表示(確認用)
"""
import argparse
import datetime as dt
import html as htmlmod
import json
import os
import re
import subprocess
import sys
import time
import urllib.request

from common import DATA, JST, PROGRAM, ROOT, deadline_of, load_json, merge_deadlines, parse_deadlines, save_json, zen2han
import r2

LIVE = DATA / "live"
URL = "https://www.boatrace.jp/owpc/pc/race/{page}?rno={no}&jcd={jcd}&hd={ymd}"
UA = "suimen-note/1.0 (+https://suimennote.com/)"
WAIT_SEC = 2              # 読むたびにあける秒数
CYCLE_SEC = 60            # 一回りの間隔(出たらすぐ取り込めるよう、1分ごと)
BEFORE_FROM = 25          # 締切の何分前から直前情報を読みに行くか(展示はおおむね締切の10〜18分前に出る)
BEFORE_UNTIL = -3         # 締切の何分後まで直前情報を待つか
RESULT_AFTER = 3          # 締切の何分後から結果を読みに行くか
RESULT_GIVEUP = 120       # 締切の何分後まで結果を待つか
MAX_TRIES = {"b": 32, "r": 90, "l": 2, "o": 15}
# 場が自分のサイトで出している、展示航走の計測タイム(オリジナル展示データ: 一周・半周・まわり足・直線)。場ごとに測り方が違うので、6艇の中で比べる
ORIG_URL = {
    "01": "http://www.kiryu-kyotei.com/modules/yosou/cyokuzen.php?day={ymd}&race={no}",
    "06": "https://www.boatrace-hamanako.jp/modules/yosou/group-cyokuzen.php?day={ymd}&race={no}&kind=2",
    "10": "https://www.boatrace-mikuni.jp/modules/yosou/group-cyokuzen.php?day={ymd}&race={no}&kind=2",
    "11": "https://www.boatrace-biwako.jp/modules/yosou/cyokuzen.php?day={ymd}&race={no}&if=0&kind=2",
    "13": "https://boatrace-amagasaki.jp/modules/yosou/group-cyokuzen.php?day={ymd}&race={no}&kind=2",
    "14": "https://www.n14.jp/modules/yosou/group-cyokuzen.php?day={ymd}&race={no}&kind=2",
    "18": "https://www.boatrace-tokuyama.jp/modules/yosou/tenji.php?day={ymd}&race={no}&kind=2",
    "20": "https://www.wmb.jp/modules/yosou/group-cyokuzen.php?day={ymd}&race={no}&kind=2",
}
LIST_AHEAD = 240          # 締切の何分前から出走表(F・Lの回数)を読みに行くか
LIST_PER_CYCLE = 3        # 出走表は急がないので、1回りに読む数を絞る
# 取りこぼしの取り直し: 実行が遅れて始まった・止まっていた間のレースは、締切を過ぎてからでも公式のページに残っているので読みに行く
# (直前情報・結果・オリジナル展示。大文字が取り直しで、読むページは小文字の方と同じ)。今のレースを先に読み、1回りに読む数を絞る
LATE = {"B": "b", "R": "r", "O": "o"}
LATE_TRIES = {"B": 3, "R": 3, "O": 2}
LATE_PER_CYCLE = 8
LATE_BUDGET = 16          # 1回りに読むページの目安。今のレースで読むものが多い回は、取り直しを減らす(少なくとも2つ)
CM_CARD = ("06", "08", "10", "13", "14", "20", "23")   # 出走表に選手コメントがある場(scripts/comments.py の CARD_URL と同じ)
CM_LIST = ("07", "21")                                    # 全選手の一覧の場(同じく LIST_URL)
CM_PER_CYCLE = 3          # 選手コメント(scripts/comments.py)は急がないので、1回りに読む数を絞る
CM_LIST_RACES = (1, 4, 7, 10)   # 一覧の場(蒲郡・芦屋)は、このレースの前に読み直す
IDLE_SEC = 600            # 夜(今日の分が終わってから朝5時まで)は読みに行かず、この間隔で待つ
WATCH_SEC = 600           # オッズの取り込みが止まっていないかを見る間隔
KIM = {"逃げ": "逃げ", "まくり": "捲り", "差し": "差し", "まくり差し": "捲り差し", "抜き": "抜き", "恵まれ": "恵まれ"}


# ---------------------------------------------------------------- 読み取り
def _text(s: str) -> str:
    s = re.sub(r"<[^>]+>", "", s)
    return htmlmod.unescape(s).replace("　", " ").replace("\xa0", " ").strip()


def _num(s: str):
    try:
        return float(_text(s).replace("kg", "").strip())
    except ValueError:
        return None


def _st(s: str):
    """スタートのタイミング(".09"、フライングは "F.03" → -0.03)。読めなければ None。"""
    t = _text(s).replace(" ", "")
    m = re.match(r"(F)?(\d?)\.(\d{2})", t)
    if not m:
        return None
    v = float(f"{m.group(2) or 0}.{m.group(3)}")
    return -v if m.group(1) else v


def parse_before(page: str) -> dict | None:
    """直前情報のページ。展示がまだなら ready=False(展示タイムもスタート展示も空)。"""
    if "is-boatColor1" not in page:
        return None
    out = {"ex": {}, "tilt": {}, "prop": {}, "parts": {}, "weight": {}, "adj": {}, "course": [], "est": {}, "weather": {}}
    for tb in re.findall(r'<tbody class="is-fs12[^"]*">(.*?)</tbody>', page, re.S):
        m = re.search(r"is-boatColor(\d)", tb)
        trs = re.findall(r"<tr>(.*?)</tr>", tb, re.S)
        if not m or not trs:
            continue
        tds = re.findall(r"<td[^>]*>(.*?)</td>", trs[0], re.S)
        if len(tds) < 8:
            continue
        w = m.group(1)
        if "欠場" in _text(tb):                          # 欠場の艇(スタート展示にも出ない)
            out.setdefault("absent", []).append(int(w))
        out["weight"][w] = _num(tds[3])
        out["ex"][w] = _num(tds[4])
        out["tilt"][w] = _num(tds[5])
        out["prop"][w] = _text(tds[6])
        out["parts"][w] = [_text(x) for x in re.findall(r'<span class="label4[^"]*">(.*?)</span>', tds[7], re.S)]
        if len(trs) >= 3:
            t3 = re.findall(r"<td[^>]*>(.*?)</td>", trs[2], re.S)
            if t3:
                out["adj"][w] = _num(t3[0])
    # スタート展示(上から1コース、2コース…の順)。フライングは F.01 のように出る
    for blk in re.findall(r'<div class="table1_boatImage1">(.*?)</div>', page, re.S):
        m = re.search(r'table1_boatImage1Number is-type\d">\s*(\d)\s*<', blk)
        if not m:
            continue
        t = re.search(r'table1_boatImage1Time[^"]*">(.*?)</span>', blk, re.S)
        out["course"].append(int(m.group(1)))
        out["est"][m.group(1)] = _st(t.group(1)) if t else None
    # 水面気象
    W = out["weather"]
    m = re.search(r"水面気象情報\s*(?:&nbsp;|\s|　)*(\d+R|\d{1,2}:\d{2})", page)
    W["at"] = m.group(1) if m else None
    for unit, key in (("is-direction", "temp"), ("is-wind", "wind"), ("is-waterTemperature", "water"), ("is-wave", "wave")):
        m = re.search(r'weather1_bodyUnit %s">.*?weather1_bodyUnitLabelData">(.*?)</span>' % unit, page, re.S)
        if m:
            v = re.sub(r"[^\d.\-]", "", _text(m.group(1)))
            W[key] = float(v) if v not in ("", ".", "-") else None
    m = re.search(r'weather1_bodyUnit is-weather">.*?weather1_bodyUnitLabelTitle">(.*?)</span>', page, re.S)
    W["weather"] = _text(m.group(1)) if m else None
    m = re.search(r'is-wind(\d+)"', page)
    W["wind_icon"] = int(m.group(1)) if m else None          # 風向の矢印(場の図に対する向き)
    m = re.search(r'is-direction(\d+)"', page)
    W["dir_icon"] = int(m.group(1)) if m else None
    n_ex = sum(1 for v in out["ex"].values() if v is not None)
    out["ready"] = n_ex >= 4 and len(out["course"]) >= n_ex
    return out


def parse_result(page: str) -> dict | None:
    """結果のページ。まだ出ていなければ None。"""
    rows = re.findall(r'<td class="is-fs14">([^<]*)</td>\s*<td class="is-fs14 is-fBold is-boatColor(\d)">\s*(\d)\s*</td>'
                      r'\s*<td class="is-p10-0">\s*<span class="is-fs12">\s*(\d+)\s*</span>.*?</td>\s*<td>([^<]*)</td>', page, re.S)
    if not rows:
        return None
    order = []
    for rk, _, waku, toban, tm in rows:
        r = zen2han(_text(rk))
        order.append({"rank": int(r) if r.isdigit() else None, "status": None if r.isdigit() else r,
                      "waku": int(waku), "toban": toban, "time": _text(tm) or None})
    out = {"order": order, "tri": None, "pay": None, "pop": None, "kimarite": None, "course": [], "st": {}}
    m = re.search(r'<td rowspan="2">3連単</td>(.*?)</tr>', page, re.S)
    if m:
        seg = m.group(1)
        nums = re.findall(r'numberSet1_number is-type\d">\s*(\d)', seg)
        pay = re.search(r'is-payout1">\s*&yen;([\d,]+)', seg)
        tds = re.findall(r"<td>\s*(\d+)\s*</td>", seg)
        if len(nums) == 3:
            out["tri"] = [int(x) for x in nums]
        if pay:
            out["pay"] = int(pay.group(1).replace(",", ""))
        if tds:
            out["pop"] = int(tds[-1])
    m = re.search(r"<th>決まり手</th>.*?<td[^>]*>(.*?)</td>", page, re.S)
    if m:
        k = _text(m.group(1))
        out["kimarite"] = KIM.get(k, k or None)
    for blk in re.findall(r'<div class="table1_boatImage1[^"]*">(.*?)</div>', page, re.S):
        m = re.search(r'table1_boatImage1Number is-type\d">\s*(\d)\s*<', blk)
        t = re.search(r'table1_boatImage1TimeInner[^"]*">(.*?)<', blk, re.S)
        if not m:
            continue
        out["course"].append(int(m.group(1)))
        out["st"][m.group(1)] = _st(t.group(1)) if t else None
    m = re.search(r"<th>備考</th>.*?<td[^>]*>(.*?)</td>", page, re.S)
    note = _text(m.group(1)) if m else ""
    if note:
        out["note"] = note
    return out


def parse_racelist(page: str) -> dict:
    """出走表のページから、選手ごとの今期のフライング・出遅れの回数と平均ST {登番: [F, L, 平均ST]}。"""
    out = {}
    for tb in re.findall(r'<tbody class="\s*is-fs12">(.*?)</tbody>', page, re.S):
        t = re.search(r"profile\?toban=(\d+)", tb)
        m = re.search(r'<td class="is-lineH2" rowspan="4">\s*F(\d+)\s*<br\s*/?>\s*L(\d+)\s*<br\s*/?>\s*([\d.\-]+)', tb)
        if t and m:
            try:
                st = float(m.group(3))
            except ValueError:
                st = None
            out[t.group(1)] = [int(m.group(1)), int(m.group(2)), st]
    return out


def parse_span(page: str, day: dt.date) -> dict | None:
    """ページの上にある節の日付の並び(「10月18日 初日」…「10月23日 最終日」)から、節の初日と最終日。読めなければ None。
    準優の勝負駆け(予選の最終日はふつう最終日の2日前)を出すのに使う。"""
    text = " ".join(htmlmod.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"<script.*?</script>", " ", page, flags=re.S | re.I))).split())
    text = zen2han(text)

    def at(label: str):
        m = re.search(r"(\d{1,2})(?:月|/)(\d{1,2})日?\s*" + label, text)
        if not m:
            return None
        mo, d = int(m.group(1)), int(m.group(2))
        y = day.year + (1 if mo < day.month - 6 else -1 if mo > day.month + 6 else 0)
        try:
            return dt.date(y, mo, d)
        except ValueError:
            return None
    first, last = at("初日"), at("最終日")
    if not first or not last or not (first <= day <= last) or (last - first).days > 9:
        return None
    return {"first": first.isoformat(), "last": last.isoformat()}


ORIG_LABELS = {"一周": "lap", "半周": "half", "まわり足": "turn", "直線": "line"}


def _cells(tr: str) -> list:
    return [" ".join(htmlmod.unescape(re.sub(r"<[^>]+>", " ", c)).replace("\u3000", " ").split())
            for c in re.findall(r"<t[hd][^>]*>(.*?)</t[hd]>", tr, re.S | re.I)]


def parse_orig(page: str) -> dict | None:
    """場のサイトの直前情報ページから、オリジナル展示データ {lap/half/turn/line: {枠: 秒}}。まだ出ていなければ None。
    見出しの並び(一周・半周・まわり足・直線)を読み、各艇の行の展示タイムのすぐ後ろから、その順に数字を取る。"""
    page = re.sub(r"<script.*?</script>", " ", page, flags=re.S | re.I)
    trs = re.findall(r"<tr[^>]*>(.*?)</tr>", page, re.S | re.I)
    order = None
    for tr in trs:
        txt = " ".join(_cells(tr)).replace(" ", "")
        if "まわり足" not in txt:
            continue
        found = []
        for m in re.finditer(r"一周|半周|まわり足|直線", txt):
            k = ORIG_LABELS[m.group(0)]
            if k not in found:
                found.append(k)
        order = found
        break
    if not order:
        return None
    out = {k: {} for k in order}
    for tr in trs:
        cs = _cells(tr)
        if len(cs) < 4:
            continue
        waku = next((int(c) for c in cs[:2] if re.fullmatch(r"[1-6]", c)), None)
        if waku is None:
            continue
        nums = [float(c) if re.fullmatch(r"-?\d+\.\d{1,2}", c) else None for c in cs]
        def follows(i: int) -> bool:            # すぐ後ろに、見出しの数だけ数字が並んでいるか
            return len(nums) > i + len(order) and all(nums[i + 1 + j] is not None for j in range(len(order)))
        ix = next((i for i, x in enumerate(nums) if i >= 2 and x is not None and 6.0 <= x <= 7.6 and follows(i)), None)
        if ix is None:                          # 展示タイムが「-.--」のページ(鳴門の過去の日など): その印のすぐ後ろから
            ix = next((i for i, c in enumerate(cs) if i >= 2 and re.fullmatch(r"-\.-{1,2}", c) and follows(i)), None)
        if ix is None:
            continue
        vals = nums[ix + 1:ix + 1 + len(order)]
        if len(vals) < len(order) or any(v is None or v <= 0 for v in vals):
            continue
        for k, v in zip(order, vals):
            out[k][str(waku)] = v
    if len(out[order[0]]) < 4:
        return None
    return out


def fetch(page: str, jcd: str, no: int, ymd: str) -> str | None:
    url = ORIG_URL[jcd].format(ymd=ymd, no=no) if page == "orig" else URL.format(page=page, no=no, jcd=jcd, ymd=ymd)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.read().decode("utf-8", "replace")
    except Exception as ex:  # noqa: BLE001  通信の失敗は次の回にまわす
        print("読めませんでした:", page, jcd, no, ex, flush=True)
        return None


# ---------------------------------------------------------------- 保存
def day_dir(day: dt.date):
    return LIVE / f"{day:%Y%m%d}"


_TRIES: dict = {}          # 読みに行った回数(実行中はここに持つ。ファイルには、データが入ったときだけ書く)


def load_day(day: dt.date) -> tuple[dict, dict]:
    """場ごとの {before, result} と、読みに行った回数の記録。"""
    d = day_dir(day)
    venues = {}
    if d.exists():
        for p in sorted(d.glob("[0-9][0-9].json")):
            venues[p.stem] = load_json(p, {}) or {}
    state = load_json(d / "state.json", None) or {"tries": {}}
    tries = state.setdefault("tries", {})
    for k, n in _TRIES.get(day.isoformat(), {}).items():
        tries[k] = max(n, tries.get(k, 0))
    return venues, state


def save_day(day: dt.date, venues: dict, state: dict, changed: set) -> None:
    d = day_dir(day)
    for code in changed:
        v = venues[code]
        v["updated"] = dt.datetime.now(JST).strftime("%H:%M")
        save_json(d / f"{code}.json", v)
    _TRIES[day.isoformat()] = dict(state.get("tries", {}))
    if changed:
        save_json(d / "state.json", state)


# ---------------------------------------------------------------- 1回り
def tasks(prog: dict, venues: dict, state: dict, now: dt.datetime) -> list:
    out = []
    tries = state.setdefault("tries", {})
    for code, v in prog.get("venues", {}).items():
        lv = venues.get(code, {})
        for race in v.get("races", []):
            dl = deadline_of(race, lv)                  # 公式の今の締切(遅れていればそちら)
            if not dl:
                continue
            hh, mm = map(int, dl.split(":"))
            mins = (now.replace(hour=hh, minute=mm, second=0, microsecond=0) - now).total_seconds() / 60
            no = str(race["no"])
            b = (lv.get("before") or {}).get(no)
            if not (b and b.get("ready")) and BEFORE_UNTIL <= mins <= BEFORE_FROM and tries.get(f"b:{code}-{no}", 0) < MAX_TRIES["b"]:
                out.append((0, mins, "b", code, race["no"]))
            r = (lv.get("result") or {}).get(no)
            if not r and -RESULT_GIVEUP <= mins <= -RESULT_AFTER and tries.get(f"r:{code}-{no}", 0) < MAX_TRIES["r"]:
                out.append((1, -mins, "r", code, race["no"]))
            o = (lv.get("orig") or {}).get(no)
            if (code in ORIG_URL and b and b.get("ready") and not o and -10 <= mins <= BEFORE_FROM
                    and tries.get(f"o:{code}-{no}", 0) < MAX_TRIES["o"]):
                out.append((0, mins + 0.5, "o", code, race["no"]))
            fl = lv.get("fl") or {}
            if (BEFORE_FROM < mins <= LIST_AHEAD and any(x["toban"] not in fl for x in race.get("entries", []))
                    and tries.get(f"l:{code}-{no}", 0) < MAX_TRIES["l"]):
                out.append((2, mins, "l", code, race["no"]))
            # 選手コメント(載せている場だけ): 出走表の場は1レース2回(朝のうちに前日のコメント、締切30分前に当日のコメント)、
            # 一覧の場は 1・4・7・10R の前に1回ずつ(1Rは朝のうちに)
            k = tries.get(f"c:{code}-{no}", 0)
            if code in CM_CARD and k < 2 and ((k == 0 and BEFORE_UNTIL < mins <= LIST_AHEAD) or (k == 1 and BEFORE_UNTIL < mins <= 30)):
                out.append((2, mins, "c", code, race["no"]))
            if (code in CM_LIST and race["no"] in CM_LIST_RACES and k < 1
                    and BEFORE_UNTIL < mins <= (LIST_AHEAD if race["no"] == 1 else 30)):
                out.append((2, mins, "c", code, race["no"]))
            # 取りこぼし(古いものから): 結果は待つ時間を過ぎたもの、直前情報・オリジナル展示は締切を過ぎたもの
            if not r and mins < -RESULT_GIVEUP and tries.get(f"R:{code}-{no}", 0) < LATE_TRIES["R"]:
                out.append((3, mins, "R", code, race["no"]))
            if not (b and b.get("ready")) and mins < BEFORE_UNTIL and tries.get(f"B:{code}-{no}", 0) < LATE_TRIES["B"]:
                out.append((4, mins, "B", code, race["no"]))
            if (code in ORIG_URL and b and b.get("ready") and not o and mins < -10
                    and tries.get(f"O:{code}-{no}", 0) < LATE_TRIES["O"]):
                out.append((5, mins, "O", code, race["no"]))
    out.sort()
    lists = [x for x in out if x[2] == "l"][:LIST_PER_CYCLE]
    cms = [x for x in out if x[2] == "c"][:CM_PER_CYCLE]
    now_tasks = [x for x in out if x[2] in ("b", "r", "o")] + lists + cms
    late = [x for x in out if x[2] in LATE][:max(2, min(LATE_PER_CYCLE, LATE_BUDGET - len(now_tasks)))]
    return now_tasks + late


def cycle(day: dt.date, now: dt.datetime | None = None) -> set:
    """1回り。締切前のレース(取りこぼしの取り直しでないもの)で新しく取れた場のコードの集合を返す
    (見立ての記録を作り直すかどうかに使う。取り直した分も保存して送る)。"""
    prog = load_json(PROGRAM / f"{day:%Y%m%d}.json", None)
    if not prog:
        return set()
    now = now or dt.datetime.now(JST)
    venues, state = load_day(day)
    changed, fresh, n = set(), set(), 0
    todo = ""

    def mark(code: str) -> None:                      # 取れた場(取り直しでないものは fresh にも)
        changed.add(code)
        if todo not in LATE:
            fresh.add(code)
    for _, _, todo, code, no in tasks(prog, venues, state, now):
        if n:
            time.sleep(WAIT_SEC)
        n += 1
        key = f"{todo}:{code}-{no}"
        state["tries"][key] = state["tries"].get(key, 0) + 1
        kind = LATE.get(todo, todo)                     # 取りこぼしの取り直しも、読むページと読み取り方は同じ
        if kind == "c":                                 # 選手コメント: 読み取った評価だけを残す(文章は残さない)
            got = comment_readings(code, day, no)
            if not got:
                continue
            v = venues.setdefault(code, {"date": day.isoformat(), "code": code})
            cm = v.setdefault("cm", {})
            hm = dt.datetime.now(JST).strftime("%H:%M")
            upd = False
            for t, rd in got.items():
                old = cm.get(t) or {}
                new = {**old, **{x: y for x, y in rd.items() if x != "d"}}
                if "d" in rd and old.get("d") != rd["d"]:
                    new["d"], new["dt"] = rd["d"], hm
                if new != old:
                    cm[t] = new
                    upd = True
            url = comment_url(code, day)
            if url and v.get("cm_url") != url:
                v["cm_url"] = url
                upd = True
            if upd:
                mark(code)
            continue
        page = fetch({"b": "beforeinfo", "r": "raceresult", "l": "racelist", "o": "orig"}[kind], code, no, f"{day:%Y%m%d}")
        if not page:
            continue
        v = venues.setdefault(code, {"date": day.isoformat(), "code": code})
        if kind in ("b", "r", "l"):                     # 公式の締切予定時刻(レースが遅れると変わる)
            try:
                got = merge_deadlines(prog["venues"][code]["races"], parse_deadlines(page))
            except Exception:  # noqa: BLE001
                got = {}
            if got and any((v.get("dl") or {}).get(k) != t for k, t in got.items()):
                v["dl"] = {**(v.get("dl") or {}), **got}
                mark(code)
        if kind in ("l", "b") and "span" not in v:      # 節の初日と最終日(1度読めればよい)
            try:
                sp = parse_span(page, day)
            except Exception:  # noqa: BLE001
                sp = None
            if sp:
                v["span"] = sp
                mark(code)
        if kind == "o":
            try:
                og = parse_orig(page)
            except Exception:  # noqa: BLE001
                og = None
            if og:
                og["fetched"] = dt.datetime.now(JST).strftime("%H:%M")
                v.setdefault("orig", {})[str(no)] = og
                mark(code)
            continue
        if kind == "l":
            try:
                fl = parse_racelist(page)
            except Exception:  # noqa: BLE001
                fl = {}
            if fl:
                v.setdefault("fl", {}).update(fl)
                mark(code)
            continue
        try:
            info = parse_before(page) if kind == "b" else parse_result(page)
        except Exception as ex:  # noqa: BLE001  見慣れない形のページは、とばして次へ
            print("読み取れませんでした:", kind, code, no, ex, flush=True)
            continue
        if not info:
            continue
        info["fetched"] = dt.datetime.now(JST).strftime("%H:%M")
        if todo in LATE:
            info["late"] = True                          # 締切を過ぎてから取り直したもの(先のレースの風・波の目安には使わない)
            if kind == "b":
                drop_late_weather(info, prog["venues"][code]["races"], no, v)
        slot = v.setdefault("before" if kind == "b" else "result", {})
        old = slot.get(str(no))
        if kind == "b" and old and not info.get("ready") and old == {**info, "fetched": old.get("fetched")}:
            continue
        slot[str(no)] = info
        mark(code)
    if n:
        save_day(day, venues, state, changed)
        if any((venues.get(c) or {}).get("dl") for c in changed):
            save_delays(day, prog, venues)
    print(f"{now:%H:%M} {n}ページを読み、{len(changed)}場が更新", flush=True)
    return fresh


def comment_readings(code: str, day: dt.date, no: int) -> dict | None:
    """選手コメントのページを読んで、{登番: 読み取り}(scripts/comments.py)。読めなければ None。"""
    import comments
    ymd = f"{day:%Y%m%d}"
    try:
        if code in comments.CARD_URL:
            page = comments.fetch(comments.CARD_URL[code].format(ymd=ymd, no=no))
            raw = comments.parse_card(page) if page else None
        elif code == "07":
            page = comments.fetch(comments.LIST_URL["07"].format(ymd=ymd))
            raw = comments.parse_gamagori(page) if page else None
        elif code == "21":
            page = comments.fetch(comments.LIST_URL["21"])
            d, raw = comments.parse_ashiya(page, day) if page else (None, None)
            if raw is not None and d != day:                      # 夜は次の日の分に変わっている
                raw = {}
        else:
            return None
    except Exception as ex:  # noqa: BLE001  見慣れない形のページは、とばして次へ
        print("選手コメントを読み取れませんでした:", code, no, ex, flush=True)
        return None
    if raw is None:
        return None
    out = {}
    for t, r in raw.items():
        rd = comments.reading(r)
        if rd:
            out[t] = rd
    return out


def comment_url(code: str, day: dt.date) -> str | None:
    """見る人が全文を読みに行くページ(レース番号のところは {no})。"""
    import comments
    u = comments.READ_URL.get(code)
    return u.replace("{ymd}", f"{day:%Y%m%d}") if u else None


def drop_late_weather(info: dict, races: list, no: int, lv: dict) -> None:
    """締切を過ぎてから読んだ直前情報の水面気象が、そのレースの締切よりあとの時刻のもの(1Rのページは、そのときの気象を出す)なら外す。
    2R からは「前のレースの時点」の気象なので、締切前に読んだときと同じ。"""
    W = info.get("weather") or {}
    m = re.fullmatch(r"(\d{1,2}):(\d{2})", str(W.get("at") or ""))
    race = next((r for r in races if r["no"] == no), None)
    dl = deadline_of(race, lv) if race else None
    if m and dl:
        hh, mm = map(int, dl.split(":"))
        if int(m.group(1)) * 60 + int(m.group(2)) > hh * 60 + mm:
            info["weather"] = {}


def save_delays(day: dt.date, prog: dict, venues: dict) -> None:
    """公式の締切が番組表と違うレースを、日ごとの1つのファイル(dl.json)にまとめる。開催一覧のページが読みに来る。"""
    out = {}
    for code, v in prog.get("venues", {}).items():
        dl = (venues.get(code) or {}).get("dl") or {}
        d = {str(r["no"]): dl[str(r["no"])] for r in v.get("races", []) if dl.get(str(r["no"])) and dl[str(r["no"])] != r.get("deadline")}
        if d:
            out[code] = d
    path = day_dir(day) / "dl.json"
    old = load_json(path, None)
    if out != ((old or {}).get("dl") or {}) and (out or old):
        save_json(path, {"dl": out, "updated": dt.datetime.now(JST).strftime("%H:%M")})


def mirror_live(day: dt.date) -> None:
    """ページが読みに来るファイル(場ごとの直前情報・結果と dl.json)を、Cloudflare R2 にも置く(変わったものだけ)。
    秘密の値がないときは何もしない。dl.json がまだない日は、空のものを置いておく(ページが GitHub まで探しに行かないように)。"""
    if not r2.enabled():
        return
    try:
        d, ymd = day_dir(day), f"{day:%Y%m%d}"
        pairs = [(f"live/{ymd}/{p.name}", p) for p in sorted(d.glob("[0-9][0-9].json"))]
        if (d / "dl.json").exists():
            pairs.append((f"live/{ymd}/dl.json", d / "dl.json"))
        if (d / "ura.json").exists():                   # 裏: 展示のあとの万舟の見込みと裏本線(scripts/predlog.js)
            pairs.append((f"live/{ymd}/ura.json", d / "ura.json"))
        feed = DATA / "live" / "feed.xml"                 # 裏: 大荒れ注意の知らせ(RSS)
        if feed.exists():
            pairs.append(("ura/feed.xml", feed))
        r2.mirror(pairs)
        if not (d / "dl.json").exists():
            r2.ensure(f"live/{ymd}/dl.json", b'{"dl":{}}')
    except Exception as ex:  # noqa: BLE001  Cloudflare に送れなくても、取り込みとリポジトリへの送りは止めない
        print("Cloudflare に送れませんでした:", ex, flush=True)


def remaining(day: dt.date, now: dt.datetime) -> bool:
    """まだ読みに行くものがあるか(最終レースの結果と、取りこぼしの取り直しまで)。"""
    prog = load_json(PROGRAM / f"{day:%Y%m%d}.json", None) or {}
    venues, state = load_day(day)
    last = None
    for code, v in prog.get("venues", {}).items():
        for race in v.get("races", []):
            dl = deadline_of(race, venues.get(code))   # 公式の今の締切(遅れていればそちら)
            if dl:
                hh, mm = map(int, dl.split(":"))
                t = now.replace(hour=hh, minute=mm, second=0, microsecond=0)
                last = t if last is None or t > last else last
    if last is None:
        return False
    done = all((venues.get(c, {}).get("result") or {}).get(str(r["no"]))
               for c, v in prog.get("venues", {}).items() for r in v.get("races", []))
    if not done and now <= last + dt.timedelta(minutes=RESULT_GIVEUP):
        return True
    return any(t[2] in LATE for t in tasks(prog, venues, state, now))   # 取りこぼしの取り直しが残っていれば、それも終わるまで


def _git(*a):
    return subprocess.run(["git", *a], cwd=ROOT, capture_output=True, text=True)


def _merge_live(theirs, ours, key=""):
    """同じファイルをほかの実行も書き換えていたときに、両方の取り込みを残す(どちらにもある所は、こちらを優先)。
    ただし直前情報は、展示が出そろった方(ready)を優先する。"""
    if not isinstance(theirs, dict) or not isinstance(ours, dict):
        return ours if ours is not None else theirs
    out = dict(theirs)
    for k, v in ours.items():
        if k in out and isinstance(out[k], dict) and isinstance(v, dict):
            if key == "before" and out[k].get("ready") and not v.get("ready"):
                continue
            out[k] = _merge_live(out[k], v, k)
        elif key == "tries" and isinstance(v, int) and isinstance(out.get(k), int):
            out[k] = max(v, out[k])
        else:
            out[k] = v
    return out


def _sync_with_remote(msg: str) -> None:
    """送れなかったとき: リポジトリの最新に合わせてから、こちらで取り込んだ分を足して送り直す。"""
    _git("rebase", "--abort")
    mine = {}
    for f in LIVE.rglob("*.json"):
        try:
            mine[f] = json.loads(f.read_text(encoding="utf-8"))
        except ValueError:
            pass                                   # 壊れたファイル(衝突の印が入ったものなど)は捨てて、リポジトリの方を使う
    _git("fetch", "-q", "origin", "main")
    _git("reset", "-q", "--hard", "origin/main")
    for f, ours in mine.items():
        theirs = load_json(f, None) if f.exists() else None
        try:
            save_json(f, _merge_live(theirs, ours) if theirs is not None else ours)
        except Exception as ex:  # noqa: BLE001
            print("合わせられませんでした:", f, ex, flush=True)
    _git("add", "data/live")
    if _git("diff", "--cached", "--quiet").returncode != 0:
        _git("commit", "-q", "-m", msg)


def git_push(msg: str) -> None:
    """取り込んだものをリポジトリに送る(GitHub Actions の中で)。ほかの実行と同じファイルを書き換えていても、両方の分を残す。"""
    _git("add", "data/live")
    if _git("diff", "--cached", "--quiet").returncode == 0 and _git("status", "-sb").stdout.find("ahead") < 0:
        return
    if _git("diff", "--cached", "--quiet").returncode != 0:
        _git("commit", "-q", "-m", msg)
    for _ in range(4):
        if _git("pull", "--rebase", "--autostash", "-q", "origin", "main").returncode != 0:
            _sync_with_remote(msg)
        if _git("push", "-q").returncode == 0:
            return
        time.sleep(5)
    print("送れませんでした(次の回にまとめて送ります)", flush=True)


def git_sync() -> None:
    """読みに行く前に、リポジトリの最新(ほかの実行が送った分)を取り込む。"""
    if _git("pull", "--rebase", "--autostash", "-q", "origin", "main").returncode != 0:
        _sync_with_remote("直前情報・結果(合わせ直し) [skip ci]")


def after_change(day: dt.date, push: bool) -> None:
    """直前情報が新しく入ったら、締切前のレースの見立てを記録する(学習用。サイトには出さない)。
    取り込んだデータを送ったあとで作り、手元でまとめておいて次の回に一緒に送る。"""
    subprocess.run([sys.executable, str(ROOT / "scripts" / "build_site.py")], cwd=ROOT, capture_output=True)
    subprocess.run(["node", str(ROOT / "scripts" / "predlog.js")], cwd=ROOT)
    try:                                       # 裏: 大荒れ注意になったレースを X に投稿(X のキーを入れたときだけ)
        import xpost
        xpost.run(day)
    except Exception as ex:  # noqa: BLE001
        print("X への投稿をとばしました:", ex, flush=True)
    mirror_live(day)                           # 裏の見込み(ura.json)と知らせ(RSS)を、すぐ Cloudflare に
    if push:
        _git("add", "data/live")
        if _git("diff", "--cached", "--quiet").returncode != 0:
            _git("commit", "-q", "-m", f"見立ての記録 {dt.datetime.now(JST):%Y-%m-%d %H:%M} [skip ci]")


def dispatch(workflow: str) -> bool:
    """GitHub Actions の別の実行を起こす(GH_TOKEN があるときだけ)。"""
    if not os.environ.get("GH_TOKEN"):
        return False
    r = subprocess.run(["gh", "workflow", "run", workflow, "--ref", "main"], cwd=ROOT, capture_output=True, text=True)
    print(f"{workflow} を起こしました" if r.returncode == 0 else f"{workflow} を起こせませんでした: {r.stderr.strip()}", flush=True)
    return r.returncode == 0


def rebuild_once(day: dt.date) -> None:
    """今日の最終レースの結果まで取り込んだら、毎日の更新(サイトの作り直し)を1日1回だけ起こす。
    一節まとめの日ごとのタブ(その日のレースが全部終わった日の分)を、夜のうちに足すため。"""
    f = day_dir(day) / "state.json"
    st = load_json(f, None) or {"tries": {}}
    if st.get("rebuild"):
        return
    if dispatch("update.yml"):
        st["rebuild"] = dt.datetime.now(JST).strftime("%H:%M")
        save_json(f, st)
        git_push(f"直前情報・結果 {dt.datetime.now(JST):%Y-%m-%d %H:%M} [skip ci]")


def loop(minutes: float, push: bool) -> None:
    """minutes 分のあいだ動く。今日の分が終わっても、夜のあいだも、終わらずに待つ(朝5時から次の日の分を始める)。
    実行が終わると、live.yml が次の実行を起こして引き継ぐ(scripts/keepalive.py)。GitHub の予約の起動は数時間遅れたり
    来なかったりするので、朝の起動を予約だけに任せない。"""
    t0 = time.time()
    asked_update = False
    done_day = None                          # 今日の分を終えた日
    last_watch = 0.0
    idle_note = 0.0
    while True:
        left = minutes * 60 - (time.time() - t0)
        if left < CYCLE_SEC:
            return
        now = dt.datetime.now(JST)
        day = now.date()
        if now.hour < 5 or done_day == day:  # 夜: 読みに行かずに待つ
            if time.time() - idle_note >= 3600:
                idle_note = time.time()
                print(f"{now:%H:%M} 待っています(朝5時から次の日の分を始めます)", flush=True)
            time.sleep(max(1, min(IDLE_SEC, left - CYCLE_SEC + 1)))
            continue
        try:
            if push:
                git_sync()
            # 今日の番組表がまだないとき(毎日の更新の起動が遅れた・落ちた): 毎日の更新を起こす(1回だけ)
            if not (PROGRAM / f"{day:%Y%m%d}.json").exists():
                if push and not asked_update and now.hour >= 6:
                    asked_update = dispatch("update.yml")
            if push and time.time() - last_watch >= WATCH_SEC:   # オッズの取り込みが止まっていたら起こす(開催の時間帯だけ)
                last_watch = time.time()
                try:
                    import keepalive
                    if keepalive.odds_hours(now):
                        keepalive.ensure("odds.yml")
                except Exception as ex:  # noqa: BLE001
                    print("オッズの取り込みを見られませんでした:", ex, flush=True)
            fresh = cycle(day, now)
            mirror_live(day)                     # 見る人のページへは、こちら(Cloudflare)から先に届ける
            if push:
                git_push(f"直前情報・結果 {now:%Y-%m-%d %H:%M} [skip ci]")
                mirror_live(day)                 # ほかの実行が送った分と合わせて中身が変わっていれば、それも送る
            if fresh:
                after_change(day, push)
            if (PROGRAM / f"{day:%Y%m%d}.json").exists() and not remaining(day, now):
                print("今日の分は終わりました(朝5時まで待ちます)", flush=True)
                if push:
                    git_push(f"直前情報・結果 {now:%Y-%m-%d %H:%M} [skip ci]")
                    rebuild_once(day)
                done_day = day
                continue
        except Exception:  # noqa: BLE001  1回の失敗で止めず、次の回にやり直す
            import traceback
            traceback.print_exc()
            if push:
                _sync_with_remote(f"直前情報・結果 {now:%Y-%m-%d %H:%M} [skip ci]")
        left = minutes * 60 - (time.time() - t0)
        if left < CYCLE_SEC:
            return
        time.sleep(max(10, CYCLE_SEC - (time.time() - now.timestamp())))


def backfill(days: int, push: bool) -> int:
    """取りこぼしの取り直しを、昨日から days 日前までの日の分も(番組表が残っている日だけ。手で動かす: past.yml の mode=live)。
    その日の終わりの時刻で1回りずつ読み、取り直すものがなくなるまで(1日60回りまで)。取り直した場の数を返す。"""
    today = dt.datetime.now(JST).date()
    total = 0
    for i in range(1, days + 1):
        day = today - dt.timedelta(days=i)
        if not (PROGRAM / f"{day:%Y%m%d}.json").exists():
            continue
        end = dt.datetime.combine(day, dt.time(23, 59), JST)
        for _ in range(60):
            if push:
                git_sync()
            prog = load_json(PROGRAM / f"{day:%Y%m%d}.json", None) or {}
            venues, state = load_day(day)
            if not any(t[2] in LATE for t in tasks(prog, venues, state, end)):
                break
            before = {c: json.dumps(v, sort_keys=True) for c, v in venues.items()}
            cycle(day, end)
            after, _ = load_day(day)
            total += sum(1 for c, v in after.items() if json.dumps(v, sort_keys=True) != before.get(c))
            if push:
                git_push(f"直前情報・結果(取り直し {day:%Y-%m-%d}) [skip ci]")
        mirror_live(day)
    print(f"取り直し: のべ{total}場の分を足しました", flush=True)
    return total


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--loop", type=float, help="何分まで動かすか")
    ap.add_argument("--once", action="store_true")
    ap.add_argument("--push", action="store_true", help="取れたらリポジトリへ送る(GitHub Actions 用)")
    ap.add_argument("--parse", nargs=2, metavar=("KIND", "FILE"))
    ap.add_argument("--need-more", action="store_true", help="今日の分がまだ残っていれば 0 で終わる(次の実行を起こすかどうか)")
    ap.add_argument("--backfill", type=int, metavar="DAYS", help="昨日から DAYS 日前までの取りこぼしを取り直す")
    a = ap.parse_args()
    if a.backfill:
        if backfill(a.backfill, a.push) and a.push:
            dispatch("update.yml")                  # 取り直した分を、サイトのページにも入れる
        return 0
    if a.need_more:
        now = dt.datetime.now(JST)
        if now.hour < 5:
            return 1
        prog_exists = (PROGRAM / f"{now.date():%Y%m%d}.json").exists()
        return 0 if (not prog_exists or remaining(now.date(), now)) else 1
    if a.parse:
        kind, f = a.parse
        page = open(f, encoding="utf-8").read()
        fn = {"before": parse_before, "result": parse_result, "list": parse_racelist, "orig": parse_orig}[kind]
        print(json.dumps(fn(page), ensure_ascii=False, indent=1))
        return 0
    if a.loop:
        loop(a.loop, a.push)
    else:
        cycle(dt.datetime.now(JST).date())
    return 0


if __name__ == "__main__":
    sys.exit(main())
