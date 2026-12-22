// 색 이름 → [화면 이름, 색값, 작은 크기에서 쓰는 짧은 이름]
const COLORS = {
  white: ["화이트", "#FAFAF7"], sky: ["스카이블루", "#A9C8E6", "스카이"], navy: ["네이비", "#1F2F54"], lgrey: ["연그레이", "#C6C9CD", "연회색"], grey: ["그레이", "#8B9097"],
  charcoal: ["차콜", "#43474E"], black: ["블랙", "#17181A"], beige: ["베이지", "#D9C3A0"], ivory: ["아이보리", "#F1E8D3", "크림"], pink: ["핑크", "#EFC3C6"],
  burgundy: ["버건디", "#6E1F30"], olive: ["올리브", "#666B3C"], khaki: ["카키", "#9C8F68"], brown: ["브라운", "#7B4E2E"], dbrown: ["다크브라운", "#472B1C", "밤색"],
  camel: ["카멜", "#BE8A4F"], green: ["그린", "#27513D"], indigo: ["인디고", "#2F4A78"], light: ["연청", "#8FB0D0"], silver: ["실버", "#BFC4CA"],
  orange: ["오렌지", "#D9702E"], mustard: ["머스터드", "#CFA135", "겨자색"], butter: ["버터", "#F3E3A1"], red: ["레드", "#B3322F"], lavender: ["라벤더", "#B9AED6"], plum: ["플럼", "#5B3A57"], sage: ["세이지", "#A3B093"],
  mint: ["민트", "#B5D8C8"], cobalt: ["코발트", "#2F55B0"], teal: ["틸", "#2B6470"], terra: ["테라코타", "#B4654A", "벽돌색"],
};
const KINDS = { top: ["셔츠", "재킷", "니트", "폴로", "티셔츠"], bottom: ["슬랙스", "치노", "데님", "코듀로이"] };
const LOOKS = ["클래식", "오피스", "주말", "감성"], ALL = [...KINDS.top.map((_, k) => ["top", k]), ...KINDS.bottom.map((_, k) => ["bottom", k])];
// 고른 색마다 룩 4가지를 직접 짝지었다. 짝은 [색 종류]
// 클래식 룩: 빈티지 웨스턴과 워크웨어. "짝, 양말 색, 신발, 타이나 반다나 색, 베스트 색(셔츠일 때)"
const CLASSIC = {
  top: {
    white: "indigo 생지 데님, grey, brown 워크 부츠, burgundy, dbrown", sky: "khaki 치노, ivory, brown 워크 부츠, burgundy, olive", navy: "beige 치노, burgundy, dbrown 워크 부츠, burgundy, brown", grey: "indigo 생지 데님, ivory, dbrown 워크 부츠, navy, charcoal",
    charcoal: "khaki 치노, grey, black 웨스턴 부츠, burgundy, dbrown", black: "indigo 생지 데님, grey, black 웨스턴 부츠, burgundy, charcoal", beige: "indigo 생지 데님, ivory, camel 스웨이드 부츠, navy, dbrown", ivory: "indigo 생지 데님, ivory, camel 스웨이드 부츠, burgundy, brown",
    burgundy: "indigo 생지 데님, grey, dbrown 워크 부츠, beige, charcoal", olive: "beige 치노, ivory, brown 워크 부츠, burgundy, dbrown", brown: "indigo 생지 데님, ivory, dbrown 웨스턴 부츠, navy, olive", camel: "indigo 생지 데님, ivory, dbrown 웨스턴 부츠, navy, dbrown",
    green: "beige 치노, ivory, brown 워크 부츠, burgundy, dbrown", orange: "indigo 생지 데님, ivory, brown 워크 부츠, navy, dbrown", mustard: "indigo 생지 데님, ivory, dbrown 워크 부츠, navy, dbrown", butter: "indigo 생지 데님, ivory, camel 스웨이드 부츠, burgundy, brown",
    red: "indigo 생지 데님, ivory, brown 워크 부츠, navy, charcoal", pink: "khaki 치노, ivory, brown 워크 부츠, navy, olive", lavender: "charcoal 트위드 팬츠, grey, dbrown 워크 부츠, plum, charcoal", plum: "khaki 치노, grey, dbrown 워크 부츠, beige, charcoal",
    sage: "dbrown 코듀로이, ivory, camel 스웨이드 부츠, burgundy, brown", mint: "khaki 치노, ivory, brown 워크 부츠, navy, olive", cobalt: "beige 치노, ivory, brown 워크 부츠, burgundy, dbrown", teal: "beige 치노, ivory, brown 워크 부츠, burgundy, dbrown",
    terra: "indigo 생지 데님, ivory, camel 스웨이드 부츠, navy, dbrown", dbrown: "indigo 생지 데님, ivory, camel 스웨이드 부츠, beige, olive",
  },
  bottom: {
    navy: "sky 웨스턴 셔츠, burgundy, brown 워크 부츠, burgundy, brown", charcoal: "ivory 헨리넥, grey, black 웨스턴 부츠, burgundy", grey: "indigo 웨스턴 셔츠, ivory, dbrown 워크 부츠, burgundy, charcoal", beige: "indigo 웨스턴 셔츠, ivory, brown 워크 부츠, burgundy, dbrown",
    black: "charcoal 헨리넥, grey, black 웨스턴 부츠, burgundy", brown: "sky 웨스턴 셔츠, ivory, dbrown 워크 부츠, navy, olive", indigo: "ivory 헨리넥, ivory, camel 스웨이드 부츠, burgundy", ivory: "indigo 웨스턴 셔츠, ivory, camel 스웨이드 부츠, burgundy, brown",
    lgrey: "navy 헨리넥, grey, dbrown 워크 부츠, burgundy", khaki: "sky 웨스턴 셔츠, ivory, brown 워크 부츠, burgundy, dbrown", olive: "ivory 헨리넥, ivory, brown 워크 부츠, navy", camel: "indigo 웨스턴 셔츠, ivory, dbrown 웨스턴 부츠, burgundy, dbrown", light: "brown 카디건, ivory, dbrown 웨스턴 부츠, burgundy",
    orange: "indigo 웨스턴 셔츠, ivory, brown 워크 부츠, navy, dbrown", mustard: "indigo 웨스턴 셔츠, ivory, dbrown 워크 부츠, burgundy, dbrown", terra: "ivory 헨리넥, ivory, brown 워크 부츠, navy", burgundy: "sky 웨스턴 셔츠, grey, dbrown 워크 부츠, navy, charcoal", pink: "indigo 웨스턴 셔츠, ivory, camel 스웨이드 부츠, burgundy, dbrown",
    lavender: "white 웨스턴 셔츠, grey, dbrown 워크 부츠, plum, charcoal", plum: "grey 헨리넥, grey, dbrown 워크 부츠, beige", sage: "ivory 헨리넥, ivory, brown 워크 부츠, burgundy", green: "beige 웨스턴 셔츠, ivory, brown 워크 부츠, burgundy, dbrown", cobalt: "ivory 헨리넥, ivory, brown 워크 부츠, burgundy",
    teal: "beige 웨스턴 셔츠, ivory, brown 워크 부츠, burgundy, dbrown", dbrown: "sky 웨스턴 셔츠, ivory, camel 스웨이드 부츠, burgundy, olive", white: "indigo 웨스턴 셔츠, ivory, brown 워크 부츠, burgundy, dbrown",
  },
};
// 마른 체형 기준: 겹쳐 입어 상체에 볼륨을 주고, 바지는 투턱·세미와이드·부츠컷, 위아래가 모두 어두운 조합은 줄인다.
// 오피스와 주말: 긴 바지, 얇은 벨트, 블루종. "짝, 신발, 포인트 색"
const OFFICE = {
  top: {
    white: "black 투턱 슬랙스, black 더비, burgundy", sky: "charcoal 투턱 슬랙스, black 더비, burgundy", navy: "grey 투턱 슬랙스, dbrown 로퍼, burgundy", grey: "black 투턱 슬랙스, black 로퍼, burgundy",
    charcoal: "beige 투턱 슬랙스, black 더비, burgundy", black: "grey 투턱 슬랙스, dbrown 앵클 부츠, burgundy", beige: "dbrown 투턱 슬랙스, dbrown 로퍼, navy", ivory: "black 투턱 슬랙스, black 더비, red",
    burgundy: "grey 투턱 슬랙스, black 로퍼, navy", olive: "charcoal 투턱 슬랙스, dbrown 로퍼, burgundy", brown: "beige 투턱 슬랙스, dbrown 앵클 부츠, navy", camel: "charcoal 투턱 슬랙스, black 로퍼, navy",
    green: "beige 투턱 슬랙스, dbrown 로퍼, burgundy", orange: "charcoal 투턱 슬랙스, dbrown 로퍼, navy", mustard: "charcoal 투턱 슬랙스, dbrown 로퍼, navy", butter: "dbrown 투턱 슬랙스, dbrown 로퍼, burgundy",
    red: "black 투턱 슬랙스, black 로퍼, black", pink: "charcoal 투턱 슬랙스, black 더비, burgundy", lavender: "charcoal 투턱 슬랙스, black 로퍼, plum", plum: "beige 투턱 슬랙스, black 로퍼, grey",
    sage: "dbrown 투턱 슬랙스, dbrown 로퍼, burgundy", mint: "charcoal 투턱 슬랙스, dbrown 로퍼, navy", cobalt: "charcoal 투턱 슬랙스, black 더비, burgundy", teal: "beige 투턱 슬랙스, dbrown 로퍼, burgundy",
    terra: "charcoal 투턱 슬랙스, dbrown 로퍼, navy", dbrown: "beige 투턱 슬랙스, dbrown 앵클 부츠, camel",
  },
  bottom: {
    navy: "ivory 줄무늬 셔츠, dbrown 로퍼, burgundy", charcoal: "ivory 케이블 니트, dbrown 앵클 부츠, burgundy", grey: "navy 케이블 니트, black 로퍼, burgundy", beige: "navy 케이블 니트, dbrown 로퍼, burgundy",
    black: "ivory 줄무늬 셔츠, black 더비, red", brown: "sky 줄무늬 셔츠, dbrown 로퍼, navy", indigo: "sky 줄무늬 셔츠, dbrown 로퍼, burgundy", ivory: "navy 케이블 니트, brown 로퍼, burgundy",
    lgrey: "charcoal 케이블 니트, black 더비, burgundy", khaki: "ivory 줄무늬 셔츠, dbrown 로퍼, navy", olive: "ivory 줄무늬 셔츠, dbrown 로퍼, burgundy", camel: "navy 케이블 니트, dbrown 로퍼, burgundy",
    light: "white 줄무늬 셔츠, black 로퍼, navy", orange: "white 줄무늬 셔츠, dbrown 로퍼, navy", mustard: "navy 케이블 니트, dbrown 로퍼, burgundy", terra: "ivory 줄무늬 셔츠, dbrown 로퍼, navy",
    burgundy: "grey 케이블 니트, black 로퍼, navy", pink: "charcoal 케이블 니트, black 로퍼, navy", lavender: "charcoal 케이블 니트, black 로퍼, navy", plum: "ivory 줄무늬 셔츠, black 로퍼, grey",
    sage: "ivory 줄무늬 셔츠, dbrown 로퍼, burgundy", green: "ivory 줄무늬 셔츠, dbrown 로퍼, burgundy", cobalt: "white 줄무늬 셔츠, black 더비, burgundy", teal: "ivory 줄무늬 셔츠, dbrown 로퍼, burgundy",
    dbrown: "sky 줄무늬 셔츠, dbrown 로퍼, burgundy", white: "navy 케이블 니트, dbrown 로퍼, burgundy",
  },
};
const WEEKEND = {
  top: {
    white: "brown 부츠컷 팬츠, black 앵클 부츠, black", sky: "indigo 루즈 데님, brown 웨스턴 부츠, burgundy", navy: "light 부츠컷 데님, dbrown 앵클 부츠, grey", grey: "indigo 루즈 데님, black 더비, burgundy",
    charcoal: "indigo 루즈 데님, dbrown 웨스턴 부츠, burgundy", black: "light 부츠컷 데님, black 웨스턴 부츠, grey", beige: "indigo 루즈 데님, brown 앵클 부츠, navy", ivory: "indigo 루즈 데님, brown 웨스턴 부츠, burgundy",
    burgundy: "beige 부츠컷 팬츠, burgundy 로퍼, olive", olive: "indigo 루즈 데님, brown 앵클 부츠, mustard", brown: "light 부츠컷 데님, dbrown 앵클 부츠, camel", camel: "indigo 루즈 데님, brown 웨스턴 부츠, burgundy",
    green: "indigo 루즈 데님, brown 앵클 부츠, beige", orange: "indigo 루즈 데님, dbrown 앵클 부츠, navy", mustard: "light 부츠컷 데님, brown 웨스턴 부츠, navy", butter: "light 부츠컷 데님, white 스니커즈, navy",
    red: "black 부츠컷 팬츠, black 앵클 부츠, black", pink: "light 부츠컷 데님, white 스니커즈, grey", lavender: "light 부츠컷 데님, white 스니커즈, grey", plum: "grey 부츠컷 팬츠, black 앵클 부츠, navy",
    sage: "ivory 루즈 데님, brown 앵클 부츠, olive", mint: "light 부츠컷 데님, white 스니커즈, navy", cobalt: "ivory 루즈 데님, black 앵클 부츠, grey", teal: "indigo 루즈 데님, dbrown 앵클 부츠, beige",
    terra: "light 부츠컷 데님, dbrown 앵클 부츠, navy", dbrown: "light 부츠컷 데님, dbrown 앵클 부츠, grey",
  },
  bottom: {
    navy: "brown 레더 재킷, dbrown 앵클 부츠, burgundy", charcoal: "black 레더 재킷, black 앵클 부츠, navy", grey: "black 레더 재킷, black 웨스턴 부츠, burgundy", beige: "brown 스웨이드 재킷, brown 앵클 부츠, navy",
    black: "camel 스웨이드 재킷, burgundy 로퍼, olive", brown: "navy 셔츠, black 로퍼, mustard", indigo: "brown 스웨이드 재킷, brown 웨스턴 부츠, burgundy", ivory: "camel 스웨이드 재킷, brown 앵클 부츠, navy",
    lgrey: "navy 울 재킷, black 더비, burgundy", khaki: "dbrown 레더 재킷, dbrown 앵클 부츠, burgundy", olive: "brown 스웨이드 재킷, brown 앵클 부츠, navy", camel: "navy 울 재킷, dbrown 앵클 부츠, burgundy",
    light: "dbrown 울 재킷, dbrown 앵클 부츠, camel", orange: "navy 울 재킷, dbrown 앵클 부츠, grey", mustard: "brown 레더 재킷, dbrown 앵클 부츠, navy", terra: "navy 울 재킷, dbrown 앵클 부츠, burgundy",
    burgundy: "camel 레더 재킷, black 앵클 부츠, grey", pink: "grey 울 재킷, white 스니커즈, navy", lavender: "charcoal 울 재킷, black 로퍼, plum", plum: "grey 레더 재킷, black 앵클 부츠, navy",
    sage: "brown 스웨이드 재킷, brown 앵클 부츠, navy", green: "camel 스웨이드 재킷, brown 앵클 부츠, navy", cobalt: "black 레더 재킷, black 앵클 부츠, burgundy", teal: "camel 스웨이드 재킷, dbrown 앵클 부츠, navy",
    dbrown: "camel 스웨이드 재킷, dbrown 앵클 부츠, navy", white: "brown 스웨이드 재킷, brown 앵클 부츠, navy",
  },
};
// 감성 룩: 색마다 직접 고른 한 벌. "짝의 색 종류, 양말 색, 신발 색 종류, 포인트 악세서리 색"
const MOODS = {
  top: {
    white: "sage 투턱 치노, terra, brown 로퍼, green", sky: "brown 코듀로이, orange, dbrown 로퍼, orange", navy: "camel 코듀로이, burgundy, brown 앵클 부츠, mustard", grey: "burgundy 코듀로이, pink, black 로퍼, plum",
    charcoal: "sage 투턱 치노, mustard, brown 로퍼, mustard", black: "camel 코듀로이, burgundy, burgundy 로퍼, ivory", beige: "terra 코듀로이, ivory, dbrown 로퍼, green", ivory: "dbrown 코듀로이, orange, camel 로퍼, orange",
    burgundy: "camel 코듀로이, pink, dbrown 로퍼, pink", olive: "ivory 코듀로이, orange, brown 앵클 부츠, orange", brown: "light 부츠컷 데님, butter, dbrown 로퍼, sky", camel: "burgundy 코듀로이, sky, dbrown 로퍼, teal",
    green: "ivory 코듀로이, pink, burgundy 로퍼, pink", orange: "beige 투턱 치노, green, brown 로퍼, green", mustard: "brown 코듀로이, teal, dbrown 로퍼, teal", butter: "light 부츠컷 데님, sage, brown 로퍼, green",
    red: "light 부츠컷 데님, ivory, burgundy 로퍼, navy", pink: "olive 투턱 치노, burgundy, brown 로퍼, burgundy", lavender: "beige 투턱 치노, plum, dbrown 로퍼, plum", plum: "sage 투턱 치노, lavender, dbrown 로퍼, lavender",
    sage: "brown 코듀로이, butter, brown 로퍼, terra", mint: "dbrown 투턱 치노, pink, brown 로퍼, terra", cobalt: "brown 부츠컷 팬츠, mustard, dbrown 로퍼, mustard", teal: "camel 코듀로이, mustard, brown 앵클 부츠, mustard",
    terra: "sage 투턱 치노, ivory, dbrown 로퍼, butter", dbrown: "ivory 코듀로이, sky, burgundy 로퍼, sky",
  },
  bottom: {
    navy: "green 케이블 니트, pink, burgundy 로퍼, pink", charcoal: "lavender 케이블 니트, plum, black 로퍼, plum", grey: "pink 케이블 니트, burgundy, burgundy 로퍼, burgundy", beige: "orange 케이블 니트, green, brown 로퍼, green",
    black: "teal 카디건, mustard, black 로퍼, mustard", brown: "cobalt 케이블 니트, mustard, dbrown 앵클 부츠, mustard", ivory: "olive 케이블 니트, orange, brown 앵클 부츠, orange", lgrey: "butter 케이블 니트, lavender, white 스니커즈, lavender",
    khaki: "cobalt 케이블 니트, orange, brown 로퍼, orange", olive: "pink 셔츠, burgundy, brown 로퍼, burgundy", camel: "teal 케이블 니트, mustard, dbrown 로퍼, mustard", light: "brown 카디건, butter, dbrown 로퍼, butter",
    indigo: "mustard 케이블 니트, terra, brown 앵클 부츠, terra", burgundy: "camel 케이블 니트, pink, dbrown 로퍼, pink", white: "sage 케이블 니트, terra, brown 로퍼, terra", green: "pink 케이블 니트, ivory, burgundy 로퍼, burgundy",
    sage: "terra 케이블 니트, ivory, dbrown 로퍼, butter", mustard: "plum 케이블 니트, lavender, dbrown 로퍼, lavender", terra: "ivory 케이블 니트, sage, brown 로퍼, sage", pink: "burgundy 케이블 니트, ivory, burgundy 로퍼, navy",
    lavender: "ivory 케이블 니트, green, white 스니커즈, green", cobalt: "butter 케이블 니트, orange, white 스니커즈, orange", teal: "camel 케이블 니트, mustard, dbrown 로퍼, mustard", dbrown: "sky 케이블 니트, orange, dbrown 로퍼, orange",
    orange: "ivory 터틀넥, green, brown 로퍼, green", plum: "pink 케이블 니트, lavender, burgundy 로퍼, lavender",
  },
};
// 색 고르기: 먼저 계열, 그다음 그 안의 색. 계열을 누르면 첫 색이 바로 골라진다
const FAMILIES = {
  top: [["white", "ivory", "grey", "charcoal", "black"], ["beige", "camel", "brown", "dbrown"], ["burgundy", "red", "terra", "pink"], ["mustard", "orange", "butter"], ["olive", "green", "sage", "mint"], ["navy", "sky", "cobalt", "teal"], ["lavender", "plum"]],
  bottom: [["black", "grey", "charcoal", "lgrey", "ivory", "white"], ["beige", "khaki", "camel", "brown", "dbrown"], ["burgundy", "terra", "pink"], ["mustard", "orange"], ["olive", "green", "sage"], ["navy", "indigo", "light", "cobalt", "teal"], ["lavender", "plum"]],
};
const FAMILY_NAMES = ["흰색과 검정 계열", "브라운 계열", "레드 계열", "옐로 계열", "그린 계열", "블루 계열", "퍼플 계열"], FAMILY_PICKED = ["흰색과 검정 계열, 선택됨", "브라운 계열, 선택됨", "레드 계열, 선택됨", "옐로 계열, 선택됨", "그린 계열, 선택됨", "블루 계열, 선택됨", "퍼플 계열, 선택됨"], familyOf = (side, c) => Math.max(0, FAMILIES[side].findIndex(f => f.includes(c)));
// 날짜와 날씨. band 0 더움, 1 가벼운 차림, 2 쌀쌀함, 3 추움. 체감 온도로 나누고, 날씨를 모르면 달로 짐작한다
const dayOf = (ms, zone) => new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ms));
const SEASON = [3, 3, 2, 2, 1, 0, 0, 0, 1, 2, 2, 3], bandOf = feel => (feel >= 24 ? 0 : feel >= 17 ? 1 : feel >= 9 ? 2 : 3);
const isWet = c => (c >= 51 && c <= 67) || (c >= 80 && c <= 82) || c >= 95, isSnow = c => (c >= 71 && c <= 77) || c === 85 || c === 86;
// 오늘의 추천: 평일은 오피스와 클래식 위주, 주말은 주말과 감성. 추천을 누를 때마다 다음 한 벌
// 계절 색: 겨울, 봄, 여름, 가을. 오늘의 추천이 고르는 상의 색
const SEASON_COLORS = [["charcoal", "navy", "ivory", "burgundy", "grey", "green", "black", "camel"], ["butter", "sage", "lavender", "sky", "pink", "ivory", "mint", "white"], ["white", "sky", "mint", "ivory", "navy", "butter", "beige", "lavender"], ["brown", "burgundy", "mustard", "olive", "camel", "terra", "orange", "dbrown"]];
const DAY_LOOKS = { work: [1, 0, 3], rest: [2, 3, 0] }, DAY_KINDS = [[4, 3, 0], [0, 3, 2], [2, 0, 1, 3], [2, 0, 2, 4]];
const pickOf = (day, turn, band) => {
  const n = Math.round(Date.parse(day + "T00:00:00Z") / 864e5), rest = [0, 6].includes(new Date(n * 864e5).getUTCDay()), at = (list, i) => list[i % list.length];
  const look = at(rest ? DAY_LOOKS.rest : DAY_LOOKS.work, n + turn), k = at(DAY_KINDS[band], n + turn + Math.floor((n + turn) / 3)), c = at(SEASON_COLORS[Math.floor(+day.slice(5, 7) % 12 / 3)], n * 3 + turn * 5);
  return { side: "top", k, c, look };
};
const now = ctx => {
  const s = ctx.state, day = dayOf(ctx.now, ctx.timeZone), wx = s.wx?.day === day ? s.wx : null, band = wx ? bandOf(wx.feel) : SEASON[+day.slice(5, 7) - 1], mine = s.mine === day, p = s[s.side];
  const pick = mine ? { side: s.side, k: p.k, c: p.c, look: s.look } : pickOf(day, s.turnDay === day ? s.turn : 0, band);
  return { ...pick, kind: KINDS[pick.side][pick.k], day, mine, wx, band, wet: wx ? wx.wet : false, bare: s.bare === true, open: s.open ?? 0 };
};
// 직접 고르기 시작하면 지금 보이는 한 벌에서 이어 간다. 다음 날에는 다시 오늘의 추천
const adopt = ctx => { const q = now(ctx), s = ctx.state; if (!q.mine) Object.assign(s, { side: q.side, [q.side]: { k: q.k, c: q.c }, look: q.look, mine: q.day }); return s; };
// 추천: [갈래, 색, 종류, 그림]의 목록
const TABLES = [CLASSIC, OFFICE, WEEKEND, MOODS], split = p => { const [c, ...kind] = p.split(" "); return [c, kind.join(" ")]; };
const isShirt = kind => kind.endsWith("셔츠") && kind !== "티셔츠", isJacket = kind => kind.endsWith("재킷"), isLight = kind => ["티셔츠", "폴로", "헨리넥"].includes(kind);
const LAYERS = [["olive", "brown", "navy", "beige"], ["grey", "navy", "camel", "ivory"], ["olive", "navy", "grey", "camel"], ["ivory", "grey", "navy", "camel"]];
const COATS = [["navy", "dbrown", "olive", "camel"], ["charcoal", "camel", "navy", "grey"], ["camel", "navy", "olive", "grey"], ["beige", "charcoal", "navy", "olive"]], COAT_KIND = ["피코트", "울 코트", "더플 코트", "발마칸 코트"];
// 더운 날에는 두꺼운 짝을 얇은 것으로, 비 오는 날에는 신발을 부츠로
const lightTop = (kind, band) => (band > 1 ? kind : isJacket(kind) ? "셔츠" : kind === "케이블 니트" ? (band ? "니트" : "폴로") : ["카디건", "터틀넥"].includes(kind) ? (band ? "니트" : "티셔츠") : kind);
const lightPants = (kind, band) => (band > 1 || !/코듀로이|트위드/.test(kind) ? kind : band ? "치노" : "린넨 팬츠");
const shoesFor = ([c, kind], band, wet) => (wet ? [c === "white" ? "black" : c === "camel" ? "brown" : c, "첼시 부츠"] : band === 0 && kind.endsWith("부츠") ? [c, "로퍼"] : [c, kind]);
const outfit = (q, look = q.look) => {
  const band = q.band ?? 2;
  const cells = TABLES[look][q.side][q.c].split(", ").map(split), short = cells.length === 3, [[pc, raw]] = cells, isTop = q.side === "top", pt = (isTop ? lightPants : lightTop)(raw, band), topColor = isTop ? q.c : pc, topKind = isTop ? q.kind : pt, pants = isTop ? pc : q.c;
  const [shoe, shoeKind] = shoesFor(cells[short ? 1 : 2], band, q.wet), point = cells[short ? 2 : 3][0], sock = !short ? cells[1][0] : lum(COLORS[pants][1]) < 0.12 && pants !== "indigo" ? pants : shoe === "white" ? "white" : "ivory";
  const leather = shoe === "burgundy" ? "dbrown" : shoe === "white" ? "brown" : shoe, belt = ["벨트", leather, look ? "슬림 벨트" : "가죽 벨트", "belt"], watch = ["시계", look === 2 ? "silver" : leather, look === 2 ? "메탈 시계" : "가죽 시계", "watch"];
  const plain = look ? "ivory" : "white", inner = ["이너", topColor === plain || point === plain || topColor === "white" ? "sky" : plain, look ? "줄무늬 셔츠" : "셔츠", "shirt-folded"], tie = ["타이", point, ["니트 타이", "실크 타이", "줄무늬 타이", "실크 타이"][look], "tie"];
  const scarf = (part, kind) => [part, point, kind, "scarf"], shirt = isShirt(topKind);
  // 겹쳐 입기는 쌀쌀한 날부터, 코트는 추운 날에만. 색은 상의, 하의, 포인트와 겹치지 않는 것
  const free = list => list.find(c => ![topColor, pants, point].includes(c)), layer = (part, kind, icon, c = free(LAYERS[look])) => [part, c, kind, icon], cardigan = c => layer("겉옷", "카디건", "vest", c);
  const layered = band > 1 && !q.bare, coat = band > 2 && !q.bare ? layer("겉옷", COAT_KIND[look], "coat-hanger", free(COATS[look])) : null, muffler = scarf("머플러", "울 머플러"), neck = scarf("스카프", look ? "스카프" : "반다나");
  const vest = look ? layer("베스트", "니트 베스트", "vest") : ["베스트", (cells[4] ?? ["olive"])[0], "트위드 베스트", "vest"];
  const knit = band === 0 ? [belt, watch] : look === 0 ? [neck, belt, watch] : look === 1 ? [["이너", topColor === "white" ? "sky" : "white", "셔츠", "shirt-folded"], belt, watch] : look === 2 ? (band > 1 ? [muffler, belt, watch] : [belt, watch]) : [scarf("실크", "실크 스카프"), belt, watch];
  const base = isJacket(topKind) ? (coat ? [coat, inner, tie] : [tie, inner, belt])
    : shirt ? (coat ? (look < 2 ? [coat, vest, tie] : [coat, look === 2 ? muffler : tie, belt]) : layered ? [[tie, vest, belt], [tie, vest, belt], [cardigan(point), belt, watch], [tie, cardigan(), belt]][look] : band && look !== 2 ? [tie, belt, watch] : [belt, watch])
      : isLight(topKind) ? (coat ? [coat, muffler, belt] : layered ? (topKind === "폴로" ? [cardigan(), belt, watch] : [layer("겉옷", "오버셔츠", "shirt-folded"), look === 1 ? watch : neck, belt]) : band && look !== 1 ? [neck, belt, watch] : [belt, watch])
        : coat && topKind !== "카디건" ? [coat, ...knit.slice(0, 2)] : knit;
  const extras = q.wet ? [base[0], ["우산", pants === "navy" ? "dbrown" : "navy", "장우산", "umbrella"], base[1]] : base;
  return [[isTop ? "하의" : "상의", pc, pt, isTop ? "pants" : isLight(pt) ? "t-shirt" : "shirt-folded"], ["양말", sock, look ? "립 양말" : "부츠 양말", "sock"],
    ["신발", shoe, shoeKind, shoeKind === "스니커즈" ? "sneaker" : shoeKind.endsWith("부츠") ? "boot" : "shoe"], ...extras];
};

const ground = { light: "#FFFFFF", dark: "#1B1D22" }, ink = { light: "#1A2136", dark: "#F0F1F4" }, gray = { light: "#1A2136B3", dark: "#F0F1F4B3" }, rim = { light: "#1A213633", dark: "#F0F1F466" };
const t = (s, font, weight = "regular", o = {}) => Text(s, { font, weight, color: ink, lineLimit: 1, ...o });
const lum = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
const on = c => (lum(COLORS[c][1]) > 0.19 ? "#1A2136" : "#FFFFFF");
const SHAPES = {
  vest: [["M", 0.24, 0.04], ["L", 0.5, 0.46], ["L", 0.76, 0.04], ["L", 0.88, 0.34], ["L", 0.88, 0.9], ["L", 0.66, 0.98], ["L", 0.5, 0.86], ["L", 0.34, 0.98], ["L", 0.12, 0.9], ["L", 0.12, 0.34], ["Z"]],
  scarf: [["M", 0.12, 0.1], ["Q", 0.5, 0.36, 0.88, 0.1], ["L", 0.94, 0.34], ["Q", 0.78, 0.48, 0.62, 0.52], ["L", 0.66, 0.98], ["L", 0.36, 0.98], ["L", 0.36, 0.52], ["Q", 0.18, 0.46, 0.06, 0.34], ["Z"]],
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

// 위치를 쓰는 위젯은 읽어 주는 말이 코드에 통째로 있어야 한다
const PICKED = { "상의": "상의, 선택됨", "하의": "하의, 선택됨", "셔츠": "셔츠, 선택됨", "재킷": "재킷, 선택됨", "니트": "니트, 선택됨", "폴로": "폴로, 선택됨", "티셔츠": "티셔츠, 선택됨", "슬랙스": "슬랙스, 선택됨", "치노": "치노, 선택됨", "데님": "데님, 선택됨", "코듀로이": "코듀로이, 선택됨", "클래식": "클래식, 선택됨", "오피스": "오피스, 선택됨", "주말": "주말, 선택됨", "감성": "감성, 선택됨", "겉옷": "겉옷, 선택됨" };
const key = (label, action, args, { selected, icon, whole, ...o } = {}) => Button({ action, args, ...(selected ? { label: PICKED[label] } : {}), ...(o.maxWidth ? { maxWidth: "infinity" } : {}) }, HStack({ spacing: 4, height: 32, clip: "capsule", ...(selected ? { background: ink } : { border: { color: rim, width: 1 } }), ...o },
  t(label, 13, "semibold", { color: selected ? ground : ink, ...(whole ? { fixedSize: true } : {}) }), icon ? Icon(icon, { font: 17, color: gray }) : null));
const COL = 42;
const swatch = (q, c, named, col = COL, size = 32) => Button({ action: "color", args: { c }, label: c === q.c ? "지금 고른 색" : COLORS[c][0] }, VStack({ spacing: 2, ...(named ? { width: col } : {}) }, ZStack({ width: 32, height: 32 }, plainDot(c, size), c === q.c ? Icon("check", { font: 17, weight: "bold", color: on(c) }) : null),
  named ? t(COLORS[c][2] ?? COLORS[c][0], 13, c === q.c && col >= COL ? "bold" : "regular", { color: c === q.c ? ink : gray, fixedSize: true }) : null));
// 두 색으로 나뉜 동그라미가 계열, 한 색 동그라미가 색
const familyKey = (q, i, size = 32) => { const f = FAMILIES[q.side][i], mine = f.includes(q.c), d = mine ? size - 8 : size; return Button({ action: "family", args: { i }, label: mine ? FAMILY_PICKED[i] : FAMILY_NAMES[i] }, ZStack({ width: 32, height: 32 }, mine ? Circle({ stroke: ink, lineWidth: 2, width: size - 2, height: size - 2 }) : null,
  ZStack({ width: d, height: d, clip: "circle", border: { color: rim, width: 1 } }, HStack({ spacing: 0 }, [f[0], f.length > 4 ? f[4] : f[1]].map(c => Rectangle({ fill: COLORS[c][1], width: d / 2, height: d })))))); };
const spread = cells => HStack({ spacing: 0, maxWidth: "infinity" }, cells.flatMap((cell, i) => [i ? Spacer({ minLength: 0 }) : null, cell]));
const families = (q, size) => spread(FAMILY_NAMES.map((_, i) => familyKey(q, i, size)));
const shades = (q, tight) => { const list = FAMILIES[q.side][familyOf(q.side, q.c)], col = tight && list.length > 5 ? 39 : COL; return HStack({ spacing: 0, ...FILL, ...(col < COL ? { margin: { leading: -8, trailing: -2 } } : {}) }, list.map(c => swatch(q, c, true, col, tight ? 30 : 32))); };
const palette = q => VStack({ spacing: 8, maxWidth: "infinity" }, families(q), shades(q));
const colorKey = (q, o) => Button({ action: "picker", args: { to: q.open ? 0 : 1 }, label: q.open ? "색 고르기 닫기" : "색 고르기" }, o);
const back = () => Button({ action: "picker", args: { to: 1 }, label: "계열로 돌아가기" }, Icon("caret-left", { font: 17, color: ink, width: 32, height: 32, clip: "circle", border: { color: rim, width: 1 } }));
// 전체 착장 그림. 가로 100, 세로 200 칸 위에 옷을 입는 순서대로 겹친다. flip: 좌우를 뒤집은 짝
const cut = (s, flip) => s.split(/(?=[MLQCZ])/).map(p => [p[0], ...(p.slice(1).match(/[\d.]+/g) ?? []).map((n, i) => (i % 2 ? n / 200 : (flip ? 100 - n : +n) / 100))]);
const LONG = "M38 8C33 12 26 13 21 16Q14 19 12 30L4 80L15 83L25 46L25 HEML75 HEML75 46L85 83L96 80L88 30Q86 19 79 16C74 13 67 12 62 8Q50 17 38 8Z", SHORT = "M38 8C33 12 26 13 21 16Q14 19 11 30L4 48L18 54L25 42L25 HEML75 HEML75 42L82 54L96 48L89 30Q86 19 79 16C74 13 67 12 62 8Q50 17 38 8Z";
const figure = (q, items, w, look = q.look) => {
  const isTop = q.side === "top", get = part => items.find(p => p[0] === part), [, tc, tk] = isTop ? [0, q.c, q.kind] : items[0], [, pc, pk] = isTop ? items[0] : [0, q.c, q.kind];
  const hex = c => COLORS[c][1], dark = c => lum(hex(c)) < 0.19, h = w * 2, thin = Math.max(0.75, w / 110);
  const edge = c => (dark(c) ? "#FFFFFF73" : "#1A213659"), seam = c => (dark(c) ? "#FFFFFF4D" : "#1A213633");
  const line = (d, color, o) => Path({ d: cut(d), stroke: color, lineWidth: thin, lineCap: "round", width: w, height: h, ...o });
  const piece = (d, c, flip) => [Path({ d: cut(d, flip), fill: hex(c), width: w, height: h }), Path({ d: cut(d, flip), stroke: edge(c), lineWidth: thin, width: w, height: h })], pair = (d, c) => { const both = [...cut(d), ...cut(d, true)]; return [Path({ d: both, fill: hex(c), width: w, height: h }), Path({ d: both, stroke: edge(c), lineWidth: thin, width: w, height: h })]; };
  const sock = get("양말")[1], [, shoe, shoeKind] = get("신발"), tie = get("타이"), watch = get("시계"), muffler = get("머플러"), scarf = get("스카프"), inner = get("이너"), belt = get("벨트")?.[1] ?? (shoe === "white" ? "brown" : shoe), umbrella = get("우산"), coat = get("겉옷")?.[2].endsWith("코트"), boots = shoeKind.endsWith("부츠"), silk = get("실크"), over = get("겉옷"), vest = get("베스트"), sneakers = shoeKind === "스니커즈";
  const modern = look > 0, blouson = look > 1 && isJacket(tk), jacket = isJacket(tk) && !blouson, tee = tk === "티셔츠", polo = tk === "폴로", shirt = isShirt(tk), tucked = shirt || modern && tk !== "카디건", collar = c => pair("M38 8L50 17L42 27L33 12Z", c);
  const tieOn = tie ? piece(jacket ? "M46 16L54 16L52 22L54 44L50 58L46 44L48 22Z" : "M46 16L54 16L52 22L56 70L50 78L44 70L48 22Z", tie[1]).concat(tie[2] === "줄무늬 타이" ? line((jacket ? [30, 38, 46] : [32, 42, 52, 62]).map(y => "M47 " + (y + 4) + "L53 " + y).join(""), "#F1E8D3", { lineWidth: thin * 2 }) : []) : null;
  const stripes = c => line([30, 35, 40, 45, 55, 60, 65, 70].map(x => "M" + x + " 24L" + x + " 84").join(""), seam(c));
  const beltOn = [piece("M26 83L74 83L74 88L26 88Z", belt), line("M47 83L53 83L53 88L47 88Z", "#D9C9A0")];
  const flare = pk.includes("부츠컷") || look > 1 && pk === "데님", crease = modern ? ["M36 98L33 178", "M64 98L67 178"] : ["M37 98L33 176", "M63 98L67 176"];
  const trouser = pk.includes("데님") ? line("M25 100L35 97L37 88M75 100L65 97L63 88" + (flare ? "M21 176L45 176M55 176L79 176" : modern ? "M22 176L45 176M55 176L78 176" : "M23 172L42 172M58 172L77 172"), seam(pc))
    : pk.includes("코듀로이") ? line([28, 33, 38, 62, 67, 72].map(x => "M" + x + " 98L" + (x < 50 ? x - 1 : x + 1) + " 176").join(""), seam(pc)) : line(crease.join("") + (pk.includes("투턱") ? "M33 89L32 104M67 89L68 104M41 89L40 100M59 89L60 100" : ""), seam(pc));
  return ZStack({ width: w, height: h, label: "전체 착장 그림" },
    pair("M27 172L40 172L40 190L27 190Z", sock), pair(boots ? "M26 179L42 179L42 197L12 197Q10 190 20 188Q26 186 26 179Z" : "M28 185Q35 189 42 185L42 197L12 197Q10 190 19 189Q25 188 28 185Z", shoe),
    sneakers ? [line("M13 194L41 194", "#1A213680"), line("M59 194L87 194", "#1A213680")] : null,
    piece(flare ? "M27 84L73 84L74 132L80 182L55 182L55 132L51 114L49 114L45 132L45 182L20 182L26 132Z" : modern ? "M27 84L73 84L79 182L55 182L51 116L49 116L45 182L21 182Z" : "M27 84L73 84L78 178L58 178L51 114L49 114L42 178L22 178Z", pc), trouser,
    blouson ? [piece(LONG.replaceAll("HEM", "85"), inner[1]), stripes(inner[1]), collar(inner[1]), tieOn, beltOn, pair("M37 8C32 11 26 13 21 16Q12 19 10 30L2 79L15 84L24 50L23 84L25 92L42 92L42 84L41 34Z", tc), pair("M37 6L30 12L30 28L42 25Z", tc),
      line("M23 84L42 84M58 84L77 84M27 42L38 42L38 47L27 47ZM62 42L73 42L73 47L62 47ZM4 73L16 77M96 73L84 77", edge(tc))]
    : jacket ? [piece("M36 8Q50 17 64 8L62 70L38 70Z", inner[1]), collar(inner[1]), tieOn,
      piece("M36 7C31 11 26 13 21 16Q14 19 12 30L4 80L15 83L25 46L24 98L48 98L50 66Z", tc), piece("M36 7C31 11 26 13 21 16Q14 19 12 30L4 80L15 83L25 46L24 98L52 98L50 66Z", tc, true),
      line("M36 7L31 27L37 29L50 66L63 29L69 27L64 7", edge(tc)), line("M29 76L40 76M60 76L71 76M62 42L70 41", edge(tc))]
      : [piece(((tee || polo) && !over ? SHORT : LONG).replaceAll("HEM", tucked ? "85" : "93"), tc),
        shirt ? [tk === "줄무늬 셔츠" ? stripes(tc) : null, line("M50 18L50 84", seam(tc)), line("M58 40L68 40L68 50L58 50Z", seam(tc)), tk === "웨스턴 셔츠" ? [line("M20 22L28 32L36 27L44 34", edge(tc)), line("M80 22L72 32L64 27L56 34", edge(tc)), line("M32 42L42 42L42 53L37 56L32 53Z", edge(tc))] : null,
          collar(tc), tieOn, vest ? vest[2] === "니트 베스트" ? [piece("M34 13L50 44L66 13L75 20L74 34L75 91L25 91L26 34L25 20Z", vest[1]), line("M25 85L75 85M37 13L50 39L63 13", edge(vest[1])), collar(tc)] : [piece("M34 13L50 48L66 13L75 20L74 34L75 86L60 91L50 84L40 91L25 86L26 34L25 20Z", vest[1]), line("M50 48L50 84", edge(vest[1])), line("M31 66L40 66", edge(vest[1])), line("M60 66L69 66", edge(vest[1])), collar(tc)] : null, vest ? null : beltOn] : tucked ? beltOn : null,
        polo ? [line("M50 18L50 40", seam(tc)), collar(tc)] : null, tee ? line("M35 10Q50 23 65 10", seam(tc)) : null,
        tk.endsWith("니트") ? [tk === "케이블 니트" ? line([38, 50, 62].map(x => "M" + x + " 28" + [0, 1, 2, 3, 4, 5].map(i => "L" + (x + (i % 2 ? -2.5 : 2.5)) + " " + (33 + i * 9)).join("")).join(""), edge(tc)) : null, line("M35 10Q50 24 65 10", seam(tc)), tucked ? null : line("M25 87L75 87", seam(tc)), inner ? collar(inner[1]) : null, inner ? pair("M4 80L15 83L14 88L3 85Z", inner[1]) : null, line("M6 74L17 77", seam(tc)), line("M94 74L83 77", seam(tc))] : null,
        tk === "헨리넥" ? [line("M35 10Q50 24 65 10", seam(tc)), line("M47 18L47 42L53 42L53 18", seam(tc))] : null,
        tk === "터틀넥" ? piece("M38 2L62 2L63 13Q50 18 37 13Z", tc) : null,
        tk === "카디건" ? [piece("M38 8Q50 17 62 8L50 46Z", tc === "white" ? "sky" : "white"), line("M50 46L50 93", edge(tc)), line("M25 87L75 87", seam(tc))] : null],
    umbrella ? [line("M91 96L91 88Q91 83 95 84", "#8B9097", { lineWidth: thin * 2 }), piece("M88 96L94 96L92 172L90 172Z", umbrella[1])] : null,
    over && coat ? [pair("M37 8C32 11 26 13 20 16Q11 19 9 30L1 80L15 85L24 50L20 138L42 138L42 44Z", over[1]), pair("M37 6L29 12L31 30L42 46L42 34Z", over[1]), line("M28 88L37 88M63 88L72 88M38 62L38 63M38 80L38 81M38 98L38 99M4 73L16 77M96 73L84 77", edge(over[1]))] : null,
    over && !coat ? [pair("M37 8C32 11 26 13 21 16Q12 19 10 30L2 79L15 84L24 50L23 92L41 92L41 40Z", over[1]), over[2] === "오버셔츠" ? pair("M37 6L30 12L31 27L41 24Z", over[1]) : null,
      line(over[2] === "오버셔츠" ? "M27 42L37 42L37 53L27 53ZM63 42L73 42L73 53L63 53ZM4 73L16 77M96 73L84 77" : "M23 86L41 86M59 86L77 86M38 10L38 92M62 10L62 92M4 73L16 77M96 73L84 77M27 68L34 68M66 68L73 68", edge(over[1]))] : null,
    muffler ? [piece("M42 20L53 21L52 64L41 64Z", muffler[1]), line("M43 59L51 59", seam(muffler[1])), piece("M35 5Q50 14 65 5L67 17Q50 28 33 17Z", muffler[1])] : null,
    silk ? [piece("M46 18L54 18L58 72L51 78L44 73Z", silk[1]), piece("M43 17L49 18L44 40L38 36Z", silk[1]), piece("M36 7Q50 17 64 7L64 14Q50 24 36 14Z", silk[1])] : null,
    scarf ? [piece("M47 18L53 18L59 33L50 28L41 33Z", scarf[1]), piece("M36 7Q50 17 64 7L64 14Q50 24 36 14Z", scarf[1])] : null,
    watch ? [piece("M7 80L13 80L13 98L7 98Z", watch[1]), piece("M5 85L15 85L15 93L5 93Z", "white")] : null);
};
// 그림 옆의 한 줄. two: 색과 종류를 두 줄로
const row = ([, c, kind, icon], h, d, two, font = 15) => HStack({ spacing: two ? 10 : 8, height: h, ...FILL }, dot(c, d, d >= 24 ? icon : null),
  (two ? VStack : HStack)({ align: two ? "leading" : "center", spacing: two && font === 13 ? 4 : 8, ...FILL }, t(!two && (COLORS[c][0] + kind).length > 10 ? COLORS[c][2] ?? COLORS[c][0] : COLORS[c][0], font, "semibold", { fixedSize: true }), t(kind, two ? 13 : font, "regular", { color: gray })));
const sides = q => HStack({ spacing: 8, maxWidth: "infinity" }, [["top", "상의"], ["bottom", "하의"]].map(([s, name]) => key(name, "side", { s }, { selected: q.side === s, maxWidth: "infinity" })));
const kinds = q => HStack({ spacing: 8, maxWidth: "infinity", margin: { horizontal: -4 } }, KINDS[q.side].map((name, k) => key(name, "kind", { k }, { selected: q.k === k, whole: true, padding: { horizontal: 12 }, maxWidth: "infinity" })));
const looks = (q, h) => HStack({ spacing: 8, maxWidth: "infinity" }, LOOKS.map((name, i) => Button({ action: "look", args: { i }, maxWidth: "infinity", label: q.look === i ? PICKED[name] : name },
  VStack({ spacing: 8, height: h, maxWidth: "infinity", cornerRadius: 16, border: { color: q.look === i ? ink : rim, width: q.look === i ? 2 : 1 } }, h > 90 ? figure(q, outfit(q, i), 33, i) : HStack({ spacing: -4 }, outfit(q, i).slice(0, 4).map(p => dot(p[1], 18))), t(name, 13, q.look === i ? "bold" : "regular")))));

// 작은 위젯의 한 줄에 들어가는 짧은 이름
const SHORT_KIND = { "코듀로이": "골덴", "오버셔츠": "셔켓", "스니커즈": "운동화" };

// 날씨 한 줄: 기온, 하늘, 오늘 챙길 것
const skyIcon = ({ wx, band }) => (!wx ? ["sun", "sun", "leaf", "snowflake"][band] : isSnow(wx.code) ? "snowflake" : isWet(wx.code) || wx.wet ? "cloud-rain" : wx.code >= 45 ? "cloud-fog" : wx.code === 3 ? "cloud" : wx.code ? "cloud-sun" : "sun");
const skyWords = ({ wx, band, wet }) => (wx ? (wet ? "비 소식" : ["더운 날", "가볍게", "겹쳐 입기", "코트 날씨"][band]) : ["여름 기준", "초여름 기준", "간절기 기준", "겨울 기준"][band]);

widget = {
  layout: 2,
  initialState: { side: "top", top: { k: 0, c: "sky" }, bottom: { k: 0, c: "navy" }, look: 0, open: 0, wx: null, mine: "", turn: 0, turnDay: "", bare: false },
  refreshMinutes: 60,
  async load(ctx) {
    const s = ctx.state;
    let here;
    try { here = await location.current({ maxAge: 1800 }); } catch (e) { s.wx = null; return; }   // 위치가 없으면 계절로 추천한다
    const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=" + here.latitude.toFixed(2) + "&longitude=" + here.longitude.toFixed(2) + "&hourly=temperature_2m,apparent_temperature,precipitation,weather_code&forecast_days=1&timezone=auto");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const h = (await res.json()).hourly, out = h.time.map((time, i) => i).filter(i => i >= 8 && i <= 21), of = key => out.map(i => h[key][i]).filter(v => typeof v === "number"), feel = of("apparent_temperature"), temp = of("temperature_2m"), codes = of("weather_code");
    if (!feel.length || !temp.length) throw new Error("no hours");
    const rain = of("precipitation").reduce((a, b) => a + b, 0) >= 1, count = c => codes.filter(x => x === c).length, code = rain ? Math.max(...codes) : codes.reduce((a, b) => (count(b) > count(a) ? b : a), codes[0] ?? 2);
    s.wx = { day: h.time[0].slice(0, 10), feel: (Math.min(...feel) + Math.max(...feel)) / 2, lo: Math.round(Math.min(...temp)), hi: Math.round(Math.max(...temp)), code, wet: rain };
  },
  timeline(ctx) { let at = Math.ceil((ctx.now + 1000) / 36e5) * 36e5; const day = dayOf(ctx.now, ctx.timeZone); while (dayOf(at, ctx.timeZone) === day) at += 36e5; return [{ at, state: {} }]; },
  render(ctx) {
    const q = now(ctx), f = ctx.family, items = outfit(q), root = { containerBackground: { linear: [ground, ground] }, tint: ink, color: ink, padding: 4, lineGap: 3, align: "leading", spacing: 0, maxWidth: "infinity", maxHeight: "infinity" };
    const nextLook = o => key(LOOKS[q.look], "look", { i: (q.look + 1) % LOOKS.length }, { icon: "arrows-clockwise", ...o });
    // 날씨 한 줄, 겉옷 켜고 끄기, 다음 추천
    const alike = JSON.stringify(outfit({ ...q, bare: !q.bare }).map(p => p.slice(0, 3))) === JSON.stringify(items.map(p => p.slice(0, 3)));
    const sky = (font, h) => HStack({ spacing: 6, height: h, ...FILL }, Icon(skyIcon(q), { font: 17, color: ink, label: "날씨" }), t((q.wx ? q.wx.lo + "°~" + q.wx.hi + "° " : "") + skyWords(q), font, "semibold", FILL));
    const next = Button({ action: "today", label: q.mine ? "오늘의 추천으로" : "다른 추천 보기" }, Icon("arrows-clockwise", { font: 17, color: ink, width: 32, height: 32, clip: "circle", border: { color: rim, width: 1 } }));
    const top = HStack({ spacing: 8, height: 32, maxWidth: "infinity", margin: { trailing: -4 } }, sky(15, 32), alike ? null : key("겉옷", "outer", {}, { selected: !q.bare, width: 56 }), key("추천", "today", {}, { icon: "arrows-clockwise", width: 76 }));
    // 작은 크기에서는 색 동그라미를 누르면 고르기 화면이 열린다
    const picking = HStack({ spacing: 8, height: 32, ...FILL }, colorKey(q, ZStack({ width: 32, height: 32 }, plainDot(q.c, 32), Icon("check", { font: 17, weight: "bold", color: on(q.c) }))), t(COLORS[q.c][2] ?? COLORS[q.c][0], 15, "semibold", FILL));
    if (f === "small" && q.open) { const cells = q.open === 2 ? [...FAMILIES[q.side][familyOf(q.side, q.c)].map(c => swatch(q, c, false, COL, 28)), back()] : FAMILY_NAMES.map((_, i) => familyKey(q, i, 28));
      return VStack(root, VStack({ margin: { horizontal: -4 }, ...FILL }, picking), Spacer({ minLength: 0 }), VStack({ spacing: 8, align: "leading", margin: { horizontal: -6 }, ...FILL }, [0, 4].map(from => HStack({ spacing: 0 }, cells.slice(from, from + 4))))); }
    if (f === "medium" && q.open) return HStack({ ...root, align: "center", spacing: 14 }, figure(q, items, 60), VStack({ spacing: 0, maxWidth: "infinity", maxHeight: "infinity" }, picking, Spacer({ minLength: 0 }), families(q, 28), Spacer({ minLength: 0 }), shades(q, true)));
    if (f === "small") return VStack(root,
      HStack({ spacing: 8, margin: { horizontal: -4 } }, colorKey(q, dot(q.c, 32)), key(SHORT_KIND[q.kind] ?? q.kind, "kind", { next: true }, { maxWidth: "infinity" }), Icon(skyIcon(q), { font: 17, color: ink, width: 24, height: 32, label: "날씨" })), Spacer({ minLength: 0 }),
      items.slice(0, 4).map(([, c, kind], i) => HStack({ spacing: 6, height: 20, ...FILL }, dot(c, 18), t(brief(c, SHORT_KIND[kind.split(" ").pop()] ?? kind), 13, i ? "regular" : "bold", { ...FILL, ...(i ? { color: gray } : { accentable: true }) }))));
    // 왼쪽에 전체 착장, 오른쪽에 색 동그라미와 이름
    if (f === "medium") return HStack({ ...root, align: "center", spacing: 14 }, figure(q, items, 60), VStack({ spacing: 0, maxWidth: "infinity", maxHeight: "infinity" },
      HStack({ spacing: 8, maxWidth: "infinity", margin: { trailing: -4 } }, colorKey(q, dot(q.c, 32)), key(q.kind, "kind", { next: true }, { maxWidth: "infinity" }), key(LOOKS[q.look], "look", { i: (q.look + 1) % LOOKS.length }, { maxWidth: "infinity" }), next), Spacer({ minLength: 0 }),
      HStack({ spacing: 0, maxWidth: "infinity" }, VStack({ spacing: 0, ...FILL }, items.slice(0, 4).map(p => row(p, 20, 18, false, 13))),
        VStack({ spacing: 4, align: "trailing", width: 64, frameAlign: "trailing" }, Icon(skyIcon(q), { font: 17, color: ink, label: "날씨" }), q.wx ? t(q.wx.lo + "°~" + q.wx.hi + "°", 13, "semibold", { fixedSize: true }) : null, t(skyWords(q), 13, "regular", { color: gray, fixedSize: true })))));
    if (f === "large") return VStack(root, top, Spacer({ minLength: 0 }), HStack({ spacing: 8, maxWidth: "infinity", margin: { horizontal: -4 } }, [["top", "상의"], ["bottom", "하의"]].map(([s, name]) => key(name, "side", { s }, { selected: q.side === s, width: 49 })),
      key(q.kind, "kind", { next: true, stay: true }, { icon: "caret-right", maxWidth: "infinity" }), nextLook({ width: 88 })), Spacer({ minLength: 0 }), palette(q), Spacer({ minLength: 0 }),
      HStack({ spacing: 14, height: 145, maxWidth: "infinity" }, figure(q, items, 72), VStack({ spacing: 0, ...FILL }, items.slice(0, 5).map(p => row(p, 29, 24)))));
    const picks = VStack({ spacing: 8, maxWidth: "infinity" }, sides(q), kinds(q), palette(q));
    const worn = (w, h, font) => HStack({ spacing: 16, height: h, maxWidth: "infinity" }, figure(q, items, w), VStack({ spacing: 0, ...FILL }, items.slice(0, h < 300 ? 5 : 6).map((p, _, all) => row(p, Math.floor(h / all.length), 36, true, font))));
    if (f === "extraLarge") return VStack(root, top, Spacer({ minLength: 0 }), picks, Spacer({ minLength: 0 }), worn(114, 228, 13), Spacer({ minLength: 0 }), looks(q, 64));
    return HStack({ ...root, align: "top", spacing: 32 }, VStack({ spacing: 0, maxWidth: "infinity", maxHeight: "infinity" }, top, Spacer({ minLength: 0 }), picks, Spacer({ minLength: 0 }), looks(q, 100)), worn(154, 316));
  },
  extraWide: ctx => widget.render(ctx),
  actions: {
    side(ctx, { s }) { const st = adopt(ctx); st.side = s; },
    picker(ctx, { to }) { ctx.state.open = to; },
    family(ctx, { i }) { const s = adopt(ctx), p = s[s.side], f = FAMILIES[s.side][i]; if (!f) return; if (!f.includes(p.c)) s[s.side] = { ...p, c: f[0] }; if (s.open) s.open = 2; },
    color(ctx, { c }) { const s = adopt(ctx); if (COLORS[c]) s[s.side] = { ...s[s.side], c }; s.open = 0; },
    outer(ctx) { ctx.state.bare = !ctx.state.bare; },
    async today(ctx) { const s = ctx.state, q = now(ctx); if (q.mine) s.mine = ""; else { s.turn = (s.turnDay === q.day ? s.turn : 0) + 1; s.turnDay = q.day; } if (!q.wx) await widget.load(ctx); },
    // stay: 같은 상의/하의 안에서만 넘긴다. 작은 크기에는 상의/하의 버튼이 없어 10가지를 이어서 넘긴다
    kind(ctx, { k, next, stay }) {
      const s = adopt(ctx), p = s[s.side];
      if (!next) { s[s.side] = { ...p, k }; return; }
      if (stay) { s[s.side] = { ...p, k: (p.k + 1) % KINDS[s.side].length }; return; }
      const [side, to] = ALL[(ALL.findIndex(([a, b]) => a === s.side && b === p.k) + 1) % ALL.length];
      s.side = side; s[side] = { ...s[side], k: to };
    },
    look(ctx, { i }) { adopt(ctx).look = i; },
  },
  leftOut: { small: ["side", "look", "today", "outer"], medium: ["side", "outer"], large: ["picker"], extraLarge: ["picker"] },
};
