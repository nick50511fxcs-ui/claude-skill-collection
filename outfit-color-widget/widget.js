// 색 이름 → [화면 이름, 색값, 작은 크기에서 쓰는 짧은 이름]
const COLORS = {
  white: ["화이트", "#FAFAF7"], sky: ["스카이블루", "#A9C8E6", "스카이"], navy: ["네이비", "#1F2F54"], lgrey: ["연그레이", "#C6C9CD"], grey: ["그레이", "#8B9097"],
  charcoal: ["차콜", "#43474E"], black: ["블랙", "#17181A"], beige: ["베이지", "#D9C3A0"], ivory: ["아이보리", "#F1E8D3"], pink: ["핑크", "#EFC3C6"],
  burgundy: ["버건디", "#6E1F30"], olive: ["올리브", "#666B3C"], khaki: ["카키", "#9C8F68"], brown: ["브라운", "#7B4E2E"], dbrown: ["다크브라운", "#472B1C", "밤색"],
  camel: ["카멜", "#BE8A4F"], green: ["그린", "#27513D"], indigo: ["인디고", "#2F4A78"], light: ["연청", "#8FB0D0"], silver: ["실버", "#BFC4CA"],
};
// 옷 종류. dress: 룩 3가지(클래식, 비즈니스, 주말)의 격식. 0 정장, 1 비즈니스 캐주얼, 2 캐주얼
const KINDS = {
  top: [["셔츠", [0, 1, 2]], ["재킷", [0, 1, 2]], ["니트", [1, 1, 2]], ["폴로", [1, 2, 2]], ["티셔츠", [1, 2, 2]]],
  bottom: [["슬랙스", [0, 1, 2]], ["치노", [1, 1, 2]], ["데님", [1, 2, 2]], ["코듀로이", [1, 1, 2]]],
};
const LOOKS = ["클래식", "오피스", "주말"], ALL = [...KINDS.top.map((_, k) => ["top", k]), ...KINDS.bottom.map((_, k) => ["bottom", k])];
const S = "울 슬랙스", C = "치노", D = "데님", K = "코듀로이";
// 고른 색 → 룩 3가지의 짝 [색, 종류]. 상의 색에는 하의가, 하의 색에는 상의가 온다. ties: 클래식과 비즈니스의 타이 색
const PAIRS = {
  top: {
    white: [["charcoal", S], ["navy", C], ["indigo", D]], sky: [["navy", S], ["beige", C], ["indigo", D]], navy: [["grey", S], ["beige", C], ["ivory", D]],
    grey: [["charcoal", S], ["navy", C], ["indigo", D]], charcoal: [["lgrey", S], ["beige", C], ["black", D]], black: [["charcoal", S], ["grey", C], ["light", D]],
    beige: [["navy", S], ["brown", K], ["indigo", D]], ivory: [["grey", S], ["camel", K], ["indigo", D]], pink: [["grey", S], ["navy", C], ["light", D]],
    burgundy: [["charcoal", S], ["beige", C], ["indigo", D]], olive: [["charcoal", S], ["beige", C], ["ivory", D]], brown: [["grey", S], ["ivory", C], ["indigo", D]],
    camel: [["navy", S], ["ivory", K], ["indigo", D]], green: [["grey", S], ["beige", C], ["brown", K]],
  },
  bottom: {
    navy: [["white", "셔츠"], ["sky", "셔츠"], ["camel", "니트"]], charcoal: [["white", "셔츠"], ["burgundy", "니트"], ["black", "터틀넥"]], grey: [["sky", "셔츠"], ["navy", "니트"], ["ivory", "니트"]],
    beige: [["sky", "셔츠"], ["navy", "니트"], ["white", "폴로"]], black: [["white", "셔츠"], ["grey", "니트"], ["ivory", "터틀넥"]], brown: [["sky", "셔츠"], ["ivory", "니트"], ["navy", "카디건"]],
    indigo: [["white", "셔츠"], ["grey", "니트"], ["beige", "카디건"]], ivory: [["sky", "셔츠"], ["camel", "니트"], ["navy", "폴로"]], lgrey: [["white", "셔츠"], ["charcoal", "니트"], ["black", "폴로"]],
    khaki: [["white", "셔츠"], ["navy", "니트"], ["ivory", "티셔츠"]], olive: [["white", "셔츠"], ["ivory", "니트"], ["navy", "폴로"]], camel: [["white", "셔츠"], ["navy", "터틀넥"], ["grey", "니트"]],
    light: [["white", "셔츠"], ["navy", "니트"], ["grey", "티셔츠"]], burgundy: [["sky", "셔츠"], ["navy", "니트"], ["grey", "카디건"]],
  },
};
const TIES = { white: ["navy", "burgundy"], sky: ["burgundy", "navy"], navy: ["burgundy", "grey"], grey: ["navy", "burgundy"], charcoal: ["grey", "burgundy"], black: ["grey", "burgundy"], beige: ["navy", "dbrown"],
  ivory: ["dbrown", "navy"], pink: ["navy", "grey"], burgundy: ["navy", "grey"], olive: ["navy", "dbrown"], brown: ["navy", "green"], camel: ["navy", "burgundy"], green: ["navy", "burgundy"] };
// 바지 색 묶음 → 격식별 [양말 색, 신발 색, 신발]
const DARK = [["black", "black", "옥스퍼드"], ["grey", "black", "로퍼"], ["white", "white", "스니커즈"]], BLUE = [["navy", "dbrown", "옥스퍼드"], ["burgundy", "burgundy", "로퍼"], ["white", "white", "스니커즈"]];
const GREY = [["charcoal", "black", "더비"], ["burgundy", "burgundy", "로퍼"], ["grey", "white", "스니커즈"]], PALE = [["brown", "dbrown", "더비"], ["navy", "brown", "로퍼"], ["ivory", "white", "스니커즈"]];
const EARTH = [["dbrown", "dbrown", "더비"], ["olive", "dbrown", "로퍼"], ["ivory", "brown", "처카부츠"]];
const SHOES = { black: DARK, charcoal: [["charcoal", "black", "옥스퍼드"], DARK[1], DARK[2]], navy: BLUE, indigo: BLUE, grey: GREY, lgrey: GREY, beige: PALE, ivory: PALE, khaki: PALE, light: PALE, brown: EARTH, camel: EARTH, olive: EARTH, burgundy: [["burgundy", "black", "더비"], ["charcoal", "dbrown", "로퍼"], ["grey", "brown", "처카부츠"]] };

const now = s => { const p = s[s.side]; return { side: s.side, k: p.k, c: p.c, look: s.look, kind: KINDS[s.side][p.k] }; };
// 추천: [갈래, 색, 종류, 그림]의 목록
const outfit = (q, look = q.look) => {
  const f = q.kind[1][look], [pc, pt] = PAIRS[q.side][q.c][look], isTop = q.side === "top", topColor = isTop ? q.c : pc, topKind = isTop ? q.kind[0] : pt, pants = isTop ? pc : q.c;
  const [sock, shoe, shoeKind] = SHOES[pants][f], sneakers = shoeKind === "스니커즈", leather = sneakers ? (["black", "charcoal", "grey", "lgrey"].includes(pants) ? "black" : "brown") : shoe === "burgundy" ? "dbrown" : shoe;
  const tied = f < 2 && ["셔츠", "재킷"].includes(topKind), belt = ["벨트", leather, "가죽 벨트", "belt"];
  const watch = ["시계", f === 2 ? "silver" : leather, f === 2 ? "메탈 시계" : "가죽 시계", "watch"];
  const tie = ["타이", !tied ? null : TIES[topColor][f] === "burgundy" && pants === "burgundy" ? "navy" : TIES[topColor][f], f === 0 ? "실크 타이" : "니트 타이", "tie"];
  const inner = ["이너", f === 2 ? (q.c === "white" ? "navy" : "white") : ["white", "sky", "ivory"].includes(q.c) ? (q.c === "sky" ? "white" : "sky") : "white", f === 2 ? "티셔츠" : "셔츠", "shirt-folded"];
  const first = [isTop ? "하의" : "상의", pc, pt, isTop ? "pants" : pt === "티셔츠" || pt === "폴로" ? "t-shirt" : "shirt-folded"];
  const rest = tied ? (topKind === "재킷" ? [tie, inner, belt] : [tie, belt, watch]) : topKind === "재킷" ? [watch, inner, belt] : [watch, belt];
  return [first, ["양말", sock, f === 0 ? "정장 양말" : "립 양말", "sock"], ["신발", shoe, shoeKind, sneakers ? "sneaker" : shoeKind === "처카부츠" ? "boot" : "shoe"], ...rest];
};

const ground = { light: "#FFFFFF", dark: "#1B1D22" }, ink = { light: "#1A2136", dark: "#F0F1F4" }, gray = { light: "#1A2136B3", dark: "#F0F1F4B3" }, rim = { light: "#1A213633", dark: "#F0F1F466" };
const t = (s, font, weight = "regular", o = {}) => Text(s, { font, weight, color: ink, lineLimit: 1, ...o });
const lum = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
const on = c => (lum(COLORS[c][1]) > 0.19 ? "#1A2136" : "#FFFFFF");
const SHAPES = {
  tie: [["M", 0.36, 0.04], ["L", 0.64, 0.04], ["L", 0.57, 0.26], ["L", 0.72, 0.78], ["L", 0.5, 0.98], ["L", 0.28, 0.78], ["L", 0.43, 0.26], ["Z"]],
  shoe: [["M", 0.04, 0.26], ["Q", 0.18, 0.36, 0.36, 0.26], ["C", 0.46, 0.46, 0.62, 0.5, 0.8, 0.54], ["Q", 0.98, 0.58, 0.98, 0.76], ["L", 0.4, 0.76], ["L", 0.34, 0.7], ["L", 0.28, 0.7], ["L", 0.28, 0.82], ["L", 0.04, 0.82], ["Z"]],
};
const glyph = (name, c, d) => (SHAPES[name] ? Path({ d: SHAPES[name], fill: on(c), width: d * 0.46, height: d * 0.46 }) : Icon(name, { font: d > 50 ? 28 : 17, style: "fill", color: on(c) }));
// 색 동그라미. 옆에 이름이 글로 있다
const RING = [["A", 0.5, 0.5, 0.5, 0, 360], ["Z"]];
const plainDot = (c, d) => ZStack({ width: d, height: d }, Path({ d: RING, fill: COLORS[c][1], width: d, height: d }), Path({ d: RING, stroke: rim, lineWidth: 1, width: d - 1, height: d - 1 }));
const dot = (c, d, icon) => (icon ? ZStack({ width: d, height: d }, plainDot(c, d), glyph(icon, c, d)) : plainDot(c, d));
const brief = (c, kind) => (COLORS[c][2] ?? COLORS[c][0]) + " " + kind.split(" ").pop();
const FILL = { maxWidth: "infinity", frameAlign: "leading" };

const key = (label, action, args, { selected, icon, whole, ...o } = {}) => Button({ action, args, ...(selected ? { label: label + ", 선택됨" } : {}), ...(o.maxWidth ? { maxWidth: "infinity" } : {}) }, HStack({ spacing: 4, height: 32, clip: "capsule", ...(selected ? { background: ink } : { border: { color: rim, width: 1 } }), ...o },
  t(label, 13, "semibold", { color: selected ? ground : ink, ...(whole ? { fixedSize: true } : {}) }), icon ? Icon(icon, { font: 17, color: gray }) : null));
const palette = q => { const names = Object.keys(PAIRS[q.side]); return VStack({ spacing: 8, maxWidth: "infinity" }, [0, 7].map(from => HStack({ spacing: 0, maxWidth: "infinity" }, names.slice(from, from + 7).flatMap((c, i) => [i ? Spacer({ minLength: 0 }) : null,
  Button({ action: "color", args: { c }, label: COLORS[c][0] + (c === q.c ? ", 선택됨" : "") }, ZStack({ width: 32, height: 32 }, plainDot(c, 32), c === q.c ? Icon("check", { font: 17, weight: "bold", color: on(c) }) : null))])))); };
const colorKey = (q, o) => Button({ action: "nextColor", label: "색 바꾸기, 지금 " + COLORS[q.c][0] }, o);
// 전체 착장 그림. 가로 100, 세로 200 칸 위에 옷을 입는 순서대로 겹친다. flip: 좌우를 뒤집은 짝
const cut = (s, flip) => s.split(/(?=[MLQCZ])/).map(p => [p[0], ...(p.slice(1).match(/[\d.]+/g) ?? []).map((n, i) => (i % 2 ? n / 200 : (flip ? 100 - n : +n) / 100))]);
const LONG = "M38 8C33 12 26 13 21 16Q14 19 12 30L4 80L15 83L25 46L25 HEML75 HEML75 46L85 83L96 80L88 30Q86 19 79 16C74 13 67 12 62 8Q50 17 38 8Z", SHORT = "M38 8C33 12 26 13 21 16Q14 19 11 30L4 48L18 54L25 42L25 HEML75 HEML75 42L82 54L96 48L89 30Q86 19 79 16C74 13 67 12 62 8Q50 17 38 8Z";
const figure = (q, items, w, look = q.look) => {
  const isTop = q.side === "top", get = part => items.find(p => p[0] === part), [, tc, tk] = isTop ? [0, q.c, q.kind[0]] : items[0], [, pc, pk] = isTop ? items[0] : [0, q.c, q.kind[0]];
  const hex = c => COLORS[c][1], dark = c => lum(hex(c)) < 0.19, h = w * 2, thin = Math.max(0.75, w / 110);
  const edge = c => (dark(c) ? "#FFFFFF73" : "#1A213659"), seam = c => (dark(c) ? "#FFFFFF4D" : "#1A213633");
  const line = (d, color, o) => Path({ d: cut(d), stroke: color, lineWidth: thin, lineCap: "round", width: w, height: h, ...o });
  const piece = (d, c, flip) => [Path({ d: cut(d, flip), fill: hex(c), width: w, height: h }), Path({ d: cut(d, flip), stroke: edge(c), lineWidth: thin, width: w, height: h })], pair = (d, c) => [piece(d, c), piece(d, c, true)];
  const sock = get("양말")[1], [, shoe, shoeKind] = get("신발"), tie = get("타이"), watch = get("시계"), inner = get("이너"), belt = get("벨트")[1], boots = shoeKind === "처카부츠", sneakers = shoeKind === "스니커즈";
  const jacket = tk === "재킷", tee = tk === "티셔츠", polo = tk === "폴로", tucked = tk === "셔츠", collar = c => pair("M38 8L50 17L42 27L33 12Z", c);
  const tieOn = tie ? piece(jacket ? "M46 16L54 16L52 22L54 44L50 58L46 44L48 22Z" : "M46 16L54 16L52 22L56 70L50 78L44 70L48 22Z", tie[1]) : null;
  const trouser = pk.includes("데님") ? [line("M25 100L35 97L37 88", seam(pc)), line("M75 100L65 97L63 88", seam(pc)), line("M23 172L42 172", seam(pc)), line("M58 172L77 172", seam(pc))]
    : pk.includes("코듀로이") ? [28, 33, 38, 62, 67, 72].map(x => line("M" + x + " 98L" + (x < 50 ? x - 1 : x + 1) + " 176", seam(pc))) : [line("M37 98L33 176", seam(pc)), line("M63 98L67 176", seam(pc))];
  return ZStack({ width: w, height: h, label: "전체 착장, " + brief(tc, tk) + ", " + brief(pc, pk) + ", " + brief(sock, "양말") + ", " + brief(shoe, shoeKind) },
    pair("M27 172L40 172L40 190L27 190Z", sock), pair(boots ? "M26 179L42 179L42 197L12 197Q10 190 20 188Q26 186 26 179Z" : "M28 185Q35 189 42 185L42 197L12 197Q10 190 19 189Q25 188 28 185Z", shoe),
    sneakers ? [line("M13 194L41 194", "#1A213680"), line("M59 194L87 194", "#1A213680")] : null,
    piece("M27 84L73 84L78 178L58 178L51 114L49 114L42 178L22 178Z", pc), trouser,
    jacket ? [piece("M36 8Q50 17 64 8L62 70L38 70Z", inner[1]), inner[2] === "셔츠" ? collar(inner[1]) : null, tieOn,
      piece("M36 7C31 11 26 13 21 16Q14 19 12 30L4 80L15 83L25 46L24 98L48 98L50 66Z", tc), piece("M36 7C31 11 26 13 21 16Q14 19 12 30L4 80L15 83L25 46L24 98L52 98L50 66Z", tc, true),
      line("M36 7L31 27L37 29L50 66L63 29L69 27L64 7", edge(tc)), line("M29 76L40 76", edge(tc)), line("M60 76L71 76", edge(tc)), line("M62 42L70 41", edge(tc))]
      : [piece((tee || polo ? SHORT : LONG).replaceAll("HEM", tucked ? "85" : "93"), tc),
        tucked ? [line("M50 18L50 84", seam(tc)), line("M58 40L68 40L68 50L58 50Z", seam(tc)), collar(tc), tieOn, piece("M26 83L74 83L74 88L26 88Z", belt), line("M47 83L53 83L53 88L47 88Z", "#D9C9A0")] : null,
        polo ? [line("M50 18L50 40", seam(tc)), collar(tc)] : null, tee ? line("M35 10Q50 23 65 10", seam(tc)) : null,
        tk === "니트" ? [line("M35 10Q50 24 65 10", seam(tc)), line("M25 87L75 87", seam(tc)), line("M6 74L17 77", seam(tc)), line("M94 74L83 77", seam(tc))] : null,
        tk === "터틀넥" ? [piece("M38 2L62 2L63 13Q50 18 37 13Z", tc), line("M25 87L75 87", seam(tc))] : null,
        tk === "카디건" ? [piece("M38 8Q50 17 62 8L50 46Z", tc === "white" ? "sky" : "white"), line("M50 46L50 93", edge(tc)), line("M25 87L75 87", seam(tc))] : null],
    watch ? [piece("M7 80L13 80L13 98L7 98Z", watch[1]), piece("M5 85L15 85L15 93L5 93Z", "white")] : null);
};
// 그림 옆의 한 줄. two: 색과 종류를 두 줄로
const row = ([, c, kind, icon], h, d, two, font = 15) => HStack({ spacing: two ? 10 : 8, height: h, ...FILL }, dot(c, d, d >= 28 ? icon : null),
  (two ? VStack : HStack)({ align: two ? "leading" : "center", spacing: two && font === 13 ? 4 : 8, ...FILL }, t(COLORS[c][0], font, "semibold", { fixedSize: true }), t(kind, two ? 13 : font, "regular", { color: gray })));
const sides = q => HStack({ spacing: 8, maxWidth: "infinity" }, [["top", "상의"], ["bottom", "하의"]].map(([s, name]) => key(name, "side", { s }, { selected: q.side === s, maxWidth: "infinity" })));
const kinds = q => HStack({ spacing: 8, maxWidth: "infinity", margin: { horizontal: -4 } }, KINDS[q.side].map(([name], k) => key(name, "kind", { k }, { selected: q.k === k, whole: true, padding: { horizontal: 12 }, maxWidth: "infinity" })));
const looks = (q, h) => HStack({ spacing: 8, maxWidth: "infinity" }, LOOKS.map((name, i) => Button({ action: "look", args: { i }, maxWidth: "infinity", label: name + (q.look === i ? ", 선택됨" : "") },
  VStack({ spacing: 8, height: h, maxWidth: "infinity", cornerRadius: 16, border: { color: q.look === i ? ink : rim, width: q.look === i ? 2 : 1 } }, h > 100 ? figure(q, outfit(q, i), 50) : HStack({ spacing: -4 }, outfit(q, i).slice(0, 4).map(p => dot(p[1], 22))), t(name, 13, q.look === i ? "bold" : "regular")))));

widget = {
  layout: 2,
  initialState: { side: "top", top: { k: 0, c: "sky" }, bottom: { k: 0, c: "navy" }, look: 0 },
  render(ctx) {
    const q = now(ctx.state), f = ctx.family, items = outfit(q), root = { containerBackground: { linear: [ground, ground] }, tint: ink, color: ink, padding: 4, lineGap: 3, align: "leading", spacing: 0, maxWidth: "infinity", maxHeight: "infinity" };
    const nextLook = o => key(LOOKS[q.look], "look", { i: (q.look + 1) % 3 }, { icon: "arrows-clockwise", ...o });
    if (f === "small") return VStack(root,
      HStack({ spacing: 8, margin: { horizontal: -4 } }, colorKey(q, dot(q.c, 32)), key(q.kind[0], "kind", { next: true }, { maxWidth: "infinity" })), Spacer({ minLength: 0 }),
      items.slice(0, 4).map(([, c, kind], i) => HStack({ spacing: 6, height: 20, ...FILL }, dot(c, 18), t(brief(c, kind), 13, i ? "regular" : "bold", { ...FILL, minScale: 0.9, ...(i ? { color: gray } : { accentable: true }) }))));
    // 왼쪽에 전체 착장, 오른쪽에 색 동그라미와 이름
    if (f === "medium") return HStack({ ...root, align: "center", spacing: 14 }, figure(q, items, 60), VStack({ spacing: 0, maxWidth: "infinity", maxHeight: "infinity" },
      HStack({ spacing: 8, maxWidth: "infinity", margin: { trailing: -4 } }, colorKey(q, dot(q.c, 32)), key(q.kind[0], "kind", { next: true }, { icon: "caret-right", maxWidth: "infinity" }), nextLook({ width: 88 })), Spacer({ minLength: 0 }),
      items.slice(0, 4).map(p => row(p, 20, 18, false, 13))));
    if (f === "large") return VStack(root, HStack({ spacing: 8, maxWidth: "infinity", margin: { horizontal: -4 } }, [["top", "상의"], ["bottom", "하의"]].map(([s, name]) => key(name, "side", { s }, { selected: q.side === s, width: 49 })),
      key(q.kind[0], "kind", { next: true, stay: true }, { icon: "caret-right", maxWidth: "infinity" }), nextLook({ width: 88 })), Spacer({ minLength: 0 }), palette(q), Spacer({ minLength: 0 }),
      HStack({ spacing: 14, height: 188, maxWidth: "infinity" }, figure(q, items, 92), VStack({ spacing: 0, ...FILL }, items.slice(0, 5).map(p => row(p, 37, 28)))));
    const picks = VStack({ spacing: 8, maxWidth: "infinity" }, sides(q), kinds(q), palette(q));
    const worn = (w, h, font) => HStack({ spacing: 16, height: h, maxWidth: "infinity" }, figure(q, items, w), VStack({ spacing: 0, ...FILL }, items.map(p => row(p, Math.floor(h / items.length), 36, true, font))));
    if (f === "extraLarge") return VStack(root, picks, Spacer({ minLength: 0 }), worn(130, 276, 13), Spacer({ minLength: 0 }), looks(q, 64));
    return HStack({ ...root, align: "top", spacing: 32 }, VStack({ spacing: 0, maxWidth: "infinity", maxHeight: "infinity" }, picks, Spacer({ minLength: 0 }), looks(q, 144)), worn(154, 316));
  },
  extraWide: ctx => widget.render(ctx),
  actions: {
    side(ctx, { s }) { ctx.state.side = s; },
    color(ctx, { c }) { const s = ctx.state; if (PAIRS[s.side][c]) s[s.side] = { ...s[s.side], c }; },
    nextColor(ctx) { const s = ctx.state, names = Object.keys(PAIRS[s.side]), p = s[s.side]; s[s.side] = { ...p, c: names[(names.indexOf(p.c) + 1) % names.length] }; },
    // stay: 같은 상의/하의 안에서만 넘긴다. 작은 크기에는 상의/하의 버튼이 없어 10가지를 이어서 넘긴다
    kind(ctx, { k, next, stay }) {
      const s = ctx.state, p = s[s.side];
      if (!next) { s[s.side] = { ...p, k }; return; }
      if (stay) { s[s.side] = { ...p, k: (p.k + 1) % KINDS[s.side].length }; return; }
      const [side, to] = ALL[(ALL.findIndex(([a, b]) => a === s.side && b === p.k) + 1) % ALL.length];
      s.side = side; s[side] = { ...s[side], k: to };
    },
    look(ctx, { i }) { ctx.state.look = i; },
  },
  leftOut: { small: ["side", "color", "look"], medium: ["side", "color"], large: ["nextColor"], extraLarge: ["nextColor"] },
};
