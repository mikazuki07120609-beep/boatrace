#!/usr/bin/env python3
"""選手コメントの取り込み(各場の公式サイトから)。

コメントの文章は各場のもの(無断での転載・複製は断られている)なので、文章そのものは保存しない。
読み取った足の評価(scripts/cmread.py)と、場の記者のモーター評価の印だけを保存して、サイトの「選手コメント」欄と見立てに使う。
全文は、各場の公式ページへのリンクで読んでもらう。

対象の場(コメントを載せている場だけ。大村は「一部でも無断で使用及び複製することは一切お断り」とあるので使わない):
  - 出走表のページ(modules/yosou/group-syussou.php)に、前日・当日のコメントと記者の印がある場: 浜名湖・常滑(印だけ)・三国・尼崎・鳴門・若松・唐津
  - 全選手のコメントの一覧がある場: 芦屋(前日のコメント)・蒲郡(前日・当日のコメント)

保存する形(1人分): {"r": 前日のコメントの読み取り, "d": 当日のコメントの読み取り, "mk": {"de": 印, "no": 印, "ma": 印}, "gr": 素性}
  読み取りは cmread.read の形。印は ◎2・○1・△0・×-1。見立てに使うのは前日のコメントと印だけ(当日のコメントは、いつ出たか分からないことがあるので表示だけ)。
  - 今日の分: data/live/<日付>/<場>.json の "cm"(直前情報の取り込み scripts/live.py が、レースの前に読みに行く)
  - 過去の分(学習用): data/comments/<日付>.json {場: {登番: …}}(past.yml の mode=comments で取り直す)

  python3 scripts/comments.py --parse FILE CODE      # 保存してあるページを読んでみる(手元の確かめ用)
  python3 scripts/comments.py --backfill 120 --push  # 過去120日の分を取り込む(番組表がなくても、成績の出走選手で)
"""
from __future__ import annotations

import argparse
import datetime as dt
import html as htmlmod
import json
import re
import sys
import time
import urllib.request
from pathlib import Path

import cmread
from common import DATA, JST, ROOT, load_json, save_json

UA = "suimen-note/1.0 (+https://suimennote.com/)"
CM_DIR = DATA / "comments"
WAIT_SEC = 2.5

CARD_URL = {   # 出走表(各レース): 前日・当日のコメントと記者の印
    "06": "https://www.boatrace-hamanako.jp/modules/yosou/group-syussou.php?day={ymd}&race={no}",
    "08": "https://www.boatrace-tokoname.jp/modules/yosou/group-syussou.php?day={ymd}&race={no}",
    "10": "https://www.boatrace-mikuni.jp/modules/yosou/group-syussou.php?day={ymd}&race={no}",
    "13": "https://boatrace-amagasaki.jp/modules/yosou/group-syussou.php?day={ymd}&race={no}",
    "14": "https://www.n14.jp/modules/yosou/group-syussou.php?day={ymd}&race={no}",
    "20": "https://www.wmb.jp/modules/yosou/group-syussou.php?day={ymd}&race={no}",
    "23": "https://www.boatrace-karatsu.jp/modules/yosou/group-syussou.php?day={ymd}&race={no}",
}
LIST_URL = {   # 全選手の一覧(1日1ページ)
    "07": "https://www.gamagori-kyotei.com/asp/gamagori/kyogi/kyogihtml/js/comment{ymd}07.js",
    "21": "https://www.boatrace-ashiya.com/modules/raceinfo/?page=index_racers_comment",
}
READ_URL = {   # 見る人が全文を読みに行くページ
    "06": "https://www.boatrace-hamanako.jp/modules/yosou/group-syussou.php?day={ymd}&race={no}",
    "08": "https://www.boatrace-tokoname.jp/modules/yosou/group-syussou.php?day={ymd}&race={no}",
    "10": "https://www.boatrace-mikuni.jp/modules/yosou/group-syussou.php?day={ymd}&race={no}",
    "13": "https://boatrace-amagasaki.jp/modules/yosou/group-syussou.php?day={ymd}&race={no}",
    "14": "https://www.n14.jp/modules/yosou/group-syussou.php?day={ymd}&race={no}",
    "20": "https://www.wmb.jp/modules/yosou/group-syussou.php?day={ymd}&race={no}",
    "23": "https://www.boatrace-karatsu.jp/modules/raceinfo/?page=index_racers_comment",
    "07": "https://www.gamagori-kyotei.com/asp/gamagori/kyogi/kyogihtml/comment_all/comment_all{ymd}07.htm",
    "21": "https://www.boatrace-ashiya.com/modules/raceinfo/?page=index_racers_comment",
}
SOURCES = sorted(set(CARD_URL) | set(LIST_URL))
ICON_MARK = {   # 印の画像 → 印
    "ico-mark-01.svg": "◎", "ico-mark-02.svg": "○", "ico-mark-03.svg": "△", "ico-mark-04.svg": "×",
    "/cdn/pc/images/yosou/ico_1.png": "◎", "/cdn/pc/images/yosou/ico_2.png": "○", "/cdn/pc/images/yosou/ico_3.png": "×",
    "/cdn/pc/images/yosou/ico_4.png": "△",
}
MARK_KEYS = (("de", r"出足"), ("no", r"伸び足|伸足|伸び"), ("ma", r"回り足|回足"))


def fetch(url: str, timeout: int = 20, limit_sec: float = 45) -> str | None:
    """ページを読む。少しずつしか届かないページで止まらないよう、全体で limit_sec 秒を過ぎたらあきらめる。"""
    t0 = time.time()
    try:
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=timeout) as r:
            buf = bytearray()
            while len(buf) < 4_000_000:
                chunk = r.read(65536)
                if not chunk:
                    break
                buf += chunk
                if time.time() - t0 > limit_sec:
                    raise TimeoutError(f"{limit_sec}秒たっても読み終わらない")
        return bytes(buf).decode("utf-8", "replace")
    except Exception as ex:  # noqa: BLE001
        print("コメントを読めませんでした:", url, ex, flush=True)
        return None


def _icon(m: re.Match) -> str:
    src = m.group(1)
    for k, v in ICON_MARK.items():
        if src.endswith(k):
            return f" {v} "
    return " "


def _tokens(block: str) -> list[str]:
    b = re.sub(r"<img[^>]*src=[\"']([^\"']+)[\"'][^>]*>", _icon, block)
    b = re.sub(r"<br\s*/?>", "\n", b, flags=re.I)
    toks = []
    for x in re.split(r"<[^>]+>", b):
        for y in htmlmod.unescape(x).split("\n"):
            y = re.sub(r"[ \t\u3000]+", " ", y).strip()
            if y:
                toks.append(y)
    out = []                                   # 「前」「日」のように分かれた見出しをつなぐ
    i = 0
    while i < len(toks):
        if i + 1 < len(toks) and toks[i] in ("前", "当") and toks[i + 1] == "日":
            out.append(toks[i] + "日")
            i += 2
            continue
        out.append(toks[i])
        i += 1
    return out


LABEL = re.compile(r"^(?:前日|当日|直前|出足|伸足|伸び足|回足|回り足|素性|過去コメント|モーター評価|[◎○△×]|\d+R?|[\d.]+|-+)\s*[：:]?")
SENT = re.compile(r"[ぁ-んァ-ヶ]")


def _is_comment(t: str) -> bool:
    if len(t) < 4 or not SENT.search(t):
        return False
    if re.search(r"選手のコメント履歴|コメント履歴|過去コメント|モーター評価|^\(?[一-龥ぁ-ん]{1,4}\s[一-龥ぁ-ん]{1,4}\)?$", t):
        return False
    if re.match(r"^(?:出足|伸足|伸び足|回足|回り足|素性)\s*[：:]", t):
        return False
    return True


def parse_card(page: str) -> dict:
    """出走表のページから、6艇の {登番: {"pre", "day", "mk", "gr"}}。"""
    s = re.sub(r"<script.*?</script>|<style.*?</style>", " ", page, flags=re.S | re.I)
    starts = [m.start() for m in re.finditer(r"com-toban", s)]
    out = {}
    for k, a in enumerate(starts):
        b = starts[k + 1] if k + 1 < len(starts) else min(len(s), a + 30000)
        toks = _tokens(s[a:b])
        m = next((re.search(r"(\d{4})", t) for t in toks[:4] if re.search(r"\d{4}", t)), None)
        if not m:
            continue
        toban = m.group(1)
        if "過去コメント" in toks:                         # 三国・尼崎: 履歴は読まない(その日の分は上に出ている)
            toks = toks[:toks.index("過去コメント")]
        rec = {"pre": None, "day": None, "mk": {}, "gr": None}
        # 記者の印・素性
        for i, t in enumerate(toks):
            for key, rx in MARK_KEYS:
                mm = re.match(rf"^(?:{rx})\s*[：:]?\s*([◎○△×])?$", t)
                if mm:
                    mark = mm.group(1) or (toks[i + 1] if i + 1 < len(toks) and toks[i + 1] in "◎○△×" else None)
                    v = cmread.mark_value(mark)
                    if v is not None:
                        rec["mk"][key] = v
            mg = re.match(r"^素性\s*[：:]?\s*([A-EＡ-Ｅ])?$", t)
            if mg:
                g = mg.group(1) or (toks[i + 1] if i + 1 < len(toks) else "")
                g = (g or "").translate(str.maketrans("ＡＢＣＤＥ", "ABCDE"))
                if g in "ABCDE" and g:
                    rec["gr"] = g
        # コメント: 「前日」「当日」の見出しのあと。見出しがない場(三国・鳴門)は、名前・支部のあとの文
        def after(label):
            if label not in toks:
                return None
            j = toks.index(label) + 1
            return toks[j] if j < len(toks) and _is_comment(toks[j]) else None
        if "前日" in toks or "当日" in toks or "直前" in toks:
            rec["pre"] = after("前日")
            rec["day"] = after("当日") or after("直前")
        else:
            body = [t for t in toks[3:] if _is_comment(t)]
            rec["pre"] = body[0] if body else None
        out[toban] = rec
    return out


def parse_ashiya(page: str, today: dt.date) -> tuple[dt.date | None, dict]:
    """芦屋の全選手コメント: (どの日のレースの前日コメントか, {登番: {"pre"}})。"""
    s = re.sub(r"<script.*?</script>|<style.*?</style>", " ", page, flags=re.S | re.I)
    mon = re.search(r"<dt class=\"month\">(\d{1,2})</dt>", s)
    cur = re.search(r"class=\"day\s+current\"><span class=\"item_day\">(\d{1,2})</span>", s)
    day = None
    if mon and cur:
        mo, d = int(mon.group(1)), int(cur.group(1))
        y = today.year + (1 if mo < today.month - 6 else 0) - (1 if mo > today.month + 6 else 0)
        try:
            day = dt.date(y, mo, d)
            if day < dt.date(y, mo, 1):
                day = None
        except ValueError:
            day = None
        if day and day.month == mo and d < 7 and mo != today.month and today.day > 20:
            pass
    out = {}
    for m in re.finditer(r"<td class='col1'>(\d{4})</td>.*?<p class='zComment'>(.*?)</p>", s, re.S):
        t = re.sub(r"\s+", " ", htmlmod.unescape(re.sub(r"<[^>]+>", " ", m.group(2)))).strip()
        out[m.group(1)] = {"pre": t or None, "day": None, "mk": {}, "gr": None}
    return day, out


def parse_gamagori(js: str) -> dict:
    """蒲郡のコメントの JS: {登番: {"pre", "day"}}。"""
    def body(fn):
        i = js.find("function " + fn + "(")
        if i < 0:
            i = js.find("function " + fn + " (")
        if i < 0:
            return ""
        j = js.find("\nfunction ", i + 10)
        return js[i:j if j > 0 else len(js)]
    out = {}
    for key, fn in (("pre", "funcBeforeComment"), ("day", "funcToDayComment")):
        for m in re.finditer(r"strTouban === '(\d{4})'\)\{\s*strComment = '((?:[^'\\]|\\.)*)';", body(fn)):
            t = m.group(2).replace("\\'", "'").strip()
            rec = out.setdefault(m.group(1), {"pre": None, "day": None, "mk": {}, "gr": None})
            rec[key] = t or None
    return out


def reading(raw: dict) -> dict:
    """取り込んだコメント1人分 → 保存する読み取り(文章は残さない)。"""
    out = {}
    if raw.get("pre"):
        out["r"] = cmread.read(raw["pre"])
    if raw.get("day"):
        out["d"] = cmread.read(raw["day"])
    if raw.get("mk"):
        out["mk"] = dict(raw["mk"])
    if raw.get("gr"):
        out["gr"] = raw["gr"]
    return out


def read_url(code: str, ymd: str) -> str | None:
    """見る人が全文を読みに行くページ(レース番号のところは {no} のまま。ページの側で入れる)。"""
    u = READ_URL.get(code)
    return u.replace("{ymd}", ymd) if u else None


# ---- 過去の分(学習用)
def racers_of(day: dt.date) -> dict:
    """その日の場ごと・レースごとの出走選手 {場: {レース: [登番…]}}(成績から)。"""
    res = load_json(DATA / "results" / f"{day:%Y%m%d}.json", None) or {}
    out = {}
    for code, v in (res.get("venues") or {}).items():
        races = v.get("races") if isinstance(v, dict) else v
        for r in races or []:
            ents = r.get("entries") or r.get("e") or []
            tb = []
            for e in ents:
                if isinstance(e, dict):
                    tb.append(str(e.get("toban")))
                elif isinstance(e, list) and len(e) > 2:
                    tb.append(str(e[2]))
            out.setdefault(code, {})[int(r["no"])] = [t for t in tb if t and t != "None"]
    return out


def backfill(days: int, push: bool, codes: list[str] | None = None, budget_min: float = 330) -> int:
    """過去 days 日の分を取り込む(まだない日・場だけ)。1日・1場あたり、その日の出走選手がそろうまでレースの出走表を読む。"""
    t_end = time.time() + budget_min * 60
    today = dt.datetime.now(JST).date()
    CM_DIR.mkdir(parents=True, exist_ok=True)
    total = 0
    for i in range(1, days + 1):
        day = today - dt.timedelta(days=i)
        ymd = f"{day:%Y%m%d}"
        f = CM_DIR / f"{ymd}.json"
        have = load_json(f, {}) or {}
        if have.get("_v") != cmread.VERSION:               # 読み取り方が変わった日は、読み直す
            have = {"_v": cmread.VERSION}
        races = racers_of(day)
        changed = False
        for code in sorted(races):
            if code not in CARD_URL and code != "07" or (codes and code not in codes) or code in have:
                continue
            if time.time() > t_end:
                break
            got = {}
            if code == "07":
                js = fetch(LIST_URL["07"].format(ymd=ymd))
                time.sleep(WAIT_SEC)
                if js:
                    got = {k: v for k, v in parse_gamagori(js).items()}
            else:
                need = {t for tb in races[code].values() for t in tb}
                for no in sorted(races[code]):
                    if need <= set(got):
                        break
                    if set(races[code][no]) <= set(got):
                        continue
                    page = fetch(CARD_URL[code].format(ymd=ymd, no=no))
                    time.sleep(WAIT_SEC)
                    if page:
                        got.update(parse_card(page))
            if got:
                have[code] = {t: reading({"pre": r.get("pre"), "mk": r.get("mk"), "gr": r.get("gr")}) for t, r in got.items()}
                changed = True
                total += 1
                print(f"{ymd} {code}: {len(got)}人 ({time.strftime('%H:%M:%S')})", flush=True)
        if changed or (f.exists() and (load_json(f, {}) or {}).get("_v") != cmread.VERSION and len(have) > 1):
            save_json(f, have)
            if push:
                _push(f"選手コメントの読み取り(過去分 {ymd}) [skip ci]")
        if time.time() > t_end:
            print("時間になったので、ここまでにします", flush=True)
            break
    return total


def _push(msg: str) -> None:
    import subprocess
    subprocess.run(["git", "add", "data/comments"], cwd=ROOT, check=False)
    if subprocess.run(["git", "diff", "--cached", "--quiet"], cwd=ROOT).returncode == 0:
        return
    subprocess.run(["git", "commit", "-q", "-m", msg], cwd=ROOT, check=False)
    for _ in range(4):
        subprocess.run(["git", "pull", "-q", "--rebase", "origin", "main"], cwd=ROOT, check=False)
        if subprocess.run(["git", "push", "-q", "origin", "HEAD:main"], cwd=ROOT).returncode == 0:
            return
        time.sleep(5)


# ---- 学習・サイトから使う
def load_day(day: dt.date) -> dict:
    """その日の読み取り {場: {登番: 読み取り}}。今日の取り込み(data/live)を先に、なければ過去の分(data/comments)。"""
    out = {}
    folder = DATA / "live" / f"{day:%Y%m%d}"
    if folder.exists():
        for f in folder.glob("[0-9][0-9].json"):
            cm = (load_json(f, {}) or {}).get("cm") or {}
            if cm:
                out[f.stem] = {t: v for t, v in cm.items() if isinstance(v, dict)}
    for code, v in (load_json(CM_DIR / f"{day:%Y%m%d}.json", {}) or {}).items():
        if not code.startswith("_"):
            out.setdefault(code, v)
    return out


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--parse", nargs=2, metavar=("FILE", "CODE"))
    ap.add_argument("--backfill", type=int, metavar="DAYS")
    ap.add_argument("--codes", default="")
    ap.add_argument("--budget", type=float, default=280, help="何分まで動くか")
    ap.add_argument("--push", action="store_true")
    a = ap.parse_args()
    if a.parse:
        s = Path(a.parse[0]).read_text(encoding="utf-8", errors="replace")
        code = a.parse[1]
        if code == "07":
            got = parse_gamagori(s)
        elif code == "21":
            got = parse_ashiya(s, dt.datetime.now(JST).date())[1]
        else:
            got = parse_card(s)
        for t, r in got.items():
            print(t, json.dumps({k: v for k, v in r.items() if v}, ensure_ascii=False)[:160])
            print("   →", json.dumps(reading(r), ensure_ascii=False)[:200])
        return 0
    if a.backfill:
        n = backfill(a.backfill, a.push, [c for c in a.codes.split(",") if c] or None, a.budget)
        print(f"取り込んだ場・日: {n}")
        return 0
    ap.print_help()
    return 0


if __name__ == "__main__":
    sys.exit(main())
