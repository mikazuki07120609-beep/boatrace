#!/usr/bin/env python3
"""選手コメントの読み取り: コメントの文から、足の評価(出足・行き足・伸び・回り足・全体)と、上向き・下降、
調整のようす(ペラ・整備・部品交換・合っていない)、意気込み・慎重さ、スタートの構えを読み取る。

コメントの文章そのものは各場のもの(無断で載せ直さない)。ここで読み取った評価だけを保存して、サイトと見立てに使う。

  from cmread import read
  read("行き足から伸びはかなりいいし出足も普通くらいはある")
  → {"a": {"no": 1.44, "de": 0.0, "yu": 1.44}, "all": 0.96, "tr": 0, "adj": [], "mot": 0, "st": 0, "n": 1}

  python3 scripts/cmread.py "コメント" …    # 読み取りを見る
"""
from __future__ import annotations

import json
import re
import sys
import unicodedata

VERSION = 2                                       # 読み取り方を変えたら上げる(過去の分を取り直す目印)
ASPECTS = ("de", "yu", "no", "ma", "al")          # 出足・行き足・伸び・回り足・全体
ASPECT_NAME = {"de": "出足", "yu": "行き足", "no": "伸び", "ma": "回り足", "al": "足"}

# 足の部分を指す言葉(長いものから当てる)
ASPECT_WORDS = [
    ("yu", r"行き足|いき足|スリット(?:の足|付近|近辺|から|まで)?|加速感|加速|ダッシュ(?:向き)?|起こし|スタートの足|上がり(?:の部分)?"),
    ("no", r"伸び足|伸足|伸び型|伸び寄り|伸び|直線|スピード|トップスピード|バック"),
    ("de", r"出足|出だし|押し感|押し|トルク感|トルク|立ち上がり|一瞬の足|初動|ピット離れ|掛かり|かかり|つながり"),
    ("ma", r"回り足|回足|ターン回り|ターンの感じ|ターン|旋回|舟の返り|返り|回った後|グリップ感|グリップ|出口|入口|"
           r"乗り心地|乗心地|乗り味|乗りやすさ|乗りやす|乗りづら|乗りにく|乗れ|操縦性|レース足|道中|引き波|舟の向き|サイド|コーナー"),
    ("al", r"舟足|足合わせ|足的|足自体|足(?![りら])|アシ|エンジン|モーター|機力|本体|全体的|全体|パワー|力強さ|仕上が?り|"
           r"バランス|体感|感触|気配|動き|調子|雰囲気|手応え|状態"),
]

# 評価の言葉(長いものから当てる)。値は -2〜+2。打ち消し(〜くない・〜はない)は、言葉ごとに先に書いておく
POLAR = [
    (r"良くも悪くも(?:な(?:い|く)|無)?|可もなく不可もなく", 0.0),
    # 悪くなっている(悪くないではない)・いい訳ではない
    (r"悪くな(?:っ|る|り)|弱くな(?:っ|る|り)|重くな(?:っ|る|り)", -1.0),
    (r"(?:いい|良い)(?:訳|わけ)では(?:な|無)|飛び抜けて", 0.0),
    (r"(?:いい|良い)(?:ところ|所|部分)を探", -0.5),
    (r"全然(?:出て|進ん|ダメ|だめ|良く|足が|ない)|全く(?:出て|進ん|ダメ|良く)|まったく(?:出て|進ん|ダメ|良く)", -2.0),
    (r"タイム(?:は|が|も)?出な", -0.8),
    # 打ち消しのついた言い方
    (r"悪く(?:は|も)?な(?:い|かった|く|さそう)|悪い感じはしな|悪い所はな|悪いところはな", 0.5),
    (r"弱く(?:は|も)?な(?:い|かった)|劣って(?:い)?な(?:い|かった)", 0.5),
    (r"下がる(?:こと|感じ)?は(?:な|無)|下がることはな|下がらな|下がって(?:は)?(?:い)?な|負けな|負けて(?:い)?な(?:い|かった)", 0.5),
    (r"問題(?:は)?な|気にな(?:る所|るところ)は(?:な|無)|気にならな|違和感(?:は|も)?な|不安(?:は|も)?な", 0.8),
    (r"文句(?:は|も)?な|申し分(?:は)?な", 2.0),
    (r"良く(?:は|も)?な(?:い|かった|く)|よく(?:は|も)?な(?:い|かった)|いい(?:所|ところ|部分)(?:は|が|も)?な|良い(?:所|ところ|部分)(?:は|が|も)?な|"
     r"特徴(?:は|が|も)?な|目立つ足(?:は|が)?な|余裕(?:は|が)?な", -1.0),
    (r"強く(?:は|も)?な(?:い|かった)|出て(?:い)?な(?:い|かった)|出てこな|進んで(?:い)?な(?:い|かった)|伸びな(?:い|かった)|伸びて(?:い)?な|"
     r"動いて(?:い)?な(?:い|かった)|来て(?:い)?な(?:い|かった)|来な(?:い|かった)|こな(?:い|かった)|ついてこな|付いてこな|返ってこな|返って来な", -1.0),
    (r"合って(?:い)?な(?:い|かった)|合わな(?:い|かった)|合わせ(?:切|き)れて(?:い)?な|合っていなかった", -0.8),
    (r"(?:足|伸び|出足|行き足|回り足|パワー|パワー感|余裕|特徴|良さ|安定感|手応え|押し感|押し)(?:は|が|も)?(?:な(?:い|かった|く)|無)|なくなっ|無くなっ", -1.0),
    (r"乗れな(?:い|かった)|乗れて(?:い)?な|ピリッとしな|パッとしな|冴えな|さえな|空回り|出られ|後退|不足|おかし|変な感じ", -0.8),
    (r"(?:余裕|パワー|力強さ|手応え|良さ|伸び|押し|ゆとり)(?:は|が|も)?感じ(?:られ)?な(?:い|かった)", -1.0),
    (r"回り過ぎ|回りすぎ|マイ過ぎ|マイりすぎ", -0.4),
    (r"合ってくれ|合ってき|合わせられ", 0.8),
    (r"二重丸では(?:な|無)", -0.3),
    (r"(?:合っている|合ってる|良い|いい|良さそうな|出ている|出てる)感じ(?:は|が|も)?しな", -0.8),
    (r"悪い(?:所|ところ|部分)(?:は|も)?な", 0.5),
    (r"悪い(?:足|エンジン|モーター|機|方)?では(?:な|無)", 0.5),
    (r"(?:乗りづらさ|乗りにくさ|重さ|違和感|不安)(?:は|も)?(?:な(?:い|かった|く|さそう)|無)", 0.5),
    (r"代わり映えしな|変わり映えしな", -0.5),
    # ほかの選手を指す言い方(評価の言葉としては読まない)
    (r"(?:いい|良い|よい|出ている|出てる|強い)(?:人|選手|方々|メンバー)", 0.0),
    (r"普通より(?:ある|上|いい|良)|中堅より(?:上|少し上)", 0.6),
    # 強い言い方
    (r"抜群|節イチ|節一|エース級|強烈|凄い|すごい|一番(?:いい|良い|良かった)|上位|トップ|超抜|噴いて|出てる|出ている|出ていた|出ています|かなりいい|相当いい|かなり良", 1.8),
    (r"タイム(?:は|が|も)?(?:出て|いい|良)", 1.0),
    (r"全然(?:だめ|ダメ|良く)|最悪|ひどい|酷い|底辺|下位|一番悪|かなり悪|パワーを感じな|話にならな|ワースト|びっくりするくらい(?:足が)?弱", -2.0),
    # ふつうの言い方
    (r"いい感じ|良い感じ|良かった|よかった|良くなっ|よくなっ|良化|上向|上積み|しっかり|十分|上々|大丈夫|戦える|勝負になる|分がいい|分が良|"
     r"余裕|水準以上|普通以上|中の上|中堅上位|合っている|合ってる|合ってきた|合っていた|合った|乗りやす|押してくれ|力強い|強め|強い|"
     r"良さそう|よさそう|いい|良い|よい|良く|好調|好感触|正解|気に入|高水準|威力|↑", 1.0),
    (r"及第点|最低限|まあまあ|まずまず|そこそこ以上|マシ", 0.4),
    (r"普通|ふつう|並|中堅|水準|平凡|そこそこ|それなり|変わらな|変わって(?:い)?な|一緒(?:位|くらい|ぐらい)|同じ(?:位|ぐらい|くらい)|五分|互角|良くも悪くも|可もなく|何とも言えな|分からな|わからな", 0.0),
    (r"物足りな|もう少し|もうちょっと|もうちょい|もう一つ|もうひとつ|今一|いまひとつ|いまいち|イマイチ|欲しい|ほしい|課題|気にな|"
     r"少し弱|ちょっと弱|少し劣|やや劣|微妙|難し|怪し", -0.5),
    (r"弱(?:い|かった|く|め|さ)|悪(?:い|かった|く)|劣勢|劣る|分が悪|足りな|足らな|下が|重(?:い|かった|く|さ|た)|甘(?:い|かった|く|さ)|乗りづら|乗りにく|苦し|厳し|きつ|"
     r"やられ|伸びられ|さばかれ|負け|遅れ|不安|違和感|鳴(?:く|い|き)|キャビ|ばたつ|バタつ|滑っ|流れ|ダメ|だめ|外して|外れ|↓", -1.0),
]
_POLAR = [(re.compile(p), v) for p, v in POLAR]
_ASPECT = [(a, re.compile(p)) for a, p in ASPECT_WORDS]

TREND_UP = re.compile(r"良くなっ|よくなっ|良化|上向|上積み|マシにな|ましにな|マシにな|上がってき|良くなり|改善|正解|前進|変わってきた|"
                      r"(?:より|比べたら|比べると)[^。]{0,12}(?:良|いい|マシ|上)")
TREND_DOWN = re.compile(r"悪くなっ|弱くなっ|落ちて|落ちた|下降|下が(?:った|ってき)|(?:より|比べ)[^。]{0,12}(?:悪|弱|落)|良さがな|前の方が")
ADJ = [
    ("整備", re.compile(r"整備|本体|分解")),
    ("部品交換", re.compile(r"部品|交換|リング|キャブ|ギア|ギヤ|ピストン|シリンダ|電気|クランク|マフラー")),
    ("ペラ", re.compile(r"ペラ|プロペラ|叩")),
    ("チルト", re.compile(r"チルト")),
    ("合っていない", re.compile(r"合って(?:い)?な|合わな|合わせ(?:切|き)れて|回り過ぎ|回りすぎ|マイ過ぎ|回転が(?:上がら|足ら|足り|合わ)|違和感(?!な|はな|もな)|鳴(?:く|い)|キャビ|ばたつ|滑っ")),
]
MOT_UP = re.compile(r"頑張(?:る|り|ろ)|勝ちたい|勝負(?:したい|します|する|駆け)|優勝(?:したい|を狙|を目指|狙)|優出(?:したい|を目指|狙)|"
                    r"準優に(?:乗りたい|行きたい|入りたい)|予選突破|狙(?:う|いたい|います|っていく)|攻め(?:る|たい|ます)|思い切(?:って|り)?(?:行|攻)|"
                    r"気合|負けられな|決めたい|ここ(?:は|で)勝|意地")
MOT_DOWN = re.compile(r"無理(?:は)?しな|無理せ|安全|慎重|事故(?:点|を|は)|大事に|着(?:を|は)?(?:取り|拾)|まとめ")
ST_UP = re.compile(r"(?:Ｓ|S|スタート)(?:を|は|も)?(?:しっかり|思い切|全速|踏み込|攻め|行きたい|行けそう|行ける|やりやすい|早い|いい|良い|自信)")
ST_DOWN = re.compile(r"(?:Ｆ|F|フライング)(?:持ち|がある|を持って|休み|が?1本|が?２本|が?2本)|(?:Ｓ|S|スタート)(?:は|を|が)?(?:控え|慎重|無理|行けな|行けて(?:い)?な|放っ|遅れ|落とし|届いて(?:い)?な|分から)")
CONTEXT = re.compile(r"^[（(]([^）)]{1,12})[）)]\s*")       # （特訓後）（１走後）（記者の目）など
OTHER = re.compile(r"(?:さん|選手|君|くん|番)(?:の方|は|が|には|に|と|より|も)|[一-龥]{1,4}(?:さん|選手|君)|\d番|\([一-龥]{1,4}\)")   # ほかの選手との比べ


def normalize(t: str) -> str:
    t = unicodedata.normalize("NFKC", t or "")
    t = t.replace("…", "。").replace("‥", "。").replace("・・・", "。")
    t = re.sub(r"\s+", "", t)
    return t


def clauses(t: str) -> list[str]:
    """文を、句点・読点と「けど・が、・ただ・でも」などの切れ目で分ける。"""
    t = re.sub(r"(けど|けれど|けども|だが|ですが|ものの|のに|ただ|でも|しかし|一方)", r"\1|", t)
    t = re.sub(r"(が)、", r"\1|", t)
    t = re.sub(r"(?<=[いたなだ])が(?=[一-龥ァ-ヶ])", "が|", t)
    parts = re.split(r"[。!?！？、|]", t)
    return [p for p in parts if p]


START_TALK = re.compile(r"S(?!G)|スタート|フライング|F(?:持|休|[12])")
WEATHER = re.compile(r"(?:気圧|気温|水温|湿度|風|波|潮)(?:が|も|は)?(?:下が|上が|変わ|強|弱)(?:って|り|る|った|ると|ったら|ている|てる|く)?")
_ANY_ASPECT = re.compile("|".join(p for _, p in ASPECT_WORDS))


def _pairs(c: str) -> list[tuple[str, float]]:
    """1つの切れ目の中の(足の部分, 評価)の組。評価の言葉は、その前で一番近い足の部分の言葉に結びつける(なければ後ろ、なければ全体)。
    スタートの話だけの切れ目は、足の評価としては読まない。"""
    c = WEATHER.sub("", c)
    if START_TALK.search(c) and not _ANY_ASPECT.search(c):
        return []
    used, pol = [], []
    for rx, v in _POLAR:
        for m in rx.finditer(c):
            if any(a <= m.start() < b for a, b in used):
                continue
            used.append((m.start(), m.end()))
            pol.append((m.start(), v))
    if not pol:
        return []
    taken, asp = [], []
    for a, rx in _ASPECT:
        for m in rx.finditer(c):
            if any(x <= m.start() < y for x, y in taken):
                continue
            taken.append((m.start(), m.end()))
            asp.append((m.start(), m.end(), a))
    asp.sort()
    hedge = 0.8 if re.search(r"と思う|と思います|かな|気がする|かも|みたい|っぽい", c) else 1.0
    if re.search(r"合えば|合ったら|合った時|合わせれば|なれば|決まれば", c):     # 「合えば戦える」: まだそうなっていない
        hedge *= 0.4
    others = [m.end() for m in OTHER.finditer(c)]
    out = []
    for pos, v in sorted(pol):
        before = [j for j, (p_, _, _) in enumerate(asp) if p_ <= pos]
        after = [j for j, (p_, _, _) in enumerate(asp) if p_ > pos]
        v = v * hedge
        # 「〇〇さんの方が良かった」「〇〇選手には伸びられた」: ほかの選手の話(良ければ自分には少し下げる)。
        # ただし、ほかの選手の名前と評価の言葉の間に足の部分の言葉があれば、自分の足のこと(「菊地さんに教わって足は良くなった」)
        prev_other = [e for e in others if e <= pos]
        if prev_other and not any(prev_other[-1] <= p_ < pos for p_, _, _ in asp):
            v = -0.3 if v > 0 else v * 0.5
        if not before and not after:
            out.append(("al", v))
            continue
        j = before[-1] if before else after[0]
        names = [asp[j][2]]
        k = j                                  # 「行き足から伸びはかなりいい」「出足、伸びとも良い」: つながって並んだ部分すべてに
        while k > 0 and re.fullmatch(r"(?:から|も|と|や|・|、)?", c[asp[k - 1][1]:asp[k][0]]):
            names.append(asp[k - 1][2])
            k -= 1
        for nm in dict.fromkeys(names):
            out.append((nm, v))
    return out


def _aspect_names(c: str) -> list[str]:
    """切れ目の中の足の部分(重なった言葉は長い方だけ。「出足」の「足」は数えない)。"""
    taken, asp = [], []
    for a, rx in _ASPECT:
        for m in rx.finditer(c):
            if any(x <= m.start() < y for x, y in taken):
                continue
            taken.append((m.start(), m.end()))
            asp.append((m.start(), a))
    return list(dict.fromkeys(a for _, a in sorted(asp)))


def read(text: str) -> dict:
    """コメント1つの読み取り。読み取れた言葉がなければ n=0。後ろの切れ目ほど重く数える(「初日は悪かったけど、良くなった」)。"""
    t = normalize(text)
    ctx = None
    m = CONTEXT.match(t)
    if m:
        ctx, t = m.group(1), t[m.end():]
    cl = clauses(t)
    acc: dict[str, list[tuple[float, float]]] = {}
    n = 0
    last_aspect = None
    pending: list[str] = []                                   # 「伸び、ターン回りとも上向き」の「伸び」のように、言葉だけで切れた部分
    for i, c in enumerate(cl):
        w = 1.0 + (2.0 * i / (len(cl) - 1) if len(cl) > 1 else 0.0)
        ps = _pairs(c)
        if not ps:
            names = _aspect_names(c)
            if names:
                last_aspect = names[-1]
                if len(c) <= 6:
                    pending += [a for a in names if a not in pending]
            continue
        if last_aspect and len(c) <= 8 and all(a == "al" for a, _ in ps) and not _ANY_ASPECT.search(c):
            ps = [(last_aspect, v) for _, v in ps]          # 「直線はいいし、乗りやすい」の後半など、短い続きは前の部分のこととして読む
        if pending:
            ps = ps + [(a, ps[0][1]) for a in pending if a not in [x for x, _ in ps]]
            pending = []
        n += 1
        for a, v in ps:
            acc.setdefault(a, []).append((w, v))
        last_aspect = ps[-1][0]
    a = {k: round(max(-2.0, min(2.0, sum(w * v for w, v in xs) / sum(w for w, _ in xs))), 2) for k, xs in acc.items()}
    if a:
        wt = {"al": 1.5, "de": 1.0, "yu": 1.0, "no": 1.0, "ma": 1.0}
        allv = sum(wt[k] * v for k, v in a.items()) / sum(wt[k] for k in a)
    else:
        allv = 0.0
    tr = (1 if TREND_UP.search(t) else 0) - (1 if TREND_DOWN.search(t) else 0)
    adj = [name for name, rx in ADJ if rx.search(t)]
    mot = (1 if MOT_UP.search(t) else 0) - (1 if MOT_DOWN.search(t) else 0)
    st = (1 if ST_UP.search(t) else 0) - (1 if ST_DOWN.search(t) else 0)
    out = {"a": a, "all": round(allv, 2), "tr": tr, "adj": adj, "mot": mot, "st": st, "n": n}
    if ctx:
        out["ctx"] = ctx
    return out


MARK = {"◎": 2, "◯": 1, "○": 1, "〇": 1, "△": 0, "▲": 0, "×": -1, "✕": -1, "x": -1, "X": -1}


def mark_value(m: str | None) -> int | None:
    """場の記者のモーター評価の印(◎○△×)を数に。"""
    if not m:
        return None
    m = m.strip()
    return MARK.get(m[:1])


def features(st: dict | None) -> tuple[float, float | None, float | None, int] | None:
    """見立てに使う数 (全体の足, 直線側(行き足・伸び), ターン側(出足・回り足), 意気込み(意欲的 +1・慎重 -1))。読み取りも印もなければ None。
    st は保存した1人分({"r": 前日のコメントの読み取り, "mk": 記者の印, …})。使うのは前日のコメントと印だけ
    (当日のコメントは、いつ出たか分からないことがあるので使わない)。印は○を0として、半分の重みで足す。fit.py と model.js で同じ式。"""
    if not st:
        return None
    r = st.get("r") or {}
    mk = {k: v for k, v in (st.get("mk") or {}).items() if v is not None}
    n = r.get("n") or 0
    if not n and not mk:
        return None
    a = r.get("a") or {}

    def side(keys, mkeys):
        xs = [a[k] for k in keys if k in a]
        ms = [mk[k] - 1 for k in mkeys if k in mk]
        if not xs and not ms:
            return None
        v = (sum(xs) / len(xs) if xs else 0.0) + (0.5 * sum(ms) / len(ms) if ms else 0.0)
        return round(max(-2.0, min(2.0, v)), 3)
    straight = side(("yu", "no"), ("no",))
    turn = side(("de", "ma"), ("de", "ma"))
    allv = (r.get("all") or 0.0) if n else 0.0
    if mk:
        allv += 0.5 * sum(v - 1 for v in mk.values()) / len(mk)
    if n:
        allv += 0.25 * (r.get("tr") or 0)
    mot = int(r.get("mot") or 0) if n else 0
    return round(max(-2.0, min(2.0, allv)), 3), straight, turn, mot


TESTS = [   # 読み取りの確かめ(当サイトで作った例文。{部分: 符号})
    ("伸びはいいけど出足が弱い", {"no": 1, "de": -1}),
    ("出足、伸びとも良い", {"de": 1, "no": 1}),
    ("行き足から伸びはかなりいい", {"yu": 1, "no": 1}),
    ("足は悪くないし乗りやすい", {"al": 1, "ma": 1}),
    ("全体的に悪くなっている", {"al": -1}),
    ("悪い足ではないが、ターン回りがもう少し", {"al": 1, "ma": -1}),
    ("乗りづらさはないけど直線は劣勢", {"ma": 1, "no": -1}),
    ("初日は重かったけど、ペラを叩いて良くなった", {"al": 1}),
    ("足は普通くらい", {"al": 0}),
    ("他の選手の方が伸びていたし、自分のは良くも悪くもない", {"al": 0}),
    ("全然進んでいない", {"al": -1}),
    ("気になるところはない", {"al": 1}),
    ("回り足は抜群", {"ma": 1}),
    ("スタートは届かなかったけど、足はしっかりしている", {"al": 1}),
]


def _sign(v: float) -> int:
    return 1 if v >= 0.3 else -1 if v <= -0.3 else 0


def selftest() -> int:
    bad = 0
    for text, want in TESTS:
        a = read(text)["a"]
        got = {k: _sign(a[k]) for k in want if k in a}
        if got != want:
            bad += 1
            print("NG", text, "期待", want, "読み取り", a)
    print(f"{len(TESTS) - bad}/{len(TESTS)} OK")
    return 1 if bad else 0


if __name__ == "__main__":
    if sys.argv[1:] == ["--test"]:
        sys.exit(selftest())
    for x in sys.argv[1:]:
        print(x, json.dumps(read(x), ensure_ascii=False))
