// 사람·괴물 동작 뼈대 리그: 포즈 값 -> 관절 좌표 (64x64, 오른쪽을 봄, y는 아래로)
// 종류: human(맨손 사람), quad(네발 짐승), flyer(날개 달린 괴물), slime(슬라임)
(function (G) {
  const SIZE = 64, GROUND = 58;
  const R = d => d * Math.PI / 180;
  const dir = a => [Math.cos(R(a)), Math.sin(R(a))];
  const add = (p, v, s = 1) => [p[0] + v[0] * s, p[1] + v[1] * s];
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = {
    lin: t => t,
    in: t => t * t,
    out: t => 1 - (1 - t) * (1 - t),
    io: t => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t)),
  };

  // 2관절 IK. side=1이면 진행 방향의 시계 반대쪽(뒤쪽)으로 굽힘
  function ik(a, t, l1, l2, side) {
    let dx = t[0] - a[0], dy = t[1] - a[1], d = Math.hypot(dx, dy);
    if (d < 1e-6) { dx = 0; dy = 1; d = 1; }
    const dd = Math.min(Math.max(d, Math.abs(l1 - l2) + 0.01), l1 + l2 - 0.01);
    const ux = dx / d, uy = dy / d;
    const x = (l1 * l1 - l2 * l2 + dd * dd) / (2 * dd);
    const h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
    const bx = a[0] + ux * x, by = a[1] + uy * x;
    return { mid: [bx - side * uy * h, by + side * ux * h], end: [a[0] + ux * dd, a[1] + uy * dd], short: d - dd };
  }

  // 포즈 섞기: 숫자와 숫자 배열은 모두 선형 보간
  function mix(a, b, t) {
    const o = {};
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      const x = a[k] ?? b[k], y = b[k] ?? a[k];
      o[k] = Array.isArray(x) ? x.map((v, i) => Array.isArray(v) ? v.map((w, j) => lerp(w, y[i][j], t)) : lerp(v, y[i], t)) : typeof x === 'number' ? lerp(x, y, t) : x;
    }
    return o;
  }

  // ---------- 사람 (맨손) ----------
  // 골반(hip) -> 가슴(chest) -> 목(neck) 두 마디 등뼈. lean=골반에서 가슴 기울기(+ 앞), cl=가슴 위 추가 굽힘, hd=고개
  // pt=골반 비틀림(+ 주황 쪽 골반이 앞으로), tw=어깨 비틀림(+ 주황 쪽 어깨가 앞으로)
  // 팔: af/ab=[윗팔 각도(몸통 기준 0 아래, + 앞), 팔꿈치 굽힘(+ 앞)] 또는 hf/hb=목 기준 손 위치(IK)
  // 다리: ff/bf=발목 위치, faf/fab=발끝 각도(0 수평, + 발끝이 아래 = 뒤꿈치 듦, - 발끝 듦)
  const TILT = 0.55;
  const HL = { low: 6, up: 7, head: 5.5, sh: 2.5, upper: 7, fore: 6.5, thigh: 9.5, shin: 9, foot: 3.5 };
  const upv = a => [Math.sin(R(a)), -Math.cos(R(a))];
  const fwv = a => [Math.cos(R(a)), Math.sin(R(a))];
  const armv = a => [Math.sin(R(a)), Math.cos(R(a))];
  function human(p) {
    // S=몸 전체 크기 배율(거인 등), AS=팔 길이 배율(웨어울프 등). 기본 사람은 1
    const S = p.S ?? 1, AS = p.AS ?? 1;
    const Lh = S === 1 && AS === 1 ? HL : { low: HL.low * S, up: HL.up * S, head: HL.head * S, sh: HL.sh * S, upper: HL.upper * S * AS, fore: HL.fore * S * AS, thigh: HL.thigh * S, shin: HL.shin * S, foot: HL.foot * S };
    const hip = p.hip, lean = p.lean, cl = p.cl ?? 0, tw = p.tw ?? 0, pt = p.pt ?? 0, hd = p.hd ?? 0;
    const chest = add(hip, upv(lean), Lh.low);
    const neck = add(chest, upv(lean + cl), Lh.up);
    const ha = lean + cl + hd;
    const head = add(neck, upv(ha), Lh.head);
    const eye = add(add(head, fwv(ha), 2.2), upv(ha), 0.6);
    const shc = add(neck, upv(lean + cl), -Lh.sh), bf = fwv(lean + cl);
    const shF = add(shc, bf, tw), shB = add(add(shc, bf, -tw), [-0.8, -0.3]);
    const hf = fwv(lean), hipF = add(hip, hf, pt), hipB = add(add(hip, hf, -pt), [-0.6, -0.3]);
    const arm = (sh, fk, ik_, side) => {
      if (fk) {
        const L = lean + cl, elbow = add(sh, armv(fk[0] - L), Lh.upper);
        return { mid: elbow, end: add(elbow, armv(fk[0] + fk[1] - L), Lh.fore) };
      }
      return ik(sh, add(neck, ik_), Lh.upper, Lh.fore, side);
    };
    const as = p.as ?? 1;
    let armF = arm(shF, p.af, p.hf, as);
    // 무기: W=무기 정보, wa=무기 각도(0 앞, 90 아래, -90 위, 각도가 커지면 화면에서 시계 방향), wl=앞뒤로 눕혀 짧아 보이는 비율
    let armB, wpn = null;
    if (p.W && p.W.kind === 'bow') {
      // 활: 앞손(주황)이 활 가운데를 쥠. aim=조준 각도(0 앞, - 위). 활대는 조준과 수직, 가운데가 앞으로 휨
      // nock=1이면 시위가 뒷손(파랑)까지 당겨지고 화살이 걸림. arrow=[x, y]면 날아가는 화살을 따로 그림
      armB = arm(shB, p.ab, p.hb, p.asb ?? as);
      const g = armF.end, d = fwv(p.aim ?? 0), n = [-d[1], d[0]], H = p.W.len / 2;
      const top = add(add(g, n, -H), d, -1.5), bot = add(add(g, n, H), d, -1.5);
      const str = p.nock ? armB.end : add(g, d, -2.2 + (p.twang ?? 0));
      wpn = { weapon_grip: g, bow_top: top, bow_bottom: bot, string: str, weapon_tip: p.nock ? add(g, d, 3) : g };
      if (p.nock) wpn.arrow_nock = armB.end;
      if (p.arrow) wpn.arrow_fly = p.arrow;
    } else if (p.W && p.W.slide) {
      // 창: 뒷손(파랑)이 자루 끝 쪽을 쥐고 밀고, 자루는 앞손(주황) 안에서 미끄러짐. 앞손은 자루 위 가장 가까운 점을 쥠
      armB = arm(shB, p.ab, p.hb, p.asb ?? as);
      const d = fwv(p.wa ?? 0), base = armB.end, tg = add(neck, p.hf);
      const sd = Math.min(Math.max((tg[0] - base[0]) * d[0] + (tg[1] - base[1]) * d[1], 1.5), p.W.len - 6);
      armF = ik(shF, add(base, d, sd), Lh.upper, Lh.fore, as);
      wpn = { weapon_grip: base, weapon_tip: add(base, d, p.W.len), weapon_butt: add(base, d, -p.W.back) };
    } else if (p.W && p.yaw != null) {
      // 가로 휩쓸기: 무기 방향을 3D로 둠. yaw 0 앞, 90 화면 쪽(몸 앞), 180 뒤, -90 화면 안쪽(몸 뒤). pitch + 는 아래
      // 옆에서 보면 화면 쪽이나 안쪽을 향할 때 무기가 짧아 보임(실제 길이는 그대로)
      // TILT: 카메라가 살짝 위에서 내려다보는 것처럼, 화면 쪽으로 오는 무기는 조금 아래에 그려 가로 원이 납작한 타원으로 보이게 함
      const cy = Math.cos(R(p.yaw)), sy = Math.sin(R(p.yaw)), cp = Math.cos(R(p.pitch ?? 0)), sp = Math.sin(R(p.pitch ?? 0));
      const z = sy * cp, v = [cy * cp, sp + z * TILT], g = armF.end, L = p.W.len;
      const two = p.two ?? p.W.two;
      if (two) armB = ik(shB, add(g, v, -two), Lh.upper, Lh.fore, p.asb ?? as);
      wpn = { weapon_grip: g, weapon_tip: add(g, v, L), weapon_butt: add(g, v, -p.W.back), weapon_depth: z };
    } else if (p.W) {
      // 무기 각도: wr(손목 각도, 아래팔 방향 기준. 0이면 팔과 일직선, 음수면 위로 꺾임)를 주면 팔을 따라 돌고, 없으면 wa
      const fa = Math.atan2(armF.end[1] - armF.mid[1], armF.end[0] - armF.mid[0]) * 180 / Math.PI;
      const d = fwv(p.wr != null ? fa + p.wr : (p.wa ?? 0)), g = armF.end, L = p.W.len * (p.wl ?? 1);
      const two = p.two ?? p.W.two;   // 다른 손 위치: 양수면 손잡이 끝 쪽, 음수면 머리 쪽
      if (two) armB = ik(shB, add(g, d, -two * (p.wl ?? 1)), Lh.upper, Lh.fore, p.asb ?? as);
      wpn = { weapon_grip: g, weapon_tip: add(g, d, L), weapon_butt: add(g, d, -p.W.back * (p.wl ?? 1)) };
    }
    if (!armB) armB = arm(shB, p.ab, p.hb, p.asb ?? as);
    const legF = ik(hipF, p.ff, Lh.thigh, Lh.shin, -1), legB = ik(hipB, p.bf, Lh.thigh, Lh.shin, -1);
    const toeF = add(legF.end, fwv(p.faf ?? 23), Lh.foot), toeB = add(legB.end, fwv(p.fab ?? 23), Lh.foot);
    if (p.hide > 0.5) wpn = null;   // 던진 뒤처럼 손에서 무기가 떠난 장
    const fx = {};
    // 마법 구슬: 두 손 가운데(orb=[앞으로, 위로 밀기, 반지름]). 날아가는 구슬이나 던진 칼: shot=[x, y]
    if (p.orb && p.orb[2] > 0.3) { const m = [(armF.end[0] + armB.end[0]) / 2, (armF.end[1] + armB.end[1]) / 2]; fx.orb = [m[0] + p.orb[0], m[1] - p.orb[1]]; fx.orb_r = p.orb[2]; }
    if (p.shot) fx.shot = p.shot;
    const out = {
      ...fx, head, eye, neck, chest, shoulder: shF, shoulder_back: shB, hip, hip_front: hipF, hip_back: hipB,
      elbow_front: armF.mid, hand_front: armF.end, elbow_back: armB.mid, hand_back: armB.end,
      knee_front: legF.mid, foot_front: legF.end, toe_front: toeF, knee_back: legB.mid, foot_back: legB.end, toe_back: toeB,
      ...(wpn || {}),
    };
    // sx: 몸을 옆으로 눌러 돌아서는 장을 만듦(1 오른쪽을 봄, 0 정면처럼 납작, -1 왼쪽을 봄). 골반을 축으로 x만 줄이거나 뒤집음
    if (p.sx != null && p.sx !== 1) for (const k in out) if (Array.isArray(out[k])) out[k] = [hip[0] + (out[k][0] - hip[0]) * p.sx, out[k][1]];
    return out;
  }

  // ---------- 네발 짐승 ----------
  // hip=골반, chest=어깨. na=목 각도(0 앞, -90 위), ha=주둥이 방향, jaw=입 벌림, ta=꼬리 각도(180 뒤), arch=등 굽음
  const QL = { fu: 10, fl: 10.5, hu: 10.5, hl: 11, neck: 7, snout: 6, tail: 6 };
  function quad(p) {
    const { hip, chest } = p;
    const sp = [chest[0] - hip[0], chest[1] - hip[1]], sl = Math.hypot(sp[0], sp[1]);
    const up = [sp[1] / sl, -sp[0] / sl];
    const mid = add([(hip[0] + chest[0]) / 2, (hip[1] + chest[1]) / 2], up, p.arch ?? 1);
    const bd = p.belly ?? 7, belly_mid = add(mid, up, -bd), belly_front = add(chest, up, -bd * 0.7), belly_back = add(hip, up, -bd * 0.6);
    const head = add(chest, dir(p.na), p.nl ?? QL.neck);
    const snout = add(head, dir(p.ha), QL.snout);
    const jaw = add(head, dir(p.ha + (p.jaw ?? 6)), QL.snout - 0.5);
    const horn = add(head, dir(p.ha - 125), 5);
    const tail_mid = add(hip, dir(p.ta), QL.tail);
    const tail_tip = add(tail_mid, dir(p.ta + (p.tc ?? 15)), QL.tail);
    const fn = ik(chest, p.fn, QL.fu, QL.fl, 1), ff = ik(add(chest, [-1, -1]), p.ff, QL.fu, QL.fl, 1);
    const hn = ik(hip, p.hn, QL.hu, QL.hl, -1), hf = ik(add(hip, [-1, -1]), p.hf, QL.hu, QL.hl, -1);
    return {
      hip, spine_mid: mid, chest, belly_back, belly_mid, belly_front, head, snout, jaw, horn, tail_mid, tail_tip,
      front_near_elbow: fn.mid, front_near_foot: fn.end, front_far_elbow: ff.mid, front_far_foot: ff.end,
      hind_near_knee: hn.mid, hind_near_foot: hn.end, hind_far_knee: hf.mid, hind_far_foot: hf.end,
    };
  }

  // ---------- 날개 달린 괴물 ----------
  // body=어깨(날개 뿌리), ba=몸 기울기(0 수평, - 머리 위로), wn/wf=[어깨, 팔꿈치, 손목] 각도
  const FL = { body: 9, neck: 5, wu: 7, wf: 8, wh: 9, lu: 5.5, ll: 6, tail: 4.5 };
  function wing(root, a) {
    const elbow = add(root, dir(a[0]), FL.wu), wrist = add(elbow, dir(a[0] + a[1]), FL.wf), tip = add(wrist, dir(a[0] + a[1] + a[2]), FL.wh);
    return { elbow, wrist, tip };
  }
  function flyer(p) {
    const body = p.body, ba = p.ba;
    const hip = add(body, dir(ba + 180), FL.body);
    const head = add(body, dir(ba - 15 + (p.hd ?? 0)), FL.neck);
    const snout = add(head, dir(ba + 10 + (p.hd ?? 0)), 4);
    const jaw = add(head, dir(ba + 10 + (p.hd ?? 0) + (p.jaw ?? 8)), 3.5);
    const wn = wing(body, p.wn), wf = wing(add(body, [-1, -1]), p.wf ?? [p.wn[0] + 8, p.wn[1], p.wn[2]]);
    const ln = ik(hip, add(hip, p.ln), FL.lu, FL.ll, -1), lf = ik(add(hip, [-1, 0]), add(hip, p.lf ?? p.ln), FL.lu, FL.ll, -1);
    const tail_mid = add(hip, dir(ba + 180 + (p.tl ?? 10)), FL.tail);
    const tail_tip = add(tail_mid, dir(ba + 180 + (p.tl ?? 10) + (p.tc ?? 15)), FL.tail);
    return {
      body, hip, head, snout, jaw, tail_mid, tail_tip,
      wing_near_elbow: wn.elbow, wing_near_wrist: wn.wrist, wing_near_tip: wn.tip,
      wing_far_elbow: wf.elbow, wing_far_wrist: wf.wrist, wing_far_tip: wf.tip,
      knee_near: ln.mid, foot_near: ln.end, knee_far: lf.mid, foot_far: lf.end,
    };
  }

  // ---------- 슬라임 ----------
  // cx=가운데 x, by=바닥 y, h=키. 너비는 부피(넓이)가 같게 자동 계산. sk=윗부분이 앞으로 쏠린 정도
  const SL = { w0: 18, h0: 12, n: 12 };
  function slime(p) {
    const h = p.h, w = SL.w0 * SL.h0 / h, b = h * 0.32, y0 = p.by - b, rt = h - b, sk = p.sk ?? 0;
    const pt = th => {
      const s = Math.sin(th), c = Math.cos(th);
      return s >= 0 ? [p.cx + (w / 2) * c + sk * Math.pow(s, 1.3), y0 - rt * s] : [p.cx + (w / 2) * c * (1 - 0.15 * -s), y0 - b * s];
    };
    const o = {};
    for (let i = 0; i < SL.n; i++) o['outline_' + i] = pt(i / SL.n * Math.PI * 2);
    return {
      center: [p.cx + sk * 0.4, y0 - rt * 0.3], top: pt(Math.PI / 2), bottom: [p.cx, p.by], front: pt(0), back: pt(Math.PI),
      eye: [p.cx + w * 0.2 + sk * 0.7, y0 - rt * 0.5], ...o,
    };
  }

  const SOLVE = { human, quad, flyer, slime };

  // ---------- 동작 클립 ----------
  // segs: [도착 키, 프레임 수, 프레임당 ms, 이징, 단계, 묶음, 마지막 프레임 추가 정지 ms]
  const CLIPS = {};

  // ======== 사람 동작 (3차: 발 구르기, 골반·어깨 반대 비틀림, 팔 늦게 따라오기) ========
  const TAU = Math.PI * 2;
  const cyc = (N, ms, mk, phase, beat) => {  // N프레임 반복 사이클
    const keys = {}, segs = [];
    for (let i = 0; i < N; i++) {
      keys['k' + i] = mk(i / N, i);
      if (i) segs.push(['k' + i, 1, ms, 'lin', phase(i), beat(i)]);
    }
    return { keys, start: ['k0', ms, phase(0), beat(0)], segs };
  };
  const frac = x => ((x % 1) + 1) % 1;
  const GA = 56.6;  // 발바닥이 땅에 붙었을 때 발목 높이
  // 걷기·달리기 다리 한쪽: ph=0에서 뒤꿈치(달리기는 발 앞쪽) 닿음
  function legCycle(ph, o) {
    const u = frac(ph), { base, S, duty } = o;
    if (u < duty) {
      const s = u / duty, g = base + S - 2 * S * s;
      if (s < o.strike) return { a: [g, GA], fa: lerp(o.faStrike, 23, s / o.strike) };
      if (s < o.heel) return { a: [g, GA], fa: 23 };
      const fa = lerp(23, o.faOff, (s - o.heel) / (1 - o.heel)), toe = g + HL.foot * Math.cos(R(23));
      return { a: [toe - HL.foot * Math.cos(R(fa)), GROUND - HL.foot * Math.sin(R(fa))], fa };
    }
    const v = (u - duty) / (1 - duty);
    const toe0 = base - S + HL.foot * Math.cos(R(23));
    const P = [[toe0 - HL.foot * Math.cos(R(o.faOff)), GROUND - HL.foot * Math.sin(R(o.faOff)), o.faOff], ...o.path(base, S), [base + S, GA, o.faStrike]];
    const n = P.length - 1, x = Math.min(n - 1e-9, v * n), i = Math.floor(x), f = x - i;
    const c = j => P[Math.max(0, Math.min(n, j))];
    const cr = k => { const p0 = c(i - 1)[k], p1 = c(i)[k], p2 = c(i + 1)[k], p3 = c(i + 2)[k];
      return 0.5 * (2 * p1 + (-p0 + p2) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (-p0 + 3 * p1 - 3 * p2 + p3) * f * f * f); };
    return { a: [cr(0), Math.min(GA, cr(1))], fa: cr(2) };
  }

  // 1) 걷기: 한 걸음 4프레임 (접지 가장 낮음, 지나가기 가장 높음), 발은 뒤꿈치 -> 발바닥 -> 발끝으로 구름
  {
    const o = { base: 30, S: 6.5, duty: 0.6, strike: 0.15, heel: 0.55, faStrike: -10, faOff: 52,
      path: (b, S) => [[b - 3, 55, 32], [b + 3, 55.2, 6]] };
    const PH = ['접지', '받아내기', '지나가기', '밀어내기'];
    CLIPS.walk = {
      type: 'human', name: '사람 걷기 (제자리 한 사이클)', trail: 'foot_front', loop: true,
      ...cyc(8, 120, t => {
        const c = Math.cos(4 * Math.PI * (t - 0.04)), bob = Math.sign(c) * Math.abs(c) ** 0.7;
        const n = legCycle(t, o), f = legCycle(t - 0.5, o);
        const ua = -26 * Math.cos(TAU * (t - 0.09));
        const eb = a => 8 + Math.max(0, a) * 0.9;
        return { hip: [30, 40.1 + 0.8 * bob], lean: 3, cl: 1.5 - 0.5 * bob, hd: -3 + 1.2 * Math.cos(4 * Math.PI * (t - 0.14)),
          pt: 0.8 * Math.cos(TAU * t), tw: -1 * Math.cos(TAU * (t - 0.06)),
          af: [ua, eb(ua)], ab: [-ua, eb(-ua)], ff: n.a, faf: n.fa, bf: f.a, fab: f.fa };
      }, i => PH[i % 4], i => i < 4 ? '주황 발 디딤' : '파랑 발 디딤'),
    };
  }

  // 2) 달리기: 디딤 36%, 나머지는 공중과 다리 휘두르기. 뒷발은 엉덩이 쪽으로 차올리고 무릎은 높이 앞으로
  {
    const o = { base: 30, S: 4.5, duty: 0.36, strike: 0.12, heel: 0.45, faStrike: 12, faOff: 72,
      path: (b) => [[b - 9, 46, 105], [b - 1, 45.5, 70], [b + 6.5, 49.5, 20]] };
    const PH = ['접지', '받아내기', '밀어내기', '공중'];
    CLIPS.run = {
      type: 'human', name: '사람 달리기 (제자리 한 사이클)', trail: 'foot_front', loop: true,
      ...cyc(8, 70, t => {
        const n = legCycle(t, o), f = legCycle(t - 0.5, o);
        const ua = -40 * Math.cos(TAU * (t - 0.07));
        const eb = a => 88 + (a > 0 ? a * 0.45 : a * 0.35);
        return { hip: [30, 39.3 + 1.1 * Math.cos(4 * Math.PI * (t - 0.17))], lean: 12, cl: 3, hd: -8 + 1.5 * Math.cos(4 * Math.PI * (t - 0.25)),
          pt: 1 * Math.cos(TAU * t), tw: -1.4 * Math.cos(TAU * (t - 0.05)),
          af: [ua, eb(ua)], ab: [-ua, eb(-ua)], ff: n.a, faf: n.fa, bf: f.a, fab: f.fa };
      }, i => PH[i % 4], i => i < 4 ? '주황 발 디딤' : '파랑 발 디딤'),
    };
  }

  // 3) 대기: 숨쉬기, 몸무게는 뒷발, 앞다리는 힘을 빼고 무릎을 살짝 굽힘
  CLIPS.idle = {
    type: 'human', name: '사람 대기 (숨쉬기 반복)', trail: 'head', loop: true,
    ...cyc(8, 220, t => {
      const b = Math.sin(TAU * t), lag = Math.sin(TAU * (t - 0.13)), w = Math.sin(TAU * (t + 0.15));
      return { hip: [28.6 + 0.3 * w, 40.3 - 0.3 * b], lean: 2.5 - 0.6 * b, cl: 1.5 + 0.9 * b, hd: -3.5 + 1.4 * lag, pt: 0.4, tw: -0.25,
        af: [5 + 2 * lag, 14 + 3 * lag], ab: [-2 + 1.5 * lag, 17 + 3 * lag],
        ff: [35, GA], faf: 23, bf: [24.5, GA], fab: 23 };
    }, i => i < 4 ? '들이쉬기' : '내쉬기', () => '숨쉬기'),
  };

  // 4) 제자리 점프: 팔을 뒤로 젖혀 웅크렸다 앞위로 휘두르며 발끝으로 차고, 발끝부터 착지
  {
    const F = { ff: [35.5, GA], faf: 23, bf: [25, GA], fab: 23 };
    CLIPS.jump = {
      type: 'human', name: '사람 제자리 점프', trail: 'hip',
      keys: {
        idle:  { hip: [30, 39.8], lean: 3, cl: 1.5, hd: -3, af: [4, 14], ab: [0, 16], ...F },
        dip:   { hip: [29.5, 44], lean: 18, cl: 4, hd: -16, af: [-35, 22], ab: [-40, 20], ...F },
        crouch:{ hip: [29, 46.3], lean: 30, cl: 6, hd: -26, af: [-72, 18], ab: [-78, 16], ...F },
        take:  { hip: [30.5, 38.6], lean: 8, cl: 0, hd: -8, af: [150, 10], ab: [138, 14], ff: [34.5, 55], faf: 70, bf: [27, 55], fab: 72 },
        rise:  { hip: [31, 30], lean: 4, cl: 0, hd: -4, af: [168, 6], ab: [152, 10], ff: [35, 45.5], faf: 58, bf: [27.5, 48], fab: 62 },
        apex:  { hip: [31, 26.5], lean: 6, cl: 2, hd: -2, af: [95, 20], ab: [62, 26], ff: [36.5, 37.5], faf: 30, bf: [27, 41], fab: 48 },
        fall:  { hip: [31, 32.5], lean: 5, cl: 2, hd: 6, af: [62, 26], ab: [42, 26], ff: [35.5, 48.5], faf: 32, bf: [28, 47.5], fab: 42 },
        land:  { hip: [31, 39.4], lean: 8, cl: 2, hd: 6, af: [48, 32], ab: [32, 32], ff: [35.5, GA], faf: 23, bf: [27.5, 54.5], fab: 48 },
        comp:  { hip: [30.5, 45], lean: 26, cl: 5, hd: -10, af: [40, 45], ab: [28, 45], ff: [35.5, GA], faf: 23, bf: [26.5, GA], fab: 23 },
        rebo:  { hip: [30.4, 39.4], lean: 7, cl: 2, hd: -4, af: [18, 24], ab: [10, 24], ff: [35.5, GA], faf: 23, bf: [26, GA], fab: 23 },
        sett:  { hip: [30.2, 40.6], lean: 9, cl: 2, hd: -3, af: [8, 17], ab: [3, 19], ff: [35.5, GA], faf: 23, bf: [25.5, GA], fab: 23 },
        idle2: { hip: [30, 39.8], lean: 3, cl: 1.5, hd: -3, af: [4, 14], ab: [0, 16], ...F },
      },
      start: ['idle', 150, '대기', '대기'],
      segs: [
        ['dip', 1, 90, 'out', '웅크림', '점프'], ['crouch', 1, 90, 'out', '웅크림', '점프', 80],
        ['take', 1, 50, 'in', '도약', '점프'], ['rise', 1, 70, 'out', '공중', '점프'], ['apex', 1, 110, 'out', '공중', '점프'], ['fall', 1, 70, 'in', '공중', '점프'],
        ['land', 1, 50, 'lin', '착지', '착지'], ['comp', 1, 70, 'out', '착지', '착지'], ['rebo', 1, 90, 'io', '자리 잡기', '착지'], ['sett', 1, 100, 'io', '자리 잡기', '착지'],
        ['idle2', 1, 160, 'io', '대기', '대기'],
      ],
    };
  }

  // 5) 앞구르기 회피: 등을 둥글게 말고(가슴 위 굽힘) 턱을 당긴 공 모양으로 어깨 뒤 -> 등 -> 엉덩이 순서로 구름
  {
    const toW = (hip, lean, l) => { const f = fwv(lean), u = upv(lean); return [hip[0] + l[0] * f[0] - l[1] * u[0], hip[1] + l[0] * f[1] - l[1] * u[1]]; };
    const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
    const ball = (cx, phi, extra = {}) => {
      const c = [cx, 51.5], hip = add(c, dir(phi + 180), 5.8), nk = add(c, dir(phi), 5.8);
      const chord = Math.atan2(nk[0] - hip[0], -(nk[1] - hip[1])) * 180 / Math.PI, lean = chord - 18, cl = 40;
      const neck = add(add(hip, upv(lean), HL.low), upv(lean + cl), HL.up);
      return { hip, lean, cl, hd: 55, tw: 0, pt: 0, ff: toW(hip, lean, [6, 3]), bf: toW(hip, lean, [5, 4]), faf: lean + 100, fab: lean + 100,
        hf: sub(toW(hip, lean, [7.5, 1.5]), neck), hb: sub(toW(hip, lean, [6.5, 0.5]), neck), ...extra };
    };
    const ST = { lean: 3, cl: 1.5, hd: -3, tw: 0, pt: 0 };
    CLIPS.roll = {
      type: 'human', name: '사람 앞구르기 회피', trail: 'head',
      keys: {
        idle:  { hip: [10, 39.8], ...ST, af: [4, 14], ab: [0, 16], ff: [15.5, GA], bf: [5, GA] },
        dip:   { hip: [12, 44.5], lean: 34, cl: 10, hd: 0, tw: 0, pt: 0, hf: [7, 8], hb: [6, 9], ff: [17, GA], bf: [6.5, GA] },
        dive:  { hip: [17, 44], lean: 62, cl: 20, hd: 20, tw: 0, pt: 0, hf: [5, 12], hb: [4, 12.5], ff: [19, 55.5], faf: 60, bf: [9, 54], fab: 70 },
        r1: ball(25, 100), r2: ball(31, 165), r3: ball(37, 230),
        r4: ball(42, 295, { ff: [46, GA], faf: 23, bf: [44, 56], fab: 35 }),
        up1:   { hip: [44, 45.5], lean: 34, cl: 10, hd: -6, tw: 0, pt: 0, hf: [7, 7], hb: [6, 8], ff: [48.5, GA], bf: [41.5, GA] },
        up2:   { hip: [44, 41], lean: 10, cl: 3, hd: -4, tw: 0, pt: 0, af: [10, 20], ab: [4, 22], ff: [49, GA], bf: [39.5, GA] },
        idle2: { hip: [44, 39.8], ...ST, af: [4, 14], ab: [0, 16], ff: [49.5, GA], bf: [39, GA] },
      },
      start: ['idle', 120, '대기', '대기'],
      segs: [
        ['dip', 1, 70, 'out', '숙이기', '구르기'], ['dive', 1, 60, 'in', '뛰어들기', '구르기'],
        ['r1', 1, 75, 'lin', '구르기', '구르기'], ['r2', 1, 75, 'lin', '구르기', '구르기'], ['r3', 1, 75, 'lin', '구르기', '구르기'], ['r4', 1, 75, 'out', '구르기', '구르기'],
        ['up1', 1, 110, 'out', '일어나기', '구르기'], ['up2', 1, 160, 'io', '일어나기', '구르기'], ['idle2', 1, 150, 'io', '대기', '대기'],
      ],
    };
  }

  // 6) 주먹 2연타: 잽은 앞손만 빠르게(몸은 반대로 살짝), 스트레이트는 뒷발로 밀고 골반 -> 어깨 -> 주먹 순서로
  {
    const G = { hip: [31, 40.3], lean: 6, cl: 3, hd: -6, tw: 0.4, pt: 0.3, hf: [5.5, 0.5], hb: [3.5, 1.5], ff: [37.5, GA], faf: 23, bf: [24.5, GA], fab: 23 };
    CLIPS.punch = {
      type: 'human', name: '사람 주먹 2연타 (잽, 스트레이트)', trail: 'hand_back',
      keys: {
        guard: G,
        jab:   { ...G, hip: [31.6, 40.3], lean: 8, cl: 3, hd: -6, tw: 1.4, pt: 0.2, hf: [15, 2.5], hb: [3, 2] },
        jback: { ...G, hip: [31.2, 40.3], lean: 7, tw: 0.6, hf: [6, 1], hb: [3.5, 1.5] },
        load:  { ...G, hip: [30, 40.8], lean: 3, cl: 2, hd: -5, tw: 1.4, pt: 0.9, hf: [6, 0.5], hb: [2, 2], bf: [24.5, GA] },
        cmid:  { ...G, hip: [32.5, 41.3], lean: 9, cl: 3, hd: -4, tw: 0.2, pt: -0.8, hf: [5, 1], hb: [5.5, 3], bf: [25.5, 55.8], fab: 45 },
        chit:  { ...G, hip: [33.6, 41.8], lean: 14, cl: 4, hd: -6, tw: -1.6, pt: -1.1, hf: [4, 1], hb: [15, 3.5], bf: [26.2, 55.2], fab: 58 },
        follow:{ ...G, hip: [34, 42], lean: 17, cl: 5, hd: -6, tw: -1.8, pt: -1.2, hf: [4, 1.5], hb: [14, 4.5], bf: [26.6, 55.2], fab: 58 },
        rec:   { ...G, hip: [32, 40.8], lean: 9, cl: 3, hd: -6, tw: 0, pt: 0, hf: [5.5, 1], hb: [4, 2], bf: [25, GA], fab: 23 },
        guard2: G,
      },
      start: ['guard', 160, '대기', '대기'],
      segs: [
        ['jab', 1, 40, 'in', '공격', '잽', 40], ['jback', 1, 70, 'out', '회수', '잽'],
        ['load', 1, 100, 'out', '준비', '스트레이트', 60], ['cmid', 1, 35, 'in', '공격', '스트레이트'], ['chit', 1, 45, 'lin', '임팩트', '스트레이트', 70],
        ['follow', 1, 70, 'out', '마무리', '스트레이트'], ['rec', 1, 130, 'io', '복귀', '복귀'], ['guard2', 1, 140, 'io', '복귀', '복귀'],
      ],
    };
  }

  // 7) 두 번 맞고 뒤로 쓰러지기: 맞은 쪽(가슴과 머리)이 먼저 꺾이고 골반과 다리는 한 박자 늦게, 넘어질 때 점점 빨라짐
  CLIPS.hit = {
    type: 'human', name: '사람 두 번 맞고 뒤로 쓰러지기', trail: 'head',
    keys: {
      idle:  { hip: [35, 40.3], lean: 6, cl: 3, hd: -6, tw: 0.4, pt: 0.3, hf: [5.5, 0.5], hb: [3.5, 1.5], ff: [41, GA], bf: [28.5, GA] },
      hit1:  { hip: [34.2, 40.6], lean: -8, cl: -16, hd: -18, tw: -1, pt: 0.4, hf: [8, 1], hb: [5, 3], ff: [41, GA], bf: [28.5, GA] },
      rec1:  { hip: [31, 41], lean: -9, cl: -8, hd: -8, tw: -0.6, pt: 0, hf: [7, 5], hb: [3, 7], ff: [40.5, GA], faf: 10, bf: [25, 54.5], fab: 50 },
      rec2:  { hip: [29.5, 41.6], lean: -3, cl: -2, hd: -2, tw: -0.2, pt: 0, hf: [5, 8], hb: [2, 9], ff: [40, GA], bf: [23, GA] },
      sway1: { hip: [30.5, 43.6], lean: 10, cl: 8, hd: 14, tw: 0.4, pt: 0, hf: [3, 11.5], hb: [0.5, 11.5], ff: [40, GA], bf: [23, GA] },
      sway2: { hip: [31.2, 44.2], lean: 13, cl: 10, hd: 20, tw: 0.6, pt: 0, hf: [3.5, 12], hb: [1, 12], ff: [40, GA], bf: [23.5, GA] },
      hit2:  { hip: [30.4, 42.5], lean: -12, cl: -18, hd: -22, tw: -1.2, pt: 0.4, hf: [8, -1], hb: [5, 1], ff: [40, GA], bf: [23.5, GA] },
      fall1: { hip: [27, 46.5], lean: -34, cl: -14, hd: -8, tw: -1, pt: 0, hf: [9, 1], hb: [6, 0], ff: [37.5, 54], faf: 0, bf: [23, GA] },
      fall2: { hip: [25.5, 51.5], lean: -62, cl: -6, hd: 6, tw: -0.5, pt: 0, as: 0, hf: [9, -2], hb: [6, -3], ff: [36.5, 50], faf: -20, bf: [24.5, 55.5], fab: 10 },
      land:  { hip: [27, 54.5], lean: -86, cl: 0, hd: 14, tw: 0, pt: 0, as: -1, hf: [15, 1.5], hb: [14, 1], ff: [42, 53], faf: -40, bf: [38, 55.5], fab: -20 },
      boun:  { hip: [27, 53.5], lean: -82, cl: 0, hd: 0, tw: 0, pt: 0, as: -1, hf: [15.5, 0.5], hb: [14.5, 0], ff: [43, 52.5], faf: -50, bf: [39, 54.5], fab: -30 },
      rest:  { hip: [27, 55], lean: -88, cl: 0, hd: -4, tw: 0, pt: 0, as: -1, hf: [15.5, 2.5], hb: [14.5, 2], ff: [45.5, 56], faf: -70, bf: [43, 56.5], fab: -60 },
    },
    start: ['idle', 160, '대기', '대기'],
    segs: [
      ['hit1', 1, 60, 'lin', '피격', '1타 맞음', 80],
      ['rec1', 1, 70, 'out', '밀려남', '1타 맞음'],
      ['rec2', 1, 100, 'out', '밀려남', '1타 맞음'],
      ['sway1', 1, 150, 'io', '비틀거림', '1타 맞음'],
      ['sway2', 1, 170, 'io', '비틀거림', '1타 맞음'],
      ['hit2', 1, 60, 'lin', '피격', '2타 맞음', 90],
      ['fall1', 1, 110, 'in', '쓰러짐', '쓰러짐'],
      ['fall2', 1, 70, 'in', '쓰러짐', '쓰러짐'],
      ['land', 1, 60, 'lin', '바닥 충돌', '쓰러짐'],
      ['boun', 1, 80, 'out', '튕김', '쓰러짐'],
      ['rest', 1, 120, 'in', '멈춤', '쓰러짐', 400],
    ],
  };


  // 3) 무거운 네발 짐승 걷기: 발 순서 뒤(가까운) -> 앞(가까운) -> 뒤(먼) -> 앞(먼), 골반과 어깨가 엇갈려 출렁, 머리는 한 박자 늦게
  {
    const N = 8, s = 4.5, duty = 0.75, lift = 3.2;
    const foot = (base, ph) => {
      const u = ((ph % 1) + 1) % 1;
      if (u < duty) return [base + s - 2 * s * (u / duty), GROUND];
      const v = (u - duty) / (1 - duty), e = ease.io(v);
      return [base - s + 2 * s * e, GROUND - lift * Math.sin(Math.PI * v)];
    };
    const keys = {}, segs = [];
    const EV = ['뒷발(주황) 디딤', '무게 이동', '앞발(주황) 디딤', '무게 이동', '뒷발(파랑) 디딤', '무게 이동', '앞발(파랑) 디딤', '무게 이동'];
    for (let i = 0; i < N; i++) {
      const t = i / N;
      const hy = 38 + 0.8 * Math.cos(4 * Math.PI * (t - 0.06));
      const cy = 39 + 0.9 * Math.cos(4 * Math.PI * (t - 0.31));
      const nb = Math.cos(4 * Math.PI * (t - 0.31 - 0.125));
      keys['k' + i] = {
        hip: [16, hy], chest: [41, cy], arch: 1.4, belly: 7, na: -24 + 7 * nb, ha: 14 + 5 * nb, jaw: 6,
        ta: 160 + 9 * Math.sin(2 * Math.PI * t), tc: 15 + 8 * Math.sin(2 * Math.PI * (t - 0.12)),
        hn: foot(18, t), fn: foot(42, t - 0.25), hf: foot(17, t - 0.5), ff: foot(41, t - 0.75),
      };
      if (i) segs.push(['k' + i, 1, 140, 'lin', EV[i], '걷기']);
    }
    CLIPS.beastwalk = { type: 'quad', name: '무거운 네발 짐승 걷기 (제자리 한 사이클)', trail: 'head', loop: true, keys, start: ['k0', 140, EV[0], '걷기'], segs };
  }

  // 4) 무거운 네발 짐승 일어서서 앞발로 내려찍기 (Dark Souls 3 적 공격 5단계 + 거대 생물의 느린 가속과 착지 떨림)
  CLIPS.beastslam = {
    type: 'quad', name: '거대 짐승 일어서서 앞발 내려찍기', trail: 'front_near_foot',
    keys: {
      idle:  { hip: [16, 38], chest: [41, 39], arch: 1.4, na: -24, ha: 14, jaw: 6, ta: 160, tc: 15, fn: [43, 58], ff: [40, 58], hn: [18, 58], hf: [15, 58] },
      crouch:{ hip: [15, 38], chest: [40, 42.5], arch: 3.2, belly: 6.5, na: 14, ha: 30, jaw: 5, ta: 168, tc: 10, fn: [43, 58], ff: [40, 58], hn: [18, 58], hf: [15, 58] },
      rear1: { hip: [14, 41], chest: [34, 30], arch: 0.6, na: -44, ha: -8, jaw: 16, ta: 178, tc: 5, fn: [43, 37], ff: [41, 39], hn: [18, 58], hf: [15, 58] },
      rtop:  { hip: [13, 42], chest: [28, 22], arch: -1, belly: 7.5, na: -62, nl: 7.5, ha: -36, jaw: 36, ta: 192, tc: -10, fn: [38, 19], ff: [36, 21], hn: [18, 58], hf: [15, 58] },
      smid:  { hip: [15, 40], chest: [38, 31], arch: 0.5, na: -14, ha: 18, jaw: 22, ta: 182, tc: 0, fn: [50, 36], ff: [48, 38], hn: [18, 58], hf: [15, 58] },
      shit:  { hip: [16, 39], chest: [42, 44], arch: 2.2, na: 18, ha: 34, jaw: 10, ta: 196, tc: -5, fn: [54, 58], ff: [52, 58], hn: [18, 58], hf: [15, 58] },
      sh1:   { hip: [16, 40], chest: [42, 45.6], arch: 3.2, belly: 6.3, na: 27, ha: 40, jaw: 7, ta: 178, tc: 20, fn: [54, 58], ff: [52, 58], hn: [18, 58], hf: [15, 58] },
      sh2:   { hip: [16, 39.6], chest: [42, 44.3], arch: 2.2, na: 21, ha: 32, jaw: 9, ta: 156, tc: 28, fn: [54, 58], ff: [52, 58], hn: [18, 58], hf: [15, 58] },
      endp:  { hip: [16, 39.8], chest: [42, 45], arch: 2.6, na: 23, ha: 34, jaw: 8, ta: 162, tc: 20, fn: [54, 58], ff: [52, 58], hn: [18, 58], hf: [15, 58] },
      rec1:  { hip: [16, 38.8], chest: [41.5, 42], arch: 1.8, na: 0, ha: 24, jaw: 6, ta: 162, tc: 15, fn: [48, 55.5], ff: [52, 58], hn: [18, 58], hf: [15, 58] },
      rec2:  { hip: [16, 38.2], chest: [41, 40], arch: 1.5, na: -18, ha: 16, jaw: 6, ta: 160, tc: 15, fn: [43, 58], ff: [46, 55.5], hn: [18, 58], hf: [15, 58] },
      idle2: { hip: [16, 38], chest: [41, 39], arch: 1.4, na: -24, ha: 14, jaw: 6, ta: 160, tc: 15, fn: [43, 58], ff: [40, 58], hn: [18, 58], hf: [15, 58] },
    },
    start: ['idle', 160, '대기', '대기'],
    segs: [
      ['crouch', 2, 110, 'io', '시작 자세', '준비', 120],
      ['rear1', 1, 180, 'out', '공격 신호', '준비'],
      ['rtop', 1, 150, 'out', '공격 신호', '준비', 220],
      ['smid', 1, 40, 'in', '공격', '내려찍기'],
      ['shit', 1, 50, 'lin', '임팩트', '내려찍기'],
      ['sh1', 1, 80, 'out', '끝 자세', '내려찍기'],
      ['sh2', 1, 80, 'io', '끝 자세', '내려찍기'],
      ['endp', 1, 90, 'io', '끝 자세', '내려찍기', 110],
      ['rec1', 1, 250, 'io', '복귀', '복귀'],
      ['rec2', 1, 230, 'io', '복귀', '복귀'],
      ['idle2', 1, 200, 'io', '복귀', '복귀'],
    ],
  };

  // 5) 날개 달린 괴물: 날갯짓 한 번 -> 뒤로 솟구쳐 멈춤 -> 급강하 발톱 공격 -> 날개 펴서 제동 -> 날갯짓하며 복귀
  {
    const top = [-108, 18, 22], dmid = [-15, -6, -22], dbot = [52, -16, -26], up1 = [-15, -115, 62], up2 = [-78, -62, 40];
    const base = { body: [32, 26], ba: -28, hd: 4, jaw: 8, ln: [2, 9], tl: 12, tc: 15 };
    CLIPS.flyer = {
      type: 'flyer', name: '날개 괴물 날갯짓 후 급강하 발톱 공격', trail: 'wing_near_tip',
      keys: {
        top:   { ...base, wn: top, body: [32, 26.5], tl: 4, tc: 6 },
        dmid:  { ...base, wn: dmid, body: [32, 24.8], hd: 2, tl: 10, tc: 12 },
        dbot:  { ...base, wn: dbot, body: [32, 23.5], hd: 0, tl: 16, tc: 22 },
        up1:   { ...base, wn: up1, body: [32, 24.5], hd: 5, tl: 6, tc: 18 },
        up2:   { ...base, wn: up2, body: [32, 26], hd: 6, tl: 0, tc: 8 },
        wind:  { ...base, wn: [-118, 20, 24], body: [27, 25], ba: -48, hd: -16, jaw: 30, ln: [5, 6], tl: 26, tc: 25 },
        dive1: { ...base, wn: [-162, 8, 8], body: [36, 30], ba: 30, hd: 6, jaw: 20, ln: [7, 5], tl: -6, tc: -6 },
        dive2: { ...base, wn: [-170, 6, 6], body: [41, 37], ba: 24, hd: 8, jaw: 24, ln: [10, 6], tl: -10, tc: -10 },
        strike:{ ...base, wn: [-72, -12, -24], body: [43, 39], ba: -6, hd: 10, jaw: 34, ln: [10, 11], tl: 18, tc: 28 },
        endp:  { ...base, wn: [-64, -14, -26], body: [43, 40], ba: -10, hd: 12, jaw: 12, ln: [9, 11], tl: 14, tc: 22 },
        rb1:   { ...base, wn: dbot, body: [38, 34], ba: -20, hd: 2, jaw: 8, ln: [4, 9], tl: 20, tc: 26 },
        rb2:   { ...base, wn: up1, body: [35, 31], ba: -24, hd: 5, ln: [3, 9], tl: 10, tc: 18 },
        rb3:   { ...base, wn: up2, body: [33, 28], ba: -26, hd: 6, tl: 2, tc: 10 },
        top2:  { ...base, wn: top, body: [32, 26.5], tl: 4, tc: 6 },
      },
      start: ['top', 70, '내리치기', '날갯짓'],
      segs: [
        ['dmid', 1, 70, 'lin', '내리치기', '날갯짓'],
        ['dbot', 1, 80, 'out', '내리치기', '날갯짓'],
        ['up1', 1, 50, 'io', '접어 올리기', '날갯짓'],
        ['up2', 1, 50, 'io', '접어 올리기', '날갯짓'],
        ['top', 1, 60, 'out', '접어 올리기', '날갯짓'],
        ['wind', 2, 110, 'out', '공격 신호', '급강하', 200],
        ['dive1', 1, 45, 'in', '급강하', '급강하'],
        ['dive2', 1, 40, 'lin', '급강하', '급강하'],
        ['strike', 1, 60, 'out', '임팩트', '급강하', 40],
        ['endp', 1, 190, 'io', '끝 자세', '급강하'],
        ['rb1', 1, 110, 'out', '내리치기', '복귀'],
        ['rb2', 1, 70, 'io', '접어 올리기', '복귀'],
        ['rb3', 1, 70, 'io', '접어 올리기', '복귀'],
        ['top2', 1, 90, 'out', '접어 올리기', '복귀'],
      ],
    };
  }

  // 6) 슬라임 점프 덮치기: 납작하게 눌렀다가(부피 유지) 길게 늘어나며 튀고, 착지 때 더 넓게 퍼진 뒤 출렁이며 가라앉음
  CLIPS.slime = {
    type: 'slime', name: '슬라임 점프 덮치기', trail: 'top',
    keys: {
      idle:  { cx: 20, by: 58, h: 12, sk: 0 },
      breath:{ cx: 20, by: 58, h: 11, sk: -0.6 },
      squash:{ cx: 19, by: 58, h: 7, sk: -2.5 },
      launch:{ cx: 23, by: 56.5, h: 19, sk: 3.5 },
      rise:  { cx: 29, by: 45, h: 15.5, sk: 2.2 },
      apex:  { cx: 33, by: 39, h: 12.5, sk: 0.3 },
      fall:  { cx: 38, by: 47, h: 15, sk: -1.4 },
      land:  { cx: 40, by: 58, h: 6, sk: 1.5 },
      wob1:  { cx: 40, by: 58, h: 15, sk: -2.2 },
      wob2:  { cx: 40, by: 58, h: 10, sk: 1.3 },
      wob3:  { cx: 40, by: 58, h: 12.8, sk: -0.5 },
      rest:  { cx: 40, by: 58, h: 12, sk: 0 },
    },
    start: ['idle', 200, '대기', '대기'],
    segs: [
      ['breath', 1, 200, 'io', '대기', '대기'],
      ['squash', 2, 100, 'out', '준비', '점프', 130],
      ['launch', 1, 40, 'in', '도약', '점프'],
      ['rise', 1, 60, 'out', '공중', '점프'],
      ['apex', 1, 100, 'out', '공중', '점프'],
      ['fall', 1, 60, 'in', '공중', '점프'],
      ['land', 1, 60, 'lin', '착지', '덮치기', 40],
      ['wob1', 1, 70, 'out', '출렁임', '덮치기'],
      ['wob2', 1, 80, 'io', '출렁임', '덮치기'],
      ['wob3', 1, 90, 'io', '출렁임', '덮치기'],
      ['rest', 1, 150, 'io', '복귀', '복귀'],
    ],
  };

  // ======== 2차 추가 괴물 동작 ========
  // 12) 네발 짐승 질주 (회전 질주: 앞발 둘 -> 웅크린 공중 -> 뒷발 둘 -> 편 공중) (Animating Dogs II, The Horse in Motion)
  {
    const K = [
      { hip: [16, 36.5], chest: [43, 37], arch: -1, na: -6, ha: 6, jaw: 10, ta: 172, tc: 4, fn: [52, 50], ff: [49, 52.5], hn: [7, 50], hf: [9.5, 52], ev: '편 공중' },
      { hip: [16.5, 37.5], chest: [42, 39], arch: 0.5, na: 0, ha: 12, jaw: 8, ta: 166, tc: 10, fn: [48, 58], ff: [47, 54.5], hn: [11, 52], hf: [13, 53], ev: '앞발(주황) 디딤' },
      { hip: [18, 38], chest: [41, 40.5], arch: 2, na: 6, ha: 18, jaw: 6, ta: 160, tc: 16, fn: [40, 56], ff: [43.5, 58], hn: [18, 52], hf: [20, 51], ev: '앞발(파랑) 디딤' },
      { hip: [21.5, 36.5], chest: [42, 37.5], arch: 4.2, belly: 6.5, na: 2, ha: 16, jaw: 6, ta: 152, tc: 24, fn: [37, 50], ff: [35.5, 51.5], hn: [30, 50], hf: [32, 49], ev: '웅크린 공중' },
      { hip: [20, 39], chest: [43, 38], arch: 3, na: -6, ha: 8, jaw: 8, ta: 160, tc: 18, fn: [50, 48], ff: [48, 50], hn: [29.5, 58], hf: [32, 55], ev: '뒷발(주황) 디딤' },
      { hip: [17, 39.5], chest: [43.5, 37], arch: 1, na: -10, ha: 4, jaw: 10, ta: 168, tc: 10, fn: [53, 48.5], ff: [51, 50], hn: [21, 56], hf: [25.5, 58], ev: '뒷발(파랑) 디딤' },
      { hip: [14.5, 37.5], chest: [44, 36], arch: -0.5, na: -10, ha: 4, jaw: 10, ta: 174, tc: 4, fn: [54, 48], ff: [51.5, 50.5], hn: [9, 55.5], hf: [12, 57], ev: '밀어내기' },
    ];
    const keys = {}, segs = [];
    K.forEach((k, i) => { const { ev, ...p } = k; keys['k' + i] = p; if (i) segs.push(['k' + i, 1, 75, 'lin', ev, '질주']); });
    CLIPS.gallop = { type: 'quad', name: '네발 짐승 질주 (제자리 한 사이클)', trail: 'chest', loop: true, keys, start: ['k0', 75, K[0].ev, '질주'], segs };
  }

  // 13) 네발 짐승 웅크렸다 달려들어 물기 (Dark Souls 5단계, Mox-Motion 앞다리 무게)
  {
    const F = { hn: [18, 58], hf: [15, 58] };
    CLIPS.lunge = {
      type: 'quad', name: '네발 짐승 웅크렸다 달려들어 물기', trail: 'snout',
      keys: {
        idle:  { hip: [16, 38], chest: [41, 39], arch: 1.4, na: -24, ha: 14, jaw: 6, ta: 160, tc: 15, fn: [43, 58], ff: [40, 58], ...F },
        crouch:{ hip: [14, 40.5], chest: [38, 42], arch: 2.6, belly: 6.4, na: 4, ha: 4, jaw: 3, ta: 150, tc: 25, fn: [43, 58], ff: [40, 58], ...F },
        coil:  { hip: [13, 41.5], chest: [36.5, 43], arch: 3, belly: 6.2, na: 6, ha: 2, jaw: 8, ta: 146, tc: 30, fn: [43, 58], ff: [40, 58], ...F },
        leap:  { hip: [22, 38], chest: [48, 36], arch: -0.8, na: -6, ha: 2, jaw: 46, ta: 178, tc: -4, fn: [56, 46], ff: [54, 48.5], hn: [18, 58], hf: [16, 58] },
        bite:  { hip: [23, 38.5], chest: [49, 37.5], arch: 0, na: 10, ha: 22, jaw: 3, ta: 186, tc: -10, fn: [56, 50], ff: [54, 52], hn: [19, 58], hf: [17, 57] },
        shk1:  { hip: [23, 39], chest: [49, 38.5], arch: 0.4, na: -4, ha: 8, jaw: 3, ta: 170, tc: 12, fn: [55, 53], ff: [53, 55], hn: [19, 58], hf: [17, 58] },
        shk2:  { hip: [23, 39], chest: [49, 39], arch: 0.6, na: 16, ha: 28, jaw: 3, ta: 160, tc: 24, fn: [55, 57], ff: [53, 58], hn: [19, 58], hf: [17, 58] },
        land:  { hip: [22, 39.5], chest: [47, 41], arch: 1.6, na: 6, ha: 18, jaw: 5, ta: 164, tc: 18, fn: [53, 58], ff: [51, 58], hn: [19, 58], hf: [17, 58] },
        rec1:  { hip: [19, 38.5], chest: [44, 40], arch: 1.5, na: -12, ha: 14, jaw: 6, ta: 162, tc: 15, fn: [47, 56], ff: [51, 58], hn: [17, 57], hf: [17, 58] },
        idle2: { hip: [16, 38], chest: [41, 39], arch: 1.4, na: -24, ha: 14, jaw: 6, ta: 160, tc: 15, fn: [43, 58], ff: [40, 58], ...F },
      },
      start: ['idle', 160, '대기', '대기'],
      segs: [
        ['crouch', 1, 140, 'io', '시작 자세', '준비'], ['coil', 1, 160, 'out', '공격 신호', '준비', 140],
        ['leap', 1, 50, 'in', '공격', '물기'], ['bite', 1, 50, 'lin', '임팩트', '물기', 50],
        ['shk1', 1, 60, 'io', '끝 자세', '물기'], ['shk2', 1, 60, 'io', '끝 자세', '물기'], ['land', 1, 90, 'io', '끝 자세', '물기', 60],
        ['rec1', 1, 220, 'io', '복귀', '복귀'], ['idle2', 1, 220, 'io', '복귀', '복귀'],
      ],
    };
  }

  // 14) 날개 괴물 제자리 날기 (내리치기와 올리기를 반반, Riskin 2012 박쥐 날개 접기)
  {
    const base = { ba: -28, hd: 4, jaw: 8, ln: [2, 9] };
    CLIPS.hover = {
      type: 'flyer', name: '날개 괴물 제자리 날기 (반복)', trail: 'wing_near_tip', loop: true,
      keys: {
        top:  { ...base, wn: [-108, 18, 22], body: [32, 31.5], tl: 4, tc: 6 },
        dmid: { ...base, wn: [-15, -6, -22], body: [32, 30], hd: 2, tl: 10, tc: 12 },
        dbot: { ...base, wn: [52, -16, -26], body: [32, 28.8], hd: 0, tl: 16, tc: 22 },
        up1:  { ...base, wn: [-15, -115, 62], body: [32, 29.2], hd: 5, tl: 8, tc: 20 },
        up2:  { ...base, wn: [-78, -62, 40], body: [32, 30.4], hd: 6, tl: 2, tc: 12 },
        up3:  { ...base, wn: [-100, -18, 30], body: [32, 31.3], hd: 5, tl: 0, tc: 6 },
      },
      start: ['top', 70, '내리치기', '날기'],
      segs: [['dmid', 1, 70, 'lin', '내리치기', '날기'], ['dbot', 1, 70, 'out', '내리치기', '날기'],
        ['up1', 1, 70, 'io', '접어 올리기', '날기'], ['up2', 1, 70, 'io', '접어 올리기', '날기'], ['up3', 1, 70, 'out', '접어 올리기', '날기']],
    };
  }

  // 15) 슬라임 기어가기: 앞을 늘여 뻗고 뒤를 끌어당김 (imonk 슬라임 튜토리얼, SIGGRAPH 지렁이 수축)
  CLIPS.crawl = {
    type: 'slime', name: '슬라임 기어가기 (제자리 반복)', trail: 'front', loop: true,
    keys: {
      k0: { cx: 30, by: 58, h: 12, sk: 0 },
      k1: { cx: 31.5, by: 58, h: 10, sk: 2.2 },
      k2: { cx: 33, by: 58, h: 8.8, sk: 2.6 },
      k3: { cx: 32.5, by: 58, h: 11.5, sk: -0.5 },
      k4: { cx: 31.5, by: 58, h: 13.6, sk: -2.2 },
      k5: { cx: 30.5, by: 58, h: 12.8, sk: -1 },
    },
    start: ['k0', 110, '모으기', '기어가기'],
    segs: [['k1', 1, 110, 'out', '앞 늘이기', '기어가기'], ['k2', 1, 120, 'out', '앞 늘이기', '기어가기', 40],
      ['k3', 1, 100, 'in', '뒤 끌어당기기', '기어가기'], ['k4', 1, 110, 'out', '뒤 끌어당기기', '기어가기'], ['k5', 1, 110, 'io', '모으기', '기어가기']],
  };

  // ======== 무기 3연타 (사람 뼈대 + 무기) ========
  // 세그먼트 8번째 값: { sm: 스미어 그리기, k0/k1: 스미어 안쪽 끝 위치, shake: 화면 흔들림 px }
  const WPN = {
    sword:  { kind: 'sword',  name: '한손검', len: 13, back: 3, two: 0 },
    great:  { kind: 'great',  name: '대검',   len: 18, back: 5, two: 3.5 },
    spear:  { kind: 'spear',  name: '창',     len: 22, back: 5, slide: 1 },
    hammer: { kind: 'hammer', name: '망치',   len: 15, back: 1, two: -8 },
    axe:    { kind: 'axe',    name: '양손 도끼', len: 16, back: 2, two: -6 },
    dagger: { kind: 'sword',  name: '단검', len: 8, back: 2, two: 0 },
    bow:    { kind: 'bow',    name: '활', len: 17, back: 0, two: 0 },
    scythe: { kind: 'scythe', name: '사신 낫', len: 17, back: 3, two: -7 },
    halberd:{ kind: 'halberd',name: '할버드', len: 19, back: 3, two: -8 },
    // 거인이 한 손으로 쥐는 큰 무기: two 0(다른 손은 비어 있음). bw = 칼날 폭, hs = 망치 머리 크기 배율
    gcleaver: { kind: 'great',  name: '거인 대검', len: 19, back: 4, two: 0, bw: 2.6 },
    ghammer:  { kind: 'hammer', name: '거인 망치', len: 18, back: 2, two: 0, hs: 1.5 },
    gaxe:     { kind: 'axe',    name: '거인 도끼', len: 17, back: 2, two: 0, hs: 1.4 },
  };
  const SM = { sm: 1 };

  // 8) 한손검 3연타 (게임식으로 크게): 대각선 내려베기 -> 아래에서 올려베기 -> 크게 뛰어들며 내려베기
  // 빈손(파랑)은 예비 때 앞으로 뻗어 겨누고, 벨 때 뒤로 힘껏 젖혀 몸을 비틀어 줌(당기는 손). 다리는 넓게, 벨 때 뒷발 뒤꿈치를 들고 앞무릎을 굽힘
  {
    const W = WPN.sword;
    const G = { W, hip: [25, 42], lean: 8, cl: 2, hd: -4, tw: 0.6, pt: 0.4, af: [35, 60], wr: -50, ab: [45, 55], ff: [34, GA], faf: 23, bf: [17, GA], fab: 23 };
    CLIPS.sword3 = {
      type: 'human', weapon: W, name: '한손검 3연타 (내려베기, 올려베기, 뛰어들며 내려베기)', trail: 'weapon_tip',
      keys: {
        guard: G,
        a_up:  { ...G, hip: [23.5, 42.6], lean: -10, cl: -3, hd: -10, tw: -2, pt: -0.8, af: [180, 40], wr: -80, ab: [105, 5], ff: [34, GA], bf: [16.5, GA] },
        a_mid: { ...G, hip: [26, 43], lean: 6, cl: 2, hd: -6, tw: 0, pt: 0.4, af: [148, 15], wr: -105, ab: [70, 15] },
        a_hit: { ...G, hip: [29.5, 44.6], lean: 24, cl: 6, hd: -2, tw: 2.4, pt: 1.4, af: [100, 0], wr: -18, ab: [-55, 25], ff: [37.5, GA], bf: [17.5, 56.2], fab: 38 },
        a_fol: { ...G, hip: [30, 45], lean: 28, cl: 6, hd: -1, tw: 2.6, pt: 1.5, af: [68, 0], wr: -12, ab: [-70, 30], ff: [37.5, GA], bf: [17.5, 56.2], fab: 38 },
        b_pass:{ ...G, hip: [30, 44.8], lean: 20, cl: 5, hd: -2, tw: 2.6, pt: 1.4, af: [25, 20], wr: 88, ab: [20, 40], ff: [37.5, GA], bf: [17.8, GA] },
        b_load:{ ...G, hip: [29, 45.4], lean: 16, cl: 4, hd: -2, tw: 2.6, pt: 1.4, af: [-22, 25], wr: 40, ab: [90, 25], ff: [37.5, GA], bf: [18, GA] },
        b_mid: { ...G, hip: [29.8, 44.4], lean: 8, cl: 2, hd: -6, tw: 0.8, pt: 0.2, af: [48, 5], wr: 18, ab: [45, 30], ff: [37.5, GA], bf: [18, GA] },
        b_hit: { ...G, hip: [30.6, 41.6], lean: -8, cl: -3, hd: -14, tw: -1.4, pt: -0.8, af: [145, 5], wr: -5, ab: [-45, 40], ff: [38, GA], bf: [18.5, 55.8], fab: 40 },
        b_fol: { ...G, hip: [30.6, 41.4], lean: -12, cl: -4, hd: -16, tw: -1.8, pt: -1, af: [172, 10], wr: -25, ab: [-60, 45], ff: [38, GA], bf: [18.5, 55.8], fab: 40 },
        c_up:  { ...G, hip: [28, 44], lean: -18, cl: -6, hd: -14, tw: -2.4, pt: -1, af: [200, 35], wr: -70, ab: [125, 10], ff: [36.5, 54], faf: 5, bf: [17.5, GA] },
        c_step:{ ...G, hip: [33, 41.5], lean: -4, cl: -3, hd: -10, tw: -1.4, pt: -0.4, af: [180, 15], wr: -100, ab: [100, 10], ff: [42, 53.5], faf: -5, bf: [21, 55.6], fab: 38 },
        c_hit: { ...G, hip: [34.5, 46.5], lean: 32, cl: 8, hd: 4, tw: 2.6, pt: 1.6, af: [84, 0], wr: -14, ab: [-75, 20], ff: [44, GA], bf: [22, 56.2], fab: 38 },
        c_fol: { ...G, hip: [34.8, 47], lean: 35, cl: 8, hd: 5, tw: 2.8, pt: 1.6, af: [80, 0], wr: -20, ab: [-80, 25], ff: [44, GA], bf: [22, 56.2], fab: 38 },
        rec1:  { ...G, hip: [33, 44], lean: 14, cl: 3, hd: -2, tw: 1, pt: 0.6, af: [50, 35], wr: -35, ab: [10, 50], ff: [43, GA], bf: [26, GA] },
        over:  { ...G, hip: [33.5, 41.6], lean: 9, ff: [42, GA], bf: [27, GA] },
        rec2:  { ...G, hip: [33, 42], ff: [42, GA], bf: [27, GA] },
      },
      start: ['guard', 160, '대기', '대기'],
      segs: [
        ['a_up', 1, 120, 'out', '예비', '1타 내려베기', 60], ['a_mid', 1, 35, 'in', '휘두름', '1타 내려베기'], ['a_hit', 1, 40, 'lin', '맞음', '1타 내려베기', 80, SM],
        ['a_fol', 1, 90, 'out', '끝자세', '1타 내려베기'],
        ['b_pass', 1, 50, 'io', '예비', '2타 올려베기'], ['b_load', 1, 70, 'out', '예비', '2타 올려베기'], ['b_mid', 1, 35, 'in', '휘두름', '2타 올려베기'], ['b_hit', 1, 40, 'lin', '맞음', '2타 올려베기', 80, SM],
        ['b_fol', 1, 110, 'out', '끝자세', '2타 올려베기'],
        ['c_up', 1, 150, 'io', '예비', '3타 뛰어들며 내려베기', 130], ['c_step', 1, 50, 'in', '휘두름', '3타 뛰어들며 내려베기'],
        ['c_hit', 1, 40, 'lin', '맞음', '3타 뛰어들며 내려베기', 160, { sm: 1, shake: 2 }],
        ['c_fol', 1, 170, 'out', '끝자세', '3타 뛰어들며 내려베기'], ['rec1', 1, 130, 'io', '복귀', '복귀'], ['over', 1, 70, 'out', '복귀', '복귀'], ['rec2', 1, 90, 'io', '복귀', '복귀'],
      ],
    };
  }

  // 9) 대검 3연타 (양손): 머리 위에서 내려베기 -> 뒤 아래에서 크게 올려베기 -> 한 걸음 내딛고 땅까지 내려찍기
  // 두 손이 손잡이를 쥐고 지렛대처럼 움직임. 앞손 팔을 어깨에서 돌리고 뒷손은 손잡이 3.5px 아래를 따라 쥠
  {
    const W = WPN.great;
    const G = { W, hip: [23, 41.5], lean: 8, cl: 2, hd: -4, tw: 0.3, pt: 0.3, af: [30, 60], wr: -55, ff: [31, GA], faf: 23, bf: [16, GA], fab: 23 };
    CLIPS.great3 = {
      type: 'human', weapon: W, name: '대검 3연타 (내려베기, 크게 올려베기, 내딛고 내려찍기)', trail: 'weapon_tip',
      keys: {
        guard: G,
        a_up:  { ...G, hip: [22.5, 42], lean: -8, cl: -2, hd: -8, tw: -0.8, pt: -0.5, af: [175, 30], wr: -25 },
        a_mid: { ...G, hip: [24.5, 42], lean: 6, cl: 2, hd: -5, tw: 0.2, pt: 0.3, af: [148, 15], wr: -60 },
        a_hit: { ...G, hip: [25.5, 43.4], lean: 18, cl: 4, hd: 0, tw: 1, pt: 0.8, af: [88, 0], wr: -16, ff: [32, GA] },
        a_fol: { ...G, hip: [26, 43.8], lean: 21, cl: 4, hd: 0, tw: 1.1, pt: 0.8, af: [72, 0], wr: -10, ff: [32, GA] },
        b_load:{ ...G, hip: [24, 43], lean: 10, cl: 2, hd: -4, tw: -1.2, pt: -0.8, af: [-30, 20], wr: 40, ff: [32, GA] },
        b_mid: { ...G, hip: [26, 42.5], lean: 8, cl: 2, hd: -6, tw: 0.4, pt: 0.4, af: [62, 5], wr: 12, ff: [32, GA] },
        b_hit: { ...G, hip: [27.5, 41.5], lean: -2, cl: -2, hd: -10, tw: 1.1, pt: 0.8, af: [135, 5], wr: -6, ff: [32, GA] },
        b_fol: { ...G, hip: [27.5, 41.4], lean: -4, cl: -2, hd: -11, tw: 1.1, pt: 0.8, af: [150, 10], wr: -12, ff: [32, GA] },
        c_up:  { ...G, hip: [26, 42.5], lean: -12, cl: -4, hd: -10, tw: -1.4, pt: -0.8, af: [178, 25], wr: -12, ff: [32.5, 55.6], faf: 8, bf: [16, GA] },
        c_step:{ ...G, hip: [29, 42], lean: -2, cl: -2, hd: -8, tw: -0.6, pt: -0.3, af: [168, 15], wr: -55, ff: [36, 55], faf: 0, bf: [17, 56.2], fab: 40 },
        c_hit: { ...G, hip: [31.5, 46], lean: 28, cl: 6, hd: 4, tw: 1.4, pt: 1.2, af: [70, 0], wr: -23, ff: [38, GA], bf: [19, 56], fab: 42 },
        c_reb: { ...G, hip: [31.5, 45.5], lean: 26, cl: 6, hd: 3, tw: 1.4, pt: 1.2, af: [72, 0], wr: -26, ff: [38, GA], bf: [19, 56], fab: 42 },
        c_set: { ...G, hip: [31.7, 46.2], lean: 29, cl: 6, hd: 5, tw: 1.4, pt: 1.2, af: [69, 0], wr: -27, ff: [38, GA], bf: [19, 56], fab: 42 },
        rec1:  { ...G, hip: [30.5, 44], lean: 16, cl: 3, hd: -2, tw: 0.8, pt: 0.5, af: [50, 35], wr: -35, ff: [38, GA], bf: [21, GA] },
        rec2:  { ...G, hip: [30, 41.5], ff: [38, GA], bf: [23, GA] },
      },
      start: ['guard', 180, '대기', '대기'],
      segs: [
        ['a_up', 1, 180, 'out', '예비', '1타 내려베기', 40], ['a_mid', 1, 60, 'in', '휘두름', '1타 내려베기'], ['a_hit', 1, 50, 'lin', '맞음', '1타 내려베기', 90, { sm: 1, shake: 1 }],
        ['a_fol', 1, 140, 'out', '끝자세', '1타 내려베기'],
        ['b_load', 1, 150, 'io', '예비', '2타 크게 올려베기', 40], ['b_mid', 1, 50, 'in', '휘두름', '2타 크게 올려베기', 0, { sm: 1, from: 0.5 }], ['b_hit', 1, 50, 'lin', '맞음', '2타 크게 올려베기', 90, SM],
        ['b_fol', 1, 160, 'out', '끝자세', '2타 크게 올려베기'],
        ['c_up', 1, 200, 'io', '예비', '3타 내딛고 내려찍기', 100], ['c_step', 1, 70, 'in', '휘두름', '3타 내딛고 내려찍기'],
        ['c_hit', 1, 50, 'lin', '맞음', '3타 내딛고 내려찍기', 100, { sm: 1, shake: 2 }],
        ['c_reb', 1, 60, 'out', '튕김', '3타 내딛고 내려찍기'], ['c_set', 1, 240, 'in', '끝자세', '3타 내딛고 내려찍기'],
        ['rec1', 1, 160, 'io', '복귀', '복귀'], ['rec2', 1, 180, 'io', '복귀', '복귀'],
      ],
    };
  }

  // 10) 창 3연타: 뒷손(파랑)이 자루를 밀어 앞손(주황) 안으로 미끄러뜨려 찌름. 창끝은 같은 높이의 직선 위에서만 움직임
  {
    const W = WPN.spear;
    const G = { W, hip: [18, 41], lean: 6, cl: 2, hd: -4, tw: 0.2, pt: 0.2, hb: [-1, 9.5], hf: [8, 7], wa: -5, ff: [26, GA], faf: 23, bf: [12, GA], fab: 23 };
    const T = { sm: 1, thrust: 1 };
    CLIPS.spear3 = {
      type: 'human', weapon: W, name: '창 3연타 (찌르기, 빠른 찌르기, 내딛고 길게 찌르기)', trail: 'weapon_tip',
      keys: {
        guard: G,
        a_pull:{ ...G, hip: [17, 41.3], lean: 2, hd: -5, tw: -0.6, pt: -0.4, hb: [-5, 10], hf: [6.5, 7.5], wa: -5 },
        a_go:  { ...G, hip: [18.5, 41.5], lean: 8, cl: 3, tw: 0.6, pt: 0.4, hb: [4, 8.5], hf: [8, 7.3], wa: -4 },
        a_hit: { ...G, hip: [20, 41.8], lean: 12, cl: 3, hd: -3, tw: 1.2, pt: 0.8, hb: [9.5, 7.5], hf: [10, 7], wa: -4, ff: [27.5, GA] },
        a_ret: { ...G, hip: [19.5, 41.3], lean: 8, tw: 0.4, hb: [0, 9], hf: [8.5, 7], wa: -5, ff: [27.5, GA] },
        b_pull:{ ...G, hip: [19, 41.4], lean: 5, tw: -0.3, pt: -0.2, hb: [-3, 9.5], hf: [7.5, 7.3], wa: -3, ff: [27.5, GA] },
        b_hit: { ...G, hip: [20.5, 41.8], lean: 12, cl: 3, hd: -2, tw: 1.2, pt: 0.8, hb: [9, 8], hf: [10, 7.5], wa: -2, ff: [27.5, GA] },
        b_ret: { ...G, hip: [19.5, 41.3], lean: 8, tw: 0.4, hb: [0, 9], hf: [8.5, 7], wa: -5, ff: [27.5, GA] },
        c_pull:{ ...G, hip: [16.5, 42.5], lean: -2, cl: 0, hd: -7, tw: -1.4, pt: -0.8, hb: [-7, 10.5], hf: [5.5, 8], wa: -6, ff: [27, GA], bf: [11.5, GA] },
        c_go:  { ...G, hip: [21, 43], lean: 10, cl: 2, hd: -5, tw: 0.4, pt: 0.4, hb: [4, 8.5], hf: [9, 7.5], wa: -4, ff: [31, 55.2], faf: 0, bf: [12.5, 56.2], fab: 40 },
        c_hit: { ...G, hip: [25.5, 44.2], lean: 22, cl: 4, hd: -2, tw: 1.6, pt: 1.2, hb: [9.5, 6.5], hf: [10.5, 6.5], wa: -3, ff: [35, GA], faf: 23, bf: [16, 56], fab: 42 },
        c_fol: { ...G, hip: [25.8, 44.6], lean: 24, cl: 4, hd: -2, tw: 1.7, pt: 1.2, hb: [9.5, 7], hf: [10.5, 7], wa: -2, ff: [35, GA], bf: [16, 56], fab: 42 },
        rec1:  { ...G, hip: [26, 43], lean: 12, cl: 2, tw: 0.6, pt: 0.4, hb: [2, 9], hf: [9, 7], wa: -6, ff: [35, GA], bf: [18, GA] },
        rec2:  { ...G, hip: [25, 41], ff: [33, GA], bf: [19, GA] },
      },
      start: ['guard', 160, '대기', '대기'],
      segs: [
        ['a_pull', 1, 110, 'out', '예비', '1타 찌르기'], ['a_go', 1, 40, 'in', '휘두름', '1타 찌르기', 0, T], ['a_hit', 1, 40, 'out', '맞음', '1타 찌르기', 70, T],
        ['a_ret', 1, 100, 'io', '회수', '1타 찌르기'],
        ['b_pull', 1, 60, 'out', '예비', '2타 빠른 찌르기'], ['b_hit', 1, 40, 'out', '맞음', '2타 빠른 찌르기', 40, T], ['b_ret', 1, 110, 'io', '회수', '2타 빠른 찌르기'],
        ['c_pull', 1, 180, 'out', '예비', '3타 내딛고 찌르기', 70],
        ['c_go', 1, 50, 'in', '휘두름', '3타 내딛고 찌르기', 0, T], ['c_hit', 1, 40, 'out', '맞음', '3타 내딛고 찌르기', 130, { ...T, shake: 1 }],
        ['c_fol', 1, 160, 'out', '끝자세', '3타 내딛고 찌르기'], ['rec1', 1, 140, 'io', '복귀', '복귀'], ['rec2', 1, 150, 'io', '복귀', '복귀'],
      ],
    };
  }

  // 11) 망치 3연타 (양손): 앞손(주황)은 자루 끝, 뒷손(파랑)은 머리 쪽에서 내려와 맞는 순간 두 손이 모임. 머리가 무거워 늦게 따라옴
  {
    const W = WPN.hammer;
    const G = { W, hip: [24, 41], lean: 8, cl: 2, hd: -4, tw: 0.3, pt: 0.3, af: [55, 100], wr: -55, two: -8, ff: [32, GA], faf: 23, bf: [17, GA], fab: 23 };
    const H = { sm: 1, k0: 0.97, k1: 0.6 };
    CLIPS.hammer3 = {
      type: 'human', weapon: W, name: '망치 3연타 (휘두르기, 올려치기, 내려찍기)', trail: 'weapon_tip',
      keys: {
        guard: G,
        a_up:  { ...G, hip: [23, 41.5], lean: -4, cl: 0, hd: -6, tw: -1, pt: -0.6, af: [175, 30], wr: -65, two: -8 },
        a_mid: { ...G, hip: [25.5, 42], lean: 8, cl: 3, hd: -3, tw: 0.4, pt: 0.4, af: [140, 10], wr: -95, two: -5 },
        a_hit: { ...G, hip: [27.5, 43.5], lean: 22, cl: 4, hd: 0, tw: 1.2, pt: 0.8, af: [92, 0], wr: -22, two: -2, ff: [33, GA] },
        a_fol: { ...G, hip: [28, 43.8], lean: 25, cl: 4, hd: 0, tw: 1.3, pt: 0.8, af: [66, 0], wr: -10, two: -2, ff: [33, GA] },
        b_low: { ...G, hip: [28, 44], lean: 18, cl: 4, hd: 0, tw: 0.8, pt: 0.6, af: [32, 5], wr: -45, two: -2, ff: [33, GA] },
        b_mid: { ...G, hip: [28.3, 42.6], lean: 6, cl: 2, hd: -6, tw: 0.4, pt: 0.3, af: [75, 5], wr: 5, two: -2, ff: [33, GA] },
        b_hit: { ...G, hip: [28, 41.3], lean: -6, cl: -2, hd: -10, tw: -0.6, pt: -0.3, af: [140, 5], wr: -12, two: -3, ff: [33, GA] },
        b_fol: { ...G, hip: [27.8, 41.2], lean: -8, cl: -2, hd: -11, tw: -0.7, pt: -0.3, af: [158, 10], wr: -25, two: -4, ff: [33, GA] },
        c_up:  { ...G, hip: [26, 42], lean: -12, cl: -4, hd: -10, tw: -1.2, pt: -0.7, af: [182, 25], wr: -25, two: -8, ff: [33, GA] },
        c_mid: { ...G, hip: [28.5, 43], lean: 12, cl: 4, hd: -2, tw: 0.6, pt: 0.5, af: [150, 10], wr: -90, two: -5, ff: [35, GA], bf: [18, GA] },
        c_hit: { ...G, hip: [31, 46.5], lean: 32, cl: 6, hd: 4, tw: 1.2, pt: 1, af: [72, 0], wr: -26, two: -1.5, ff: [36, GA], bf: [19, 56], fab: 42 },
        c_reb: { ...G, hip: [31, 46], lean: 30, cl: 6, hd: 3, tw: 1.2, pt: 1, af: [74, 0], wr: -38, two: -1.5, ff: [36, GA], bf: [19, 56], fab: 42 },
        c_set: { ...G, hip: [31.2, 46.8], lean: 33, cl: 6, hd: 5, tw: 1.2, pt: 1, af: [71, 0], wr: -26, two: -1.5, ff: [36, GA], bf: [19, 56], fab: 42 },
        rec1:  { ...G, hip: [29, 44], lean: 18, cl: 3, hd: -2, tw: 0.6, pt: 0.4, af: [50, 40], wr: -40, two: -5, ff: [36, GA], bf: [20, GA] },
        rec2:  { ...G, hip: [28, 41], ff: [36, GA], bf: [21, GA] },
      },
      start: ['guard', 200, '대기', '대기'],
      segs: [
        ['a_up', 1, 220, 'out', '예비', '1타 휘두르기'], ['a_mid', 1, 60, 'in', '휘두름', '1타 휘두르기'], ['a_hit', 1, 50, 'lin', '맞음', '1타 휘두르기', 80, { ...H, shake: 1 }],
        ['a_fol', 1, 220, 'out', '끝자세', '1타 휘두르기'],
        ['b_low', 1, 130, 'io', '예비', '2타 올려치기'], ['b_mid', 1, 50, 'in', '휘두름', '2타 올려치기', 0, H], ['b_hit', 1, 50, 'lin', '맞음', '2타 올려치기', 80, H],
        ['b_fol', 1, 220, 'out', '끝자세', '2타 올려치기'],
        ['c_up', 1, 250, 'io', '예비', '3타 내려찍기', 60], ['c_mid', 1, 60, 'in', '휘두름', '3타 내려찍기'], ['c_hit', 1, 50, 'lin', '맞음', '3타 내려찍기', 60, { ...H, shake: 2 }],
        ['c_reb', 1, 50, 'out', '튕김', '3타 내려찍기'], ['c_set', 1, 300, 'in', '끝자세', '3타 내려찍기'],
        ['rec1', 1, 180, 'io', '복귀', '복귀'], ['rec2', 1, 200, 'io', '복귀', '복귀'],
      ],
    };
  }


  // ======== 허리 돌려 옆으로 휩쓸기 (가로 휘두르기) ========
  // 옆에서 보면 가로로 도는 원은 가로줄로 눌려 보임. 무기가 화면 쪽(yaw 90)이나 안쪽(-90)을 향하면 짧아 보이고,
  // 안쪽을 지날 때는 몸 뒤로 그려짐. 골반(pt)이 어깨(tw)보다 한 박자 먼저 돌고, 머리는 앞을 계속 봄
  const DEP = { sm: 1, depth: 1, k0: 0.85, k1: 0.2 };

  // 12) 한손검 가로베기 2연타: 바깥에서 안으로 -> 안에서 바깥으로(되돌려 베기)
  {
    const W = WPN.sword;
    const G = { W, hip: [28, 41], lean: 6, cl: 2, hd: -4, tw: 0.6, pt: 0.4, hf: [7, 7], yaw: 0, pitch: -45, hb: [2, 6], ff: [36, GA], faf: 23, bf: [22, GA], fab: 23 };
    CLIPS.hsword = {
      type: 'human', weapon: W, name: '한손검 가로베기 2연타 (허리 돌려 바깥에서 안으로, 되돌려 안에서 바깥으로)', trail: 'weapon_tip',
      keys: {
        guard: G,
        a_load:{ ...G, hip: [27, 41.6], lean: 2, cl: 0, hd: -6, tw: -2, pt: -1, hf: [-3, 5], yaw: 160, pitch: -8, hb: [5, 5], ff: [36, GA], bf: [22, GA] },
        a_hip: { ...G, hip: [28.5, 41.8], lean: 6, cl: 1, hd: -6, tw: -1.4, pt: 0.8, hf: [1, 5.5], yaw: 125, pitch: -2, hb: [4, 6] },
        a_hit: { ...G, hip: [30, 42.2], lean: 12, cl: 3, hd: -4, tw: 1.8, pt: 1.2, hf: [12, 6], yaw: 0, pitch: 4, hb: [-2, 7], ff: [37.5, GA] },
        a_fol: { ...G, hip: [30.3, 42.4], lean: 14, cl: 3, hd: -4, tw: 2.4, pt: 1.4, hf: [7, 7], yaw: -75, pitch: 6, hb: [-3, 7], ff: [37.5, GA] },
        b_load:{ ...G, hip: [30, 42.4], lean: 12, cl: 3, hd: -4, tw: 2.6, pt: 1.4, hf: [3, 6], yaw: -125, pitch: 2, hb: [-3, 7], ff: [37.5, GA] },
        b_hip: { ...G, hip: [30.4, 42.2], lean: 10, cl: 2, hd: -5, tw: 2, pt: -0.4, hf: [6, 6], yaw: -70, pitch: 0, hb: [-1, 6], ff: [37.5, GA] },
        b_hit: { ...G, hip: [31, 41.8], lean: 8, cl: 2, hd: -5, tw: -1.2, pt: -0.8, hf: [12, 5.5], yaw: 0, pitch: -4, hb: [3, 5], ff: [37.5, GA] },
        b_fol: { ...G, hip: [30.6, 41.6], lean: 4, cl: 1, hd: -6, tw: -2, pt: -1, hf: [6, 5], yaw: 85, pitch: -8, hb: [4, 5], ff: [37.5, GA] },
        rec:   { ...G, hip: [30, 41.2], tw: 0, pt: 0, hf: [7, 6], yaw: 30, pitch: -30, ff: [37.5, GA], bf: [23.5, GA] },
        guard2:{ ...G, hip: [30, 41], ff: [38, GA], bf: [24, GA] },
      },
      start: ['guard', 160, '대기', '대기'],
      segs: [
        ['a_load', 1, 130, 'out', '예비', '1타 바깥→안', 40], ['a_hip', 1, 50, 'in', '골반 먼저', '1타 바깥→안'],
        ['a_hit', 1, 45, 'lin', '맞음', '1타 바깥→안', 60, DEP], ['a_fol', 1, 90, 'out', '끝자세', '1타 바깥→안', 0, { ...DEP, k0: 0.95, k1: 0.75 }],
        ['b_load', 1, 90, 'out', '예비', '2타 안→바깥'], ['b_hip', 1, 45, 'in', '골반 먼저', '2타 안→바깥'],
        ['b_hit', 1, 45, 'lin', '맞음', '2타 안→바깥', 70, DEP], ['b_fol', 1, 110, 'out', '끝자세', '2타 안→바깥', 0, { ...DEP, k0: 0.95, k1: 0.75 }],
        ['rec', 1, 130, 'io', '복귀', '복귀'], ['guard2', 1, 140, 'io', '복귀', '복귀'],
      ],
    };
  }

  // 13) 대검 허리 돌려 크게 휩쓸기 (양손): 몸을 크게 감았다가 한 걸음 내딛으며 골반 -> 어깨 -> 칼 순서로 풀고, 칼이 몸 뒤까지 돌아감
  {
    const W = WPN.great;
    const G = { W, hip: [24, 41.5], lean: 8, cl: 2, hd: -4, tw: 0.3, pt: 0.3, hf: [6, 8], yaw: 0, pitch: -50, ff: [32, GA], faf: 23, bf: [17, GA], fab: 23 };
    CLIPS.hgreat = {
      type: 'human', weapon: W, name: '대검 허리 돌려 크게 휩쓸기', trail: 'weapon_tip',
      keys: {
        guard: G,
        load:  { ...G, hip: [23, 42.5], lean: 0, cl: -2, hd: -6, tw: -2.6, pt: -1.4, hf: [-4, 4], yaw: 165, pitch: -15, ff: [32.5, 55.6], faf: 8 },
        step:  { ...G, hip: [26.5, 43], lean: 4, cl: 0, hd: -6, tw: -2.4, pt: -0.2, hf: [-2, 5], yaw: 155, pitch: -10, ff: [37, 55.4], faf: 0, bf: [18, 56.2], fab: 40 },
        hip:   { ...G, hip: [29, 43.6], lean: 8, cl: 2, hd: -5, tw: -1.2, pt: 1.4, hf: [3, 6], yaw: 120, pitch: -2, ff: [39, GA], faf: 23, bf: [19.5, 56], fab: 42 },
        hit:   { ...G, hip: [30.5, 44], lean: 14, cl: 3, hd: -4, tw: 2.2, pt: 1.6, hf: [11, 7], yaw: 0, pitch: 6, ff: [39, GA], bf: [21, 56], fab: 42 },
        wrap:  { ...G, hip: [30.8, 44.2], lean: 16, cl: 3, hd: -4, tw: 2.8, pt: 1.8, hf: [6, 8], yaw: -95, pitch: 8, ff: [39, GA], bf: [21, 56], fab: 42 },
        hold:  { ...G, hip: [30.8, 44.4], lean: 17, cl: 3, hd: -3, tw: 2.9, pt: 1.8, hf: [4, 8], yaw: -125, pitch: 10, ff: [39, GA], bf: [21, 56], fab: 42 },
        rec1:  { ...G, hip: [30, 43], lean: 10, cl: 2, hd: -4, tw: 1.2, pt: 0.8, hf: [6, 8], yaw: -40, pitch: -20, ff: [39, GA], bf: [23, GA] },
        rec2:  { ...G, hip: [30, 41.5], ff: [38, GA], bf: [23, GA] },
      },
      start: ['guard', 180, '대기', '대기'],
      segs: [
        ['load', 1, 260, 'out', '예비', '휩쓸기', 120], ['step', 1, 80, 'io', '예비', '휩쓸기'], ['hip', 1, 60, 'in', '골반 먼저', '휩쓸기'],
        ['hit', 1, 50, 'lin', '맞음', '휩쓸기', 90, { ...DEP, shake: 1 }], ['wrap', 1, 60, 'out', '끝자세', '휩쓸기', 0, { ...DEP, k0: 0.95, k1: 0.7 }],
        ['hold', 1, 220, 'out', '끝자세', '휩쓸기'], ['rec1', 1, 180, 'io', '복귀', '복귀'], ['rec2', 1, 200, 'io', '복귀', '복귀'],
      ],
    };
  }

  // 14) 양손 도끼 휩쓸기 2연타: 무거운 머리를 앞으로 크게 휩쓸고, 그 힘을 받아 거꾸로 되돌려 휩쓸기
  {
    const W = WPN.axe;
    const G = { W, hip: [25, 41.5], lean: 8, cl: 2, hd: -4, tw: 0.3, pt: 0.3, hf: [5, 8], yaw: 0, pitch: -60, two: -6, ff: [33, GA], faf: 23, bf: [18, GA], fab: 23 };
    CLIPS.haxe = {
      type: 'human', weapon: W, name: '양손 도끼 휩쓸기 2연타 (앞으로 휩쓸기, 되돌려 휩쓸기)', trail: 'weapon_tip',
      keys: {
        guard: G,
        a_load:{ ...G, hip: [24, 42.5], lean: 0, cl: -2, hd: -6, tw: -2.4, pt: -1.2, hf: [-4, 5], yaw: 165, pitch: -20, two: -7 },
        a_hip: { ...G, hip: [26, 43], lean: 6, cl: 1, hd: -6, tw: -1.6, pt: 1.2, hf: [0, 6], yaw: 140, pitch: -8, two: -4 },
        a_hit: { ...G, hip: [28, 43.8], lean: 14, cl: 3, hd: -4, tw: 2, pt: 1.6, hf: [10, 7.5], yaw: 0, pitch: 8, two: -2, ff: [35, GA] },
        a_fol: { ...G, hip: [28.4, 44.2], lean: 17, cl: 3, hd: -4, tw: 2.8, pt: 1.8, hf: [5, 8.5], yaw: -100, pitch: 10, two: -2, ff: [35, GA] },
        b_hold:{ ...G, hip: [28.2, 44.4], lean: 16, cl: 3, hd: -4, tw: 2.8, pt: 1.6, hf: [3, 8.5], yaw: -135, pitch: 8, two: -2, ff: [35, GA] },
        b_hip: { ...G, hip: [28.6, 44], lean: 12, cl: 2, hd: -5, tw: 2.2, pt: -1, hf: [5, 8], yaw: -95, pitch: 4, two: -2, ff: [35, GA] },
        b_hit: { ...G, hip: [29, 43.6], lean: 10, cl: 2, hd: -5, tw: -1.4, pt: -1.2, hf: [10, 7.5], yaw: 0, pitch: 4, two: -2, ff: [35, GA] },
        b_fol: { ...G, hip: [28.6, 43.4], lean: 6, cl: 1, hd: -6, tw: -2.4, pt: -1.4, hf: [3, 7], yaw: 110, pitch: 0, two: -3, ff: [35, GA] },
        rec1:  { ...G, hip: [28, 42.5], lean: 8, tw: -0.6, pt: -0.3, hf: [4, 8], yaw: 50, pitch: -40, two: -5, ff: [35, GA], bf: [20, GA] },
        rec2:  { ...G, hip: [28, 41.5], ff: [35, GA], bf: [20, GA] },
      },
      start: ['guard', 200, '대기', '대기'],
      segs: [
        ['a_load', 1, 240, 'out', '예비', '1타 앞으로 휩쓸기', 60], ['a_hip', 1, 60, 'in', '골반 먼저', '1타 앞으로 휩쓸기'],
        ['a_hit', 1, 50, 'lin', '맞음', '1타 앞으로 휩쓸기', 80, { ...DEP, k0: 0.97, k1: 0.6, shake: 1 }], ['a_fol', 1, 70, 'out', '끝자세', '1타 앞으로 휩쓸기', 0, { ...DEP, k0: 0.97, k1: 0.85 }],
        ['b_hold', 1, 200, 'out', '예비', '2타 되돌려 휩쓸기'], ['b_hip', 1, 70, 'in', '골반 먼저', '2타 되돌려 휩쓸기'],
        ['b_hit', 1, 50, 'lin', '맞음', '2타 되돌려 휩쓸기', 90, { ...DEP, k0: 0.97, k1: 0.6, shake: 2 }], ['b_fol', 1, 90, 'out', '끝자세', '2타 되돌려 휩쓸기', 0, { ...DEP, k0: 0.97, k1: 0.85 }],
        ['rec1', 1, 200, 'io', '복귀', '복귀'], ['rec2', 1, 200, 'io', '복귀', '복귀'],
      ],
    };
  }

  // ======== 사람 모양 괴물 ========
  // 15) 거인 연속 내려찍기 (게임식으로 크게): 앞주먹 찍기 -> 뒷주먹 찍기 -> 두 손을 머리 위로 들고 힘 모으기(부들부들) -> 두 손으로 땅 내려찍기
  // 한 손으로 찍을 때 다른 손은 반대로 뒤로 젖혀 몸을 비틀고, 찍는 쪽 발을 한 걸음 내딛음. 마지막은 뒤로 크게 젖혔다가 몸 전체로 떨어짐
  {
    const G = { S: 1.35, AS: 1.2, hip: [18, 36], lean: 12, cl: 6, hd: -14, tw: 0.4, pt: 0.4, af: [10, 25], ab: [5, 20], ff: [29, GA], faf: 23, bf: [13, GA], fab: 23 };
    const F = { sm: 1, ja: 'elbow_front', jb: 'hand_front', ext: 2.5, k0: 0.55, k1: 0.05 }, B = { ...F, ja: 'elbow_back', jb: 'hand_back' };
    CLIPS.giant = {
      type: 'human', creature: 'giant', name: '거인 연속 내려찍기 (앞주먹, 뒷주먹, 두 손 모아 내려찍기)', trail: 'hand_front',
      keys: {
        idle:  G,
        f_up:  { ...G, hip: [17.5, 36.6], lean: -6, cl: -4, hd: -8, tw: -2, pt: -0.8, af: [172, 50], ab: [-40, 30], ff: [29, 55.4], faf: 5 },
        f_hit: { ...G, hip: [22, 42.5], lean: 38, cl: 10, hd: -26, tw: 1.8, pt: 1, af: [98, 0], ab: [-55, 35], ff: [32.5, GA], bf: [13.5, 56.4], fab: 25 },
        f_hold:{ ...G, hip: [22.2, 42.8], lean: 39, cl: 10, hd: -27, tw: 1.8, pt: 1, af: [95, 0], ab: [-55, 35], ff: [32.5, GA], bf: [13.5, 56.4], fab: 25 },
        b_up:  { ...G, hip: [21, 38.5], lean: 4, cl: 0, hd: -10, tw: 2.2, pt: 0.8, af: [-35, 30], ab: [175, 50], ff: [32.5, GA], bf: [14, GA] },
        b_hit: { ...G, hip: [24.5, 43], lean: 40, cl: 10, hd: -27, tw: -1.8, pt: -1, af: [-45, 35], ab: [100, 0], ff: [33, GA], bf: [16, GA] },
        b_hold:{ ...G, hip: [24.6, 43.3], lean: 41, cl: 10, hd: -28, tw: -1.8, pt: -1, af: [-45, 35], ab: [97, 0], ff: [33, GA], bf: [16, GA] },
        u_lift:{ ...G, hip: [25, 38], lean: 0, cl: -2, hd: -10, tw: 0, pt: 0, af: [150, 40], ab: [150, 40], ff: [33, GA], bf: [16, GA] },
        u_top: { ...G, hip: [25, 37.4], lean: -12, cl: -7, hd: -3, tw: -0.4, pt: -0.4, af: [180, 30], ab: [182, 30], ff: [34.5, 55.6], faf: 10, bf: [16.5, GA] },
        u_ch1: { ...G, hip: [25.3, 37.9], lean: -14, cl: -8, hd: -2, tw: -0.4, pt: -0.4, af: [183, 36], ab: [185, 36], ff: [34.5, 55.6], faf: 10, bf: [16.5, GA] },
        u_ch2: { ...G, hip: [24.7, 37.6], lean: -15, cl: -8, hd: -1, tw: -0.4, pt: -0.4, af: [184, 33], ab: [186, 33], ff: [34.5, 55.6], faf: 10, bf: [16.5, GA] },
        u_drop:{ ...G, hip: [25, 40], lean: 18, cl: 8, hd: -14, tw: 0, pt: 0, af: [145, 10], ab: [140, 10], ff: [35.5, GA], bf: [17, GA] },
        u_hit: { ...G, hip: [27, 46], lean: 48, cl: 12, hd: -30, tw: 0, pt: 0, af: [96, 0], ab: [94, 0], ff: [36.5, GA], bf: [17, 56.4], fab: 22 },
        u_sink:{ ...G, hip: [27.2, 45.6], lean: 49, cl: 12, hd: -31, tw: 0, pt: 0, af: [93, 0], ab: [91, 0], ff: [36.5, GA], bf: [17, 56.4], fab: 22 },
        pull:  { ...G, hip: [25, 40], lean: 30, cl: 10, hd: -22, tw: 0.4, pt: 0.4, af: [40, 25], ab: [30, 25], ff: [35, GA], bf: [18, GA] },
        rec:   { ...G, hip: [24, 36], ff: [34, GA], bf: [18, GA] },
      },
      start: ['idle', 220, '대기', '대기'],
      segs: [
        ['f_up', 1, 280, 'io', '예비', '1타 앞주먹 찍기', 80], ['f_hit', 1, 60, 'in', '맞음', '1타 앞주먹 찍기', 120, { ...F, shake: 2 }],
        ['f_hold', 1, 120, 'out', '끝자세', '1타 앞주먹 찍기'],
        ['b_up', 1, 240, 'io', '예비', '2타 뒷주먹 찍기', 80], ['b_hit', 1, 60, 'in', '맞음', '2타 뒷주먹 찍기', 120, { ...B, shake: 2 }],
        ['b_hold', 1, 120, 'out', '끝자세', '2타 뒷주먹 찍기'],
        ['u_lift', 1, 220, 'io', '예비', '3타 두 손 들기'], ['u_top', 1, 220, 'out', '예비', '3타 두 손 들기'],
        ['u_ch1', 1, 110, 'lin', '힘 모으기', '3타 힘 모으기', 0, { shake: 1 }], ['u_ch2', 1, 110, 'lin', '힘 모으기', '3타 힘 모으기', 0, { shake: 1 }],
        ['u_ch1', 1, 110, 'lin', '힘 모으기', '3타 힘 모으기', 0, { shake: 1 }], ['u_ch2', 1, 110, 'lin', '힘 모으기', '3타 힘 모으기', 0, { shake: 1 }],
        ['u_drop', 1, 50, 'in', '휘두름', '3타 두 손 내려찍기', 0, F], ['u_hit', 1, 60, 'lin', '맞음', '3타 두 손 내려찍기', 200, { ...F, shake: 4 }],
        ['u_sink', 1, 300, 'out', '끝자세', '3타 두 손 내려찍기'], ['pull', 1, 300, 'io', '복귀', '복귀'], ['rec', 1, 340, 'io', '복귀', '복귀'],
      ],
    };
  }

  // 16) 웨어울프 할퀴기 4연타: 웅크린 자세, 발끝으로 섬, 긴 팔. 앞팔 -> 뒷팔 -> 앞팔로 번갈아 대각선으로 할퀴고 두 팔로 찢으며 마무리
  {
    const G = { S: 1.08, AS: 1.3, hip: [24, 41], lean: 32, cl: 10, hd: -34, tw: 0.4, pt: 0.4, af: [70, 60], ab: [55, 70], ff: [32, 55.2], faf: 50, bf: [16, 55.4], fab: 42 };
    const CF = { sm: 1, ja: 'elbow_front', jb: 'hand_front', ext: 4, k0: 0.6, k1: 0.15 }, CB = { ...CF, ja: 'elbow_back', jb: 'hand_back' };
    CLIPS.were = {
      type: 'human', creature: 'were', name: '웨어울프 할퀴기 4연타 (앞팔, 뒷팔, 앞팔, 두 팔로 찢기)', trail: 'hand_front',
      keys: {
        idle:  G,
        f1up:  { ...G, hip: [23, 41.6], lean: 22, cl: 6, hd: -26, tw: -1.4, pt: -0.6, af: [215, 30], ab: [55, 60] },
        f1hit: { ...G, hip: [27, 42.4], lean: 40, cl: 12, hd: -38, tw: 1.6, pt: 1, af: [105, 5], ab: [30, 70], ff: [35, 55.2] },
        b1up:  { ...G, hip: [27, 42], lean: 30, cl: 8, hd: -32, tw: 1.8, pt: 0.8, af: [40, 60], ab: [215, 30], ff: [35, 55.2] },
        b1hit: { ...G, hip: [29.5, 42.6], lean: 42, cl: 12, hd: -38, tw: -1.4, pt: -0.8, af: [55, 60], ab: [105, 5], ff: [36.5, 55.2], bf: [19, 55.4] },
        f2up:  { ...G, hip: [29.5, 42.2], lean: 30, cl: 8, hd: -32, tw: -1.6, pt: -0.6, af: [215, 30], ab: [40, 60], ff: [36.5, 55.2], bf: [19, 55.4] },
        f2hit: { ...G, hip: [32, 42.8], lean: 42, cl: 12, hd: -38, tw: 1.6, pt: 1, af: [100, 5], ab: [30, 70], ff: [38.5, 55.2], bf: [21, 55.4] },
        both:  { ...G, hip: [30, 41], lean: 14, cl: 4, hd: -22, tw: 0, pt: 0, af: [225, 25], ab: [220, 25], ff: [38.5, 55.2], bf: [21, 55.4] },
        rip:   { ...G, hip: [34, 43.5], lean: 46, cl: 14, hd: -40, tw: 0.4, pt: 0.4, af: [95, 5], ab: [90, 5], ff: [41, 55.2], bf: [24, 55.4] },
        ripH:  { ...G, hip: [34.2, 43.8], lean: 46, cl: 14, hd: -40, tw: 0.4, pt: 0.4, af: [82, 5], ab: [78, 5], ff: [41, 55.2], bf: [24, 55.4] },
        rec:   { ...G, hip: [33, 41], ff: [41, 55.2], bf: [25, 55.4] },
      },
      start: ['idle', 160, '대기', '대기'],
      segs: [
        ['f1up', 1, 160, 'out', '예비', '1타 앞팔'], ['f1hit', 1, 50, 'in', '할큄', '1타 앞팔', 50, CF],
        ['b1up', 1, 90, 'out', '예비', '2타 뒷팔'], ['b1hit', 1, 45, 'in', '할큄', '2타 뒷팔', 50, CB],
        ['f2up', 1, 90, 'out', '예비', '3타 앞팔'], ['f2hit', 1, 45, 'in', '할큄', '3타 앞팔', 50, CF],
        ['both', 1, 220, 'out', '예비', '4타 두 팔로 찢기', 80], ['rip', 1, 50, 'in', '할큄', '4타 두 팔로 찢기', 100, { ...CF, shake: 2 }],
        ['ripH', 1, 160, 'out', '끝자세', '4타 두 팔로 찢기'], ['rec', 1, 240, 'io', '복귀', '복귀'],
      ],
    };
  }


  // ======== 게임식 과장 (2차 손질) ========
  // 핵심 자세를 더 밀어붙임: 예비는 더 뒤로 젖히고, 맞는 장은 더 낮고 멀리, 뒷발 뒤꿈치를 들고 앞무릎을 굽힘. 휘두르는 장은 짧게, 예비와 맞는 장은 더 오래 멈춤
  const EX = (id, over, segMs) => {
    const c = CLIPS[id];
    for (const k in over) Object.assign(c.keys[k], over[k]);
    if (segMs) c.segs.forEach(sg => { const m = segMs[sg[0]]; if (m) { sg[2] = m[0]; if (m[1] != null) sg[6] = m[1]; } });
  };
  const HEEL = (x) => ({ bf: [x, 56.2], fab: 38 });
  EX('great3', {
    guard: { hip: [23, 42.2], ff: [32, GA], bf: [14, GA] },
    a_up:  { hip: [24, 42.6], lean: -16, cl: -4, hd: -12, tw: -1.6, af: [178, 28], wr: -12, ff: [32, 55.6], faf: 8, bf: [14, GA] },
    a_mid: { lean: 8, ff: [32, GA], bf: [14, GA] },
    a_hit: { hip: [26.5, 45.2], lean: 26, cl: 6, af: [86, 0], ff: [34, GA], ...HEEL(15) },
    a_fol: { hip: [27, 45.6], lean: 29, cl: 6, af: [72, 0], wr: -22, ff: [34, GA], ...HEEL(15) },
    b_load:{ hip: [24, 45.5], lean: 14, tw: -2.2, pt: -1.4, ff: [34, GA], bf: [15, GA] },
    b_mid: { ff: [34, GA], bf: [15, GA] },
    b_hit: { hip: [28.5, 41.2], lean: -8, cl: -4, hd: -14, ff: [34.5, GA], bf: [16, 55.8], fab: 40 },
    b_fol: { hip: [28.5, 41], lean: -12, cl: -4, hd: -15, af: [142, 10], ff: [34.5, GA], bf: [16, 55.8], fab: 40 },
    c_up:  { hip: [28.5, 43.5], lean: -20, cl: -6, hd: -14, tw: -2.2, af: [178, 25], wr: -5, ff: [33, 54], faf: 5, bf: [15, GA] },
    c_step:{ hip: [30.5, 41.8], ff: [38.5, 53.8], faf: -5, bf: [17, 55.6], fab: 38 },
    c_hit: { hip: [32, 47.4], lean: 34, wr: -36, ff: [39, GA], ...HEEL(18) },
    c_reb: { hip: [31.5, 46.9], lean: 32, wr: -46, ff: [39, GA], ...HEEL(18) },
    c_set: { hip: [32.2, 47.6], lean: 35, wr: -38, ff: [39, GA], ...HEEL(18) },
  }, { a_up: [200, 90], a_mid: [45], a_hit: [40, 100], b_load: [160, 60], b_mid: [40], b_hit: [40, 100], c_up: [220, 140], c_step: [60], c_hit: [45, 120] });
  EX('spear3', {
    guard: { ff: [27, GA], bf: [11, GA] },
    a_pull:{ hip: [15.5, 42], lean: -4, hd: -6, tw: -1, ff: [27, GA], bf: [11, GA] },
    a_go:  { ff: [28, GA], bf: [11, GA] },
    a_hit: { hip: [21, 42.8], lean: 16, cl: 4, ff: [29, GA], ...HEEL(11.5) },
    a_ret: { ff: [29, GA], bf: [12, GA] },
    b_pull:{ hip: [18, 42], lean: 2, ff: [29, GA], bf: [12, GA] },
    b_hit: { hip: [21.5, 42.8], lean: 16, cl: 4, ff: [29, GA], ...HEEL(12) },
    b_ret: { ff: [29, GA], bf: [12, GA] },
    c_pull:{ hip: [14.5, 43.5], lean: -8, hd: -8, tw: -1.8, ff: [27, GA], bf: [10, GA] },
    c_go:  { hip: [20.5, 43.5], ff: [32, 54.6], faf: -5, bf: [11.5, 56.2], fab: 38 },
    c_hit: { hip: [24.5, 45.8], lean: 28, cl: 5, ff: [37, GA], faf: 23, ...HEEL(15) },
    c_fol: { hip: [24.8, 46.2], lean: 30, cl: 5, ff: [37, GA], ...HEEL(15) },
  }, { a_pull: [130, 50], a_go: [35], a_hit: [35, 80], b_pull: [70], b_hit: [35, 60], c_pull: [200, 110], c_go: [45], c_hit: [35, 150] });
  EX('hammer3', {
    guard: { ff: [33, GA], bf: [16, GA] },
    a_up:  { hip: [24.5, 41.8], lean: -12, hd: -10, af: [180, 30], wr: -50, ff: [33.5, 55.6], faf: 8, bf: [16, GA] },
    a_hit: { hip: [28, 45.3], lean: 26, ff: [35, GA], ...HEEL(17) },
    a_fol: { hip: [28.4, 45.6], lean: 29, wr: -20, ff: [35, GA], ...HEEL(17) },
    b_low: { hip: [28, 45.4], ff: [35, GA], bf: [17, GA] },
    b_mid: { ff: [35, GA], bf: [17, GA] },
    b_hit: { hip: [28, 41], lean: -12, hd: -14, ff: [35, GA], bf: [17.5, 55.8], fab: 40 },
    b_fol: { hip: [27.8, 40.8], lean: -14, hd: -15, ff: [35, GA], bf: [17.5, 55.8], fab: 40 },
    c_up:  { hip: [28, 41.2], lean: -22, cl: -6, hd: -14, af: [182, 25], wr: -15, ff: [34, 55.8], faf: 30, bf: [16, 55.6], fab: 40 },
    c_mid: { ff: [36, GA], bf: [17, GA] },
    c_hit: { hip: [31, 48.4], lean: 36, wr: -42, ff: [37, GA], ...HEEL(18) },
    c_reb: { hip: [31, 47.8], lean: 34, wr: -52, ff: [37, GA], ...HEEL(18) },
    c_set: { hip: [31.2, 48.6], lean: 37, wr: -44, ff: [37, GA], ...HEEL(18) },
  }, { a_up: [260, 80], a_mid: [50], a_hit: [45, 100], b_low: [150], b_mid: [45], b_hit: [45, 100], c_up: [300, 140], c_mid: [50], c_hit: [45, 90] });
  EX('hsword', {
    guard: { ab: [45, 55], ff: [37, GA], bf: [20, GA] },
    a_load:{ lean: -4, tw: -2.6, ab: [100, 10], ff: [37, GA], bf: [20, GA] },
    a_hip: { ab: [70, 20], ff: [37, GA], bf: [20, GA] },
    a_hit: { hip: [30, 43.6], lean: 16, ab: [-55, 25], ff: [39, GA], ...HEEL(20.5) },
    a_fol: { hip: [30.3, 44], lean: 18, ab: [-65, 30], ff: [39, GA], ...HEEL(20.5) },
    b_load:{ hip: [30, 44], ab: [-70, 30], ff: [39, GA], bf: [21, GA] },
    b_hip: { ab: [-20, 40], ff: [39, GA], bf: [21, GA] },
    b_hit: { hip: [31, 43], lean: 10, ab: [80, 20], ff: [39.5, GA], ...HEEL(21) },
    b_fol: { hip: [30.6, 42.6], lean: 6, ab: [105, 15], ff: [39.5, GA], ...HEEL(21) },
    rec:   { ab: [40, 55], ff: [39.5, GA], bf: [23, GA] },
    guard2:{ ab: [45, 55] },
  }, { a_load: [150, 70], a_hip: [40], a_hit: [40, 80], b_load: [100], b_hip: [40], b_hit: [40, 90] });
  EX('hgreat', {
    load:  { lean: -6, tw: -3, pt: -1.6 },
    hit:   { hip: [29.5, 45.4], lean: 18, ff: [40, GA], ...HEEL(20) },
    wrap:  { hip: [30.8, 45.8], lean: 21, ff: [40, GA], ...HEEL(20) },
    hold:  { hip: [30.8, 46], lean: 22, ff: [40, GA], ...HEEL(20) },
  }, { load: [280, 160], hip: [50], hit: [45, 110] });
  EX('haxe', {
    a_load:{ lean: -6, tw: -2.8 },
    a_hit: { hip: [28, 45.2], lean: 18, ff: [36, GA], ...HEEL(18.5) },
    a_fol: { hip: [28.4, 45.6], lean: 21, ff: [36, GA], ...HEEL(18.5) },
    b_hold:{ hip: [28.2, 45.6], ff: [36, GA], ...HEEL(18.5) },
    b_hit: { hip: [29, 45], lean: 14, ff: [36.5, GA], bf: [19, GA], fab: 23 },
    b_fol: { hip: [28.6, 44.8], lean: 10, ff: [36.5, GA], bf: [19, GA] },
  }, { a_load: [260, 90], a_hip: [50], a_hit: [45, 100], b_hip: [60], b_hit: [45, 110] });

  // 웨어울프: 할퀴지 않는 팔은 뒤로 크게 젖혀 몸을 비틀고, 들 때 몸을 더 젖히고 할퀼 때 더 깊이 덮침. 뒷발 뒤꿈치를 들고 발 간격을 넓힘
  EX('were', {
    f1up:  { hip: [22, 41.2], lean: 12, hd: -20, af: [225, 25], ab: [-30, 40], ff: [32, 55.2], bf: [15, 55.4] },
    f1hit: { hip: [28, 43], lean: 46, af: [100, 0], ab: [-50, 40], ff: [37, 55.2], bf: [16, 55.8] },
    b1up:  { af: [-45, 40], ab: [225, 25], ff: [37, 55.2], bf: [16.5, 55.4] },
    b1hit: { hip: [31, 43.2], lean: 48, af: [-55, 45], ab: [100, 0], ff: [39, 55.2], bf: [18.5, 55.8] },
    f2up:  { af: [225, 25], ab: [-40, 40], ff: [39, 55.2], bf: [19, 55.4] },
    f2hit: { hip: [33.5, 43.4], lean: 48, af: [98, 0], ab: [-55, 40], ff: [41, 55.2], bf: [20.5, 55.8] },
    both:  { hip: [31, 40.4], lean: 4, hd: -16, af: [232, 20], ab: [228, 20], ff: [41, 55.2], bf: [21, 55.4] },
    rip:   { hip: [35, 44.6], lean: 52, af: [95, 0], ab: [90, 0], ff: [44, 55.2], bf: [23, 55.8] },
    ripH:  { hip: [35.2, 44.9], lean: 52, af: [80, 0], ab: [76, 0], ff: [44, 55.2], bf: [23, 55.8] },
    rec:   { hip: [34, 41], ff: [43, 55.2], bf: [26, 55.4] },
  }, { f1up: [200, 70], f1hit: [45, 70], b1up: [100], b1hit: [40, 70], f2up: [100], f2hit: [40, 70], both: [260, 120], rip: [45, 140] });

  // ======== 동작 사이 잇기 (전환 동작) ========
  // 원칙: 한 동작의 마지막 장이 다음 동작의 첫 장과 같아야 이어 붙여도 튀지 않음. 그래서 전환 동작은 실제 클립의 키 포즈를 그대로 가져다 시작과 끝에 둠
  const SHIFT = (p, dx) => ({ ...p, hip: [p.hip[0] + dx, p.hip[1]], ff: [p.ff[0] + dx, p.ff[1]], bf: [p.bf[0] + dx, p.bf[1]] });
  const IDLE = CLIPS.idle.keys.k0, RUN = CLIPS.run.keys;

  // 17) 달리다 멈추기: 앞발 뒤꿈치로 박고 몸을 뒤로 젖혀 미끄러짐 -> 팔을 앞으로 던져 균형 -> 윗몸이 앞으로 한 번 넘쳤다가 대기 자세로
  {
    const R0 = SHIFT(RUN.k0, -6);
    CLIPS.runstop = {
      type: 'human', name: '달리다 멈추기 (미끄러져 서기)', trail: 'hip', ib: 12,
      keys: {
        r6: SHIFT(RUN.k6, -6), r7: SHIFT(RUN.k7, -6), r0: R0,
        brake: { ...R0, hip: [26.5, 42], lean: -14, cl: -4, hd: -2, pt: 1.5, tw: -1, af: [70, 30], ab: [45, 40], ff: [36, GA], faf: -12, bf: [19, 54.8], fab: 45 },
        slide: { ...R0, hip: [29.5, 43.2], lean: -18, cl: -5, hd: 0, pt: 1.2, tw: -0.8, af: [88, 25], ab: [68, 30], ff: [39.5, GA], faf: -12, bf: [23, GA], fab: 35 },
        catch: { ...IDLE, hip: [29.5, 41.8], lean: 12, cl: 5, hd: -10, pt: 0.6, tw: 0.4, af: [30, 40], ab: [12, 40], ff: [36.5, GA], faf: 23, bf: [25.5, GA], fab: 23 },
        settle:{ ...IDLE, hip: [29, 40.1], lean: -1.5, cl: 0, hd: -3, af: [-4, 14], ab: [-10, 16] },
        idle: IDLE,
      },
      start: ['r6', 70, '달리기', '달리기'],
      segs: [
        ['r7', 1, 70, 'lin', '달리기', '달리기'], ['r0', 1, 70, 'lin', '달리기', '달리기'],
        ['brake', 1, 60, 'out', '제동', '뒤꿈치 박기'], ['slide', 1, 110, 'out', '미끄러짐', '미끄러짐', 40],
        ['catch', 1, 90, 'io', '넘침', '앞으로 넘침'], ['settle', 1, 110, 'io', '자리잡기', '자리잡기'], ['idle', 1, 200, 'io', '대기', '대기'],
      ],
    };
  }

  // 18) 제자리 돌아서기: 살짝 웅크려 예비 -> 몸이 정면을 지나 납작해짐(옆에서 보면 폭이 좁아짐) -> 반대쪽을 보며 몸이 한 번 넘쳤다가 섬
  {
    const L = { ...IDLE, sx: -1 };
    CLIPS.turn = {
      type: 'human', name: '돌아서기 (오른쪽 -> 왼쪽)', trail: 'head', ib: 12,
      keys: {
        idle: IDLE,
        ant:  { ...IDLE, hip: [28.6, 41.4], lean: 7, cl: 2, hd: -10, tw: -0.8, pt: -0.4, af: [-12, 30], ab: [14, 30] },
        m1:   { ...IDLE, hip: [28.8, 41], lean: 2, hd: -2, sx: 0.35, af: [10, 35], ab: [-10, 35], ff: [33.5, 55.4], faf: 30 },
        m2:   { ...IDLE, hip: [28.8, 40.6], lean: 0, hd: 0, sx: -0.4, af: [8, 30], ab: [-8, 30], ff: [33.5, GA] },
        over: { ...L, hip: [28.8, 40.8], lean: 9, cl: 3, hd: -10, af: [24, 30], ab: [-22, 30] },
        set:  { ...L, hip: [28.8, 40.2], lean: 1, hd: -3, af: [0, 14], ab: [-6, 16] },
        left: L,
      },
      start: ['idle', 300, '대기', '대기'],
      segs: [
        ['ant', 1, 110, 'out', '예비', '예비'], ['m1', 1, 60, 'in', '돌기', '돌기'], ['m2', 1, 60, 'lin', '돌기', '돌기'],
        ['over', 1, 80, 'out', '넘침', '넘침'], ['set', 1, 110, 'io', '자리잡기', '자리잡기'], ['left', 1, 400, 'io', '대기', '반대쪽 대기'],
      ],
    };
  }

  // 19) 칼 들어 겨누기와 내리기: 대기(칼을 아래로 늘어뜨림) -> 살짝 앉으며 칼을 뒤로 빼는 예비 -> 위로 크게 휘둘러 넘쳤다가 한손검 3연타의 겨눔 자세로 -> 잠깐 겨눈 뒤 다시 내림
  // 겨눔 자세는 한손검 3연타 첫 장과 같은 포즈라 그대로 이어 붙일 수 있음
  {
    const W = WPN.sword, GD = CLIPS.sword3.keys.guard;
    const LOW = { ...IDLE, W, af: [8, 15], wr: -35 };
    CLIPS.ready = {
      type: 'human', weapon: W, name: '칼 들어 겨누기와 내리기 (대기 <-> 겨눔)', trail: 'weapon_tip', ib: 12,
      keys: {
        low: LOW,
        dip: { ...LOW, hip: [28, 41.8], lean: 8, cl: 2, hd: -8, tw: -1.4, pt: -0.6, af: [-8, 15], wr: 25, ab: [30, 30], bf: [21, 54.8], fab: 40 },
        up:  { ...GD, hip: [25.5, 41.4], lean: 2, cl: 0, hd: -8, tw: 0.4, af: [72, 55], wr: -66, ab: [-30, 40], ff: [34, GA], bf: [17, GA] },
        ovr: { ...GD, hip: [25.2, 42.4], lean: 11, cl: 3, af: [40, 64], wr: -62, ab: [55, 50] },
        guard: GD,
        rel: { ...GD, hip: [26.5, 41.2], lean: 4, cl: 1, hd: -5, af: [15, 30], wr: -30, ab: [10, 25], bf: [21, 54.6], fab: 38 },
        low2: LOW,
      },
      start: ['low', 400, '대기', '칼 내린 대기'],
      segs: [
        ['dip', 1, 130, 'out', '예비', '칼 들기', 30], ['up', 1, 50, 'in', '휘두름', '칼 들기', 0, { sm: 1, k0: 0.95, k1: 0.6 }],
        ['ovr', 1, 70, 'out', '넘침', '칼 들기'], ['guard', 1, 160, 'io', '겨눔', '겨눔', 400],
        ['rel', 1, 150, 'io', '내리기', '칼 내리기'], ['low2', 1, 200, 'out', '대기', '칼 내린 대기', 200],
      ],
    };
  }

  // ======== 피하기, 막기, 맞기, 쓰러지기 ========
  // 20) 뒤로 빠지기(백스텝): 짧게 웅크렸다 앞발로 밀어 뒤로 낮게 뜀. 몸은 계속 앞(적)을 봄. 뒷발 발끝부터 닿고 미끄러지며 멈춤
  // 21) 앞으로 대시 회피: 몸을 거의 눕혀 낮고 길게 미끄러지듯 나감. 팔은 뒤로 젖혀 공기를 가르는 모양, 앞발로 제동
  {
    const A = SHIFT(IDLE, 6), B = SHIFT(IDLE, -6);
    CLIPS.backstep = {
      type: 'human', name: '뒤로 빠지기 (백스텝)', trail: 'hip', ib: 12,
      keys: {
        idle: A,
        ant:  { ...A, hip: [35, 42.4], lean: 10, cl: 3, hd: -8, af: [25, 40], ab: [10, 40] },
        push: { ...A, hip: [32, 41], lean: 14, cl: 3, hd: -10, af: [45, 50], ab: [30, 50], ff: [39.5, 54.6], faf: 40, bf: [27, 55.2], fab: 30 },
        air:  { ...A, hip: [27, 38.4], lean: 12, cl: 3, hd: -8, af: [55, 60], ab: [40, 60], ff: [33, 51], faf: 20, bf: [23, 52], fab: 40 },
        land: { ...A, hip: [23.5, 42.6], lean: 18, cl: 4, hd: -8, af: [40, 50], ab: [-25, 40], ff: [30, GA], faf: 23, bf: [19, 56.2], fab: 38 },
        slide:{ ...A, hip: [22.6, 43], lean: 16, cl: 4, hd: -6, af: [30, 45], ab: [-15, 40], ff: [29.5, GA], bf: [18, GA], fab: 23 },
        rec:  { ...B, hip: [22.8, 40.9], lean: 4 },
        end:  B,
      },
      start: ['idle', 220, '대기', '대기'],
      segs: [
        ['ant', 1, 50, 'out', '예비', '뒤로 빠지기'], ['push', 1, 40, 'in', '밀기', '뒤로 빠지기'],
        ['air', 1, 90, 'out', '공중 (무적)', '뒤로 빠지기'], ['land', 1, 50, 'in', '착지', '뒤로 빠지기'],
        ['slide', 1, 90, 'out', '미끄러짐', '뒤로 빠지기'], ['rec', 1, 140, 'io', '복귀', '복귀'], ['end', 1, 220, 'io', '대기', '대기'],
      ],
    };
  }
  {
    const A = SHIFT(IDLE, -9), B = SHIFT(IDLE, 9);
    CLIPS.dash = {
      type: 'human', name: '앞으로 대시 회피', trail: 'head', ib: 12,
      keys: {
        idle: A,
        ant:  { ...A, hip: [19.6, 42.6], lean: 20, cl: 5, hd: -14, af: [-35, 40], ab: [35, 40] },
        go:   { ...A, hip: [26, 44.2], lean: 52, cl: 6, hd: -44, af: [-70, 10], ab: [-60, 15], ff: [32.5, 54.2], faf: 50, bf: [17, 55.6], fab: 60 },
        glide:{ ...A, hip: [34, 45.2], lean: 58, cl: 6, hd: -50, af: [-82, 5], ab: [-72, 8], ff: [42, 55.4], faf: 10, bf: [23.5, 56], fab: 55 },
        brake:{ ...A, hip: [37, 46], lean: 30, cl: 4, hd: -22, af: [45, 40], ab: [-35, 40], ff: [44.5, GA], faf: -5, bf: [30, 56.2], fab: 38 },
        rec:  { ...B, hip: [37.5, 41.6], lean: 10, cl: 3, hd: -8, af: [15, 25], ab: [-12, 25] },
        end:  B,
      },
      start: ['idle', 220, '대기', '대기'],
      segs: [
        ['ant', 1, 50, 'out', '예비', '대시'], ['go', 1, 40, 'in', '밀기', '대시'], ['glide', 1, 90, 'lin', '미끄러짐 (무적)', '대시'],
        ['brake', 1, 60, 'out', '제동', '대시', 40], ['rec', 1, 150, 'io', '복귀', '복귀'], ['end', 1, 220, 'io', '대기', '대기'],
      ],
    };
  }

  // 22) 칼로 막기 -> 막고 밀려남 -> 쳐내기 -> 반격 찌르기: 막을 때 빈손으로 칼등을 받치고, 맞으면 발이 미끄러지며 머리가 젖혀짐
  {
    const W = WPN.sword, GD = CLIPS.sword3.keys.guard;
    const BL = { ...GD, hip: [25, 43], lean: 4, cl: 1, hd: -6, tw: 1.4, pt: 0.6, af: [70, 75], wr: -28, ab: [78, 55], ff: [34, GA], bf: [16.5, GA] };
    CLIPS.block = {
      type: 'human', weapon: W, name: '칼로 막기, 밀려나기, 쳐내고 반격', trail: 'weapon_tip', ib: 12,
      keys: {
        guard: GD,
        up:   BL,
        imp:  { ...BL, hip: [22.6, 43.6], lean: -6, cl: -3, hd: -16, af: [55, 90], wr: -22, ab: [70, 65], ff: [32, GA], faf: 10, bf: [14.5, 56.2], fab: 38 },
        slid: { ...BL, hip: [21.8, 43.8], lean: 0, cl: 0, hd: -10, af: [62, 82], wr: -26, ab: [74, 60], ff: [31, GA], bf: [14, GA] },
        hold: { ...BL, hip: [22, 43.2], ff: [31, GA], bf: [14, GA] },
        cock: { ...GD, hip: [22, 43.4], lean: 2, cl: 0, hd: -8, tw: -1.2, pt: -0.6, af: [-30, 120], wr: -20, ab: [60, 40], ff: [31, GA], bf: [14, GA] },
        parry:{ ...GD, hip: [22.4, 42], lean: -10, cl: -4, hd: -12, tw: -1.6, pt: -0.8, af: [150, 20], wr: -60, ab: [-40, 40], ff: [31, GA], bf: [14, GA] },
        thr:  { ...GD, hip: [29, 44.4], lean: 24, cl: 6, hd: -2, tw: 2.6, pt: 1.4, af: [95, 0], wr: -5, ab: [-70, 25], ff: [38.5, GA], bf: [16, 56.2], fab: 38 },
        fol:  { ...GD, hip: [29.4, 44.8], lean: 27, cl: 6, hd: -1, tw: 2.8, pt: 1.4, af: [97, 0], wr: -6, ab: [-78, 25], ff: [38.5, GA], bf: [16, 56.2], fab: 38 },
        rec:  { ...GD, hip: [27, 42.6], lean: 12, ff: [36, GA], bf: [19, GA] },
        end:  GD,
      },
      start: ['guard', 220, '겨눔', '겨눔'],
      segs: [
        ['up', 1, 60, 'out', '막기', '막기', 120], ['imp', 1, 40, 'lin', '막고 맞음', '막기', 60, { shake: 1 }],
        ['slid', 1, 90, 'out', '밀려남', '막기'], ['hold', 1, 140, 'io', '막기', '막기'],
        ['parry', 1, 40, 'in', '쳐내기', '쳐내고 반격', 60, { sm: 1, k0: 0.9, k1: 0.5 }],
        ['cock', 1, 70, 'io', '반격 준비', '쳐내고 반격'], ['thr', 1, 40, 'in', '반격', '쳐내고 반격', 60, { sm: 1, thrust: 1 }], ['fol', 1, 100, 'out', '끝자세', '쳐내고 반격'],
        ['rec', 1, 150, 'io', '복귀', '복귀'], ['end', 1, 200, 'io', '겨눔', '겨눔'],
      ],
    };
  }

  // 23) 약하게 맞기 -> 세게 맞고 밀려나기: 맞는 장은 사이 장 없이 바로 꺾인 자세(0ms 섞기), 짧게 멈춘 뒤 천천히 풀림
  {
    const A = SHIFT(IDLE, 7), B = SHIFT(IDLE, -6);
    CLIPS.hurt = {
      type: 'human', name: '약하게 맞기, 세게 맞고 밀려나기', trail: 'head', ib: 12,
      keys: {
        idle: A,
        l_hit:{ ...A, hip: [35, 40.6], lean: -8, cl: -8, hd: -20, tw: -1, af: [-25, 30], ab: [25, 30] },
        l_ov: { ...A, hip: [35.6, 40.8], lean: 6, cl: 3, hd: 2, af: [10, 20], ab: [0, 20] },
        idle2: A,
        h_hit:{ ...A, hip: [34.4, 40.4], lean: -24, cl: -12, hd: -20, tw: -1.4, af: [70, 20], ab: [85, 20], ff: [41, GA], faf: 10, bf: [30, 55.6], fab: 40 },
        h_kb: { ...A, hip: [28, 42.4], lean: -16, cl: -8, hd: -10, af: [55, 25], ab: [70, 25], ff: [35, GA], faf: -10, bf: [22, 56.2], fab: 40 },
        step: { ...A, hip: [25.5, 42.2], lean: 6, cl: 4, hd: 4, af: [20, 30], ab: [30, 30], ff: [33.5, GA], bf: [17, 53.8], fab: 30 },
        catch:{ ...A, hip: [24.6, 43.2], lean: 14, cl: 6, hd: 6, af: [10, 20], ab: [5, 20], ff: [33, GA], bf: [17.5, GA], fab: 23 },
        rec:  { ...B, hip: [22.8, 41], lean: 5 },
        end:  B,
      },
      start: ['idle', 200, '대기', '대기'],
      segs: [
        ['l_hit', 1, 30, 'lin', '맞음', '약하게 맞기', 60, { shake: 1 }], ['l_ov', 1, 100, 'out', '풀림', '약하게 맞기'], ['idle2', 1, 160, 'io', '대기', '대기', 140],
        ['h_hit', 1, 30, 'lin', '맞음', '세게 맞기', 90, { shake: 2 }], ['h_kb', 1, 90, 'out', '밀려남', '세게 맞기'],
        ['step', 1, 90, 'io', '비틀거림', '세게 맞기'], ['catch', 1, 110, 'out', '버팀', '세게 맞기'], ['rec', 1, 160, 'io', '복귀', '복귀'], ['end', 1, 220, 'io', '대기', '대기'],
      ],
    };
  }

  // 24) 날아가 쓰러졌다 일어나기: 세게 맞아 뜬 채 등으로 떨어지고 한 번 튀었다가 누움 -> 상체를 일으켜 앉음 -> 한쪽 무릎 꿇기 -> 일어섬
  {
    const A = SHIFT(IDLE, 8), B = SHIFT(IDLE, -4);
    CLIPS.getup = {
      type: 'human', name: '날아가 쓰러졌다 일어나기', trail: 'head', ib: 12,
      keys: {
        idle: A,
        hit:  { ...A, hip: [36, 39.4], lean: -30, cl: -12, hd: -18, af: [70, 20], ab: [90, 20], ff: [42, 55.4], faf: 0, bf: [31.5, 54.8], fab: 30 },
        air:  { ...A, hip: [29, 39.5], lean: -62, cl: -8, hd: -4, af: [120, 30], ab: [140, 30], ff: [38, 44], faf: -30, bf: [37, 48], fab: -20 },
        crash:{ ...A, hip: [26, 54.4], lean: -88, cl: 0, hd: 14, af: [175, 10], ab: [165, 10], ff: [41, 52], faf: -40, bf: [39, 54], fab: -20 },
        boun: { ...A, hip: [26, 52.6], lean: -82, cl: 0, hd: 0, af: [160, 20], ab: [150, 20], ff: [42, 50.5], faf: -50, bf: [40, 52.5], fab: -30 },
        lie:  { ...A, hip: [26, 55], lean: -88, cl: 0, hd: -4, af: [178, 5], ab: [170, 5], ff: [43, 55.6], faf: -70, bf: [41.5, 56], fab: -60 },
        sit:  { ...A, hip: [25.5, 54.6], lean: -20, cl: 8, hd: 6, af: [-40, 10], ab: [-55, 10], ff: [33, GA], faf: 10, bf: [31, 56.4], fab: -20 },
        kneel:{ ...A, hip: [26, 49.4], lean: 22, cl: 6, hd: -10, af: [30, 30], ab: [55, 40], ff: [33.5, GA], faf: 23, bf: [18.5, 56.4], fab: 178 },
        rise: { ...B, hip: [26.5, 43.5], lean: 14, cl: 4, hd: -8, af: [20, 30], ab: [10, 30], ff: [33, GA], bf: [22, GA] },
        end:  B,
      },
      start: ['idle', 200, '대기', '대기'],
      segs: [
        ['hit', 1, 30, 'lin', '맞음', '날아감', 70, { shake: 2 }], ['air', 1, 90, 'out', '공중', '날아감'], ['crash', 1, 50, 'in', '바닥 충돌', '날아감', 30, { shake: 2 }],
        ['boun', 1, 60, 'out', '튕김', '날아감'], ['lie', 1, 90, 'in', '누움', '누움', 400],
        ['sit', 1, 160, 'io', '일어나기', '일어나기'], ['kneel', 1, 150, 'io', '일어나기', '일어나기', 60], ['rise', 1, 140, 'out', '일어나기', '일어나기'], ['end', 1, 220, 'io', '대기', '대기'],
      ],
    };
  }

  // 25) 앞으로 무너지는 죽음: 맞고 젖혀짐 -> 힘이 빠져 고개와 팔이 늘어짐 -> 무릎이 꺾여 꿇음 -> 앞으로 고꾸라져 엎드림 -> 한 번 튀고 멈춤
  {
    const A = SHIFT(IDLE, -2);
    CLIPS.death = {
      type: 'human', name: '앞으로 무너지는 죽음', trail: 'head', ib: 12,
      keys: {
        idle: A,
        hit:  { ...A, hip: [26, 40.4], lean: -16, cl: -10, hd: -18, af: [-30, 30], ab: [35, 30] },
        sag:  { ...A, hip: [27.4, 43.4], lean: 10, cl: 10, hd: 22, af: [0, 5], ab: [-4, 5] },
        knee: { ...A, hip: [28, 49.4], lean: 16, cl: 12, hd: 24, af: [-6, 4], ab: [-10, 4], ff: [35, GA], faf: 23, bf: [19.5, 56.4], fab: 178 },
        tip:  { ...A, hip: [29.5, 50.4], lean: 58, cl: 10, hd: 20, af: [20, 10], ab: [10, 10], ff: [34, GA], bf: [19.5, 56.4], fab: 178 },
        fall: { ...A, hip: [27.5, 54.6], lean: 88, cl: 0, hd: -6, af: [160, 15], ab: [150, 15], ff: [11, 55.2], faf: 150, bf: [9.5, 55.6], fab: 160 },
        boun: { ...A, hip: [27.6, 53.2], lean: 84, cl: 0, hd: -14, af: [150, 20], ab: [140, 20], ff: [11.5, 54.4], faf: 140, bf: [10, 55], fab: 150 },
        still:{ ...A, hip: [27.6, 54.8], lean: 89, cl: 0, hd: -4, af: [165, 5], ab: [155, 5], ff: [11, 55.4], faf: 155, bf: [9.5, 55.8], fab: 165 },
      },
      start: ['idle', 200, '대기', '대기'],
      segs: [
        ['hit', 1, 30, 'lin', '맞음', '맞음', 80, { shake: 2 }], ['sag', 1, 200, 'io', '힘 빠짐', '무너짐', 80],
        ['knee', 1, 120, 'in', '무릎 꺾임', '무너짐', 60], ['tip', 1, 110, 'in', '고꾸라짐', '무너짐'], ['fall', 1, 50, 'in', '바닥 충돌', '무너짐', 20, { shake: 1 }],
        ['boun', 1, 60, 'out', '튕김', '무너짐'], ['still', 1, 120, 'in', '멈춤', '멈춤', 700],
      ],
    };
  }

  // ======== 5연타 ========
  // 26) 맨손 5연타: 잽 -> 스트레이트 -> 훅 -> 어퍼컷 -> 돌려차기 (Slynyrd 53: 안 쓰는 팔은 당기고, 돌려차기는 무릎 들기 -> 튕기기 -> 뻗기 -> 맞음 -> 따라가기 -> 회복 -> 넘침)
  {
    const G = { hip: [27, 41.6], lean: 6, cl: 2, hd: -6, tw: 0.2, pt: 0.2, af: [45, 125], ab: [55, 125], ff: [34.5, GA], faf: 23, bf: [18.5, GA], fab: 23 };
    const FS = { sm: 1, ja: 'elbow_front', jb: 'hand_front', ext: 1.5, k0: 0.55, k1: 0.15 }, BS = { ...FS, ja: 'elbow_back', jb: 'hand_back' };
    const KS = { sm: 1, ja: 'knee_front', jb: 'toe_front', ext: 1, k0: 0.45, k1: 0.05 };
    CLIPS.fist5 = {
      type: 'human', name: '맨손 5연타 (잽, 스트레이트, 훅, 어퍼컷, 돌려차기)', trail: 'hand_front', ib: 12,
      keys: {
        guard: G,
        jab:   { ...G, hip: [28.2, 41.8], lean: 10, cl: 3, hd: -8, tw: 2.4, pt: 0.6, af: [92, 0], ab: [50, 130], ff: [36, GA] },
        jabR:  { ...G, hip: [27.6, 41.7], ff: [36, GA] },
        crs:   { ...G, hip: [30.5, 42.2], lean: 14, cl: 4, hd: -10, tw: -2.8, pt: -1.4, af: [20, 135], ab: [92, 0], ff: [37, GA], bf: [20, 56.2], fab: 38 },
        crsR:  { ...G, hip: [29.6, 42], tw: -0.6, ff: [37, GA], bf: [20.5, GA] },
        hk_ld: { ...G, hip: [29.4, 42.6], lean: 4, cl: 0, hd: -6, tw: -2, pt: -1, af: [60, 110], ab: [55, 125], ff: [37, GA], bf: [20.5, GA] },
        hook:  { ...G, hip: [31, 42.8], lean: 16, cl: 5, hd: -8, tw: 3, pt: 1.6, af: [88, 85], ab: [-20, 120], ff: [37.5, GA], faf: 10, bf: [21, GA] },
        up_ld: { ...G, hip: [30, 45.4], lean: 20, cl: 4, hd: -10, tw: -1.4, pt: -0.8, af: [50, 125], ab: [10, 110], ff: [37.5, GA], bf: [21, GA] },
        upc:   { ...G, hip: [31.5, 40.2], lean: -6, cl: -4, hd: -16, tw: -2.8, pt: -1.4, af: [-10, 120], ab: [150, 40], ff: [38, GA], bf: [22.5, 56.2], fab: 40 },
        upR:   { ...G, hip: [31, 41.2], lean: 2, cl: 0, hd: -10, af: [30, 125], ab: [80, 110], ff: [38, GA], bf: [22.5, GA] },
        k_ld:  { ...G, hip: [30, 39.8], lean: 2, cl: 1, hd: -6, af: [30, 120], ab: [40, 120], ff: [34.5, 47], faf: 60, bf: [26, GA] },
        k_sp:  { ...G, hip: [30.4, 38.6], lean: -8, cl: -2, hd: -4, tw: 1, pt: 1.5, af: [10, 110], ab: [20, 120], ff: [36, 43.5], faf: 40, bf: [27, GA], fab: 40 },
        k_hit: { ...G, hip: [30.8, 39.2], lean: -30, cl: -6, hd: 8, tw: 2.4, pt: 2.4, af: [105, 15], ab: [-40, 60], ff: [47.5, 37], faf: -15, bf: [27.5, GA], fab: 40 },
        k_fol: { ...G, hip: [30.6, 39.4], lean: -28, cl: -6, hd: 8, tw: 2.2, pt: 2.2, af: [100, 20], ab: [-35, 60], ff: [46, 39.5], faf: 10, bf: [27.5, GA], fab: 40 },
        k_rec: { ...G, hip: [29.5, 41.4], lean: 4, cl: 1, hd: -6, af: [40, 120], ab: [50, 120], ff: [33.5, 52.5], faf: 40, bf: [27.5, GA], fab: 23 },
        over:  { ...G, hip: [27.6, 41.4], ff: [35.5, GA], bf: [19.5, GA] },
        end:   { ...G, hip: [28.6, 41.6], ff: [36, GA], bf: [20, GA] },
      },
      start: ['guard', 200, '겨눔', '겨눔'],
      segs: [
        ['jab', 1, 40, 'out', '맞음', '1 잽', 60], ['jabR', 1, 70, 'io', '회수', '1 잽'],
        ['crs', 1, 40, 'out', '맞음', '2 스트레이트', 70], ['crsR', 1, 80, 'io', '회수', '2 스트레이트'],
        ['hk_ld', 1, 60, 'out', '예비', '3 훅'], ['hook', 1, 40, 'in', '맞음', '3 훅', 80, FS],
        ['up_ld', 1, 90, 'io', '예비', '4 어퍼컷', 30], ['upc', 1, 40, 'in', '맞음', '4 어퍼컷', 90, { ...BS, shake: 1 }], ['upR', 1, 90, 'io', '회수', '4 어퍼컷'],
        ['k_ld', 1, 80, 'out', '예비', '5 돌려차기'], ['k_sp', 1, 60, 'io', '예비', '5 돌려차기'],
        ['k_hit', 1, 40, 'in', '맞음', '5 돌려차기', 130, { ...KS, shake: 2 }], ['k_fol', 1, 80, 'out', '끝자세', '5 돌려차기'],
        ['k_rec', 1, 110, 'io', '복귀', '복귀'], ['over', 1, 80, 'out', '복귀', '복귀'], ['end', 1, 160, 'io', '겨눔', '겨눔'],
      ],
    };
  }

  // 27) 단검 5연타: 빠른 내려베기 -> 되돌려 올려베기 -> 찌르기 -> 빈손 주먹 -> 뛰어올라 내려꽂기
  // 단검은 짧고 가벼워 예비가 짧고 휘두름도 한 장. 대신 몸 비틀기와 빈손을 크게 써서 박자를 만듦
  {
    const W = WPN.dagger;
    const G = { W, hip: [26, 42.4], lean: 12, cl: 3, hd: -8, tw: 0.8, pt: 0.4, af: [40, 70], wr: -55, ab: [50, 60], ff: [34, GA], faf: 23, bf: [18, GA], fab: 23 };
    const SD = { sm: 1, k0: 0.6, k1: 0.15 };
    CLIPS.dagger5 = {
      type: 'human', weapon: W, name: '단검 5연타 (내려베기, 올려베기, 찌르기, 빈손 주먹, 뛰어올라 내려꽂기)', trail: 'weapon_tip', ib: 12,
      keys: {
        guard: G,
        a_up:  { ...G, hip: [25.4, 42], lean: 2, cl: 0, hd: -10, tw: -1.6, pt: -0.6, af: [160, 40], wr: -70, ab: [80, 20] },
        a_hit: { ...G, hip: [28.6, 43.4], lean: 24, cl: 6, hd: -4, tw: 2.4, pt: 1.2, af: [80, 5], wr: -10, ab: [-50, 30], ff: [36.5, GA], bf: [19, 56.2], fab: 38 },
        b_ld:  { ...G, hip: [28.8, 43.8], lean: 20, cl: 5, hd: -4, tw: 2, pt: 1, af: [15, 40], wr: 30, ab: [-30, 40], ff: [36.5, GA], bf: [19.5, GA] },
        b_hit: { ...G, hip: [30, 42], lean: -4, cl: -3, hd: -14, tw: -1.6, pt: -0.8, af: [140, 10], wr: -20, ab: [60, 30], ff: [37, GA], bf: [20, 56.2], fab: 38 },
        c_ld:  { ...G, hip: [29, 42.8], lean: 6, cl: 1, hd: -8, tw: -1.6, pt: -0.8, af: [-30, 120], wr: -18, ab: [70, 30], ff: [37, GA], bf: [20.5, GA] },
        c_hit: { ...G, hip: [32.5, 43.6], lean: 22, cl: 5, hd: -4, tw: 2.8, pt: 1.4, af: [94, 0], wr: -3, ab: [-65, 25], ff: [40.5, GA], bf: [21.5, 56.2], fab: 38 },
        d_hit: { ...G, hip: [33.4, 43.2], lean: 16, cl: 4, hd: -6, tw: -2.8, pt: -1.4, af: [-25, 115], wr: -20, ab: [94, 0], ff: [41, GA], bf: [23, 56.2], fab: 38 },
        e_ld:  { ...G, hip: [32.5, 46.4], lean: 26, cl: 6, hd: -12, tw: -1, pt: -0.4, af: [-20, 60], wr: -30, ab: [-40, 40], ff: [40.5, GA], bf: [24, 56.2], fab: 40 },
        e_air: { ...G, hip: [35, 33.5], lean: -8, cl: -3, hd: -4, tw: -1.4, pt: -0.4, af: [175, 30], wr: -80, ab: [-60, 40], ff: [40, 48], faf: 30, bf: [30, 47.5], fab: 60 },
        e_hit: { ...G, hip: [39.5, 47.4], lean: 34, cl: 8, hd: 2, tw: 1.6, pt: 1, af: [75, 0], wr: 75, ab: [-80, 30], ff: [45, GA], bf: [28.5, 56.2], fab: 40 },
        e_set: { ...G, hip: [39.7, 47.8], lean: 36, cl: 8, hd: 3, tw: 1.6, pt: 1, af: [72, 0], wr: 78, ab: [-82, 30], ff: [45, GA], bf: [28.5, 56.2], fab: 40 },
        rec:   { ...G, hip: [37, 43.6], lean: 14, ff: [43.5, GA], bf: [27.5, GA] },
        end:   { ...G, hip: [36, 42.4], ff: [44, GA], bf: [28, GA] },
      },
      start: ['guard', 180, '겨눔', '겨눔'],
      segs: [
        ['a_up', 1, 80, 'out', '예비', '1 내려베기'], ['a_hit', 1, 40, 'in', '맞음', '1 내려베기', 50, SD],
        ['b_ld', 1, 50, 'io', '예비', '2 올려베기'], ['b_hit', 1, 40, 'in', '맞음', '2 올려베기', 50, SD],
        ['c_ld', 1, 60, 'io', '예비', '3 찌르기'], ['c_hit', 1, 40, 'in', '맞음', '3 찌르기', 50, { sm: 1, thrust: 1 }],
        ['d_hit', 1, 40, 'out', '맞음', '4 빈손 주먹', 60],
        ['e_ld', 1, 100, 'io', '예비', '5 뛰어올라 내려꽂기', 30], ['e_air', 1, 90, 'out', '공중', '5 뛰어올라 내려꽂기', 50],
        ['e_hit', 1, 40, 'in', '맞음', '5 뛰어올라 내려꽂기', 120, { ...SD, shake: 2 }], ['e_set', 1, 120, 'out', '끝자세', '5 뛰어올라 내려꽂기'],
        ['rec', 1, 150, 'io', '복귀', '복귀'], ['end', 1, 180, 'io', '겨눔', '겨눔'],
      ],
    };
  }

  // 28) 달리며 베기: 달리기 두 장 -> 마지막 걸음에서 몸을 낮추며 칼을 뒤로 -> 앞으로 미끄러지며 크게 가로베기 -> 미끄러져 서서 겨눔
  {
    const W = WPN.sword, GD = CLIPS.sword3.keys.guard, D = -12;
    const RW = k => ({ ...SHIFT(RUN[k], D), W, wr: -40 });
    CLIPS.runslash = {
      type: 'human', weapon: W, name: '달리며 베기', trail: 'weapon_tip', ib: 12,
      keys: {
        r0: RW('k0'), r1: RW('k1'), r2: RW('k2'), r3: RW('k3'),
        load: { ...GD, hip: [24, 44.6], lean: 26, cl: 6, hd: -16, tw: -2.4, pt: -1.2, af: [-60, 40], wr: 30, ab: [60, 30], ff: [31, GA], faf: 23, bf: [14, 55.4], fab: 50 },
        hit:  { ...GD, hip: [32, 45.4], lean: 30, cl: 6, hd: -10, tw: 2.8, pt: 1.6, af: [96, 0], wr: -8, ab: [-70, 30], ff: [41, GA], faf: -5, bf: [21, 56.2], fab: 45 },
        slide:{ ...GD, hip: [36, 45.8], lean: 26, cl: 6, hd: -8, tw: 2.6, pt: 1.4, af: [70, 0], wr: -15, ab: [-60, 35], ff: [44, GA], faf: -5, bf: [24, 56.2], fab: 40 },
        rec:  { ...GD, hip: [36, 43], lean: 12, ff: [44, GA], bf: [27, GA] },
        end:  SHIFT(GD, 10.5),
      },
      start: ['r0', 70, '달리기', '달리기'],
      segs: [
        ['r1', 1, 70, 'lin', '달리기', '달리기'], ['r2', 1, 70, 'lin', '달리기', '달리기'], ['r3', 1, 70, 'lin', '달리기', '달리기'],
        ['load', 1, 60, 'out', '예비', '베기'], ['hit', 1, 40, 'in', '맞음', '베기', 80, { sm: 1, k0: 0.9, k1: 0.3, shake: 1 }],
        ['slide', 1, 120, 'out', '미끄러짐', '베기'], ['rec', 1, 140, 'io', '복귀', '복귀'], ['end', 1, 180, 'io', '겨눔', '겨눔'],
      ],
    };
  }

  // ======== 활, 모아 베기, 점프 베기 ========
  // 29) 활 쏘기: 활 들기 -> 시위 걸기 -> 당기기(당기는 팔꿈치는 화살과 일직선으로 뒤로) -> 겨누기(조금 떨림) -> 놓기(시위가 튕기고 당기던 손이 뒤로 빠짐) -> 따라가기(활 팔은 그대로) -> 내리기
  {
    const W = WPN.bow;
    const R = { W, hip: [24, 40.6], lean: 2, cl: 1, hd: -4, tw: 0, pt: 0, af: [12, 12], aim: 70, nock: 0, twang: 0, hb: [2, 12], asb: 1, ff: [31, GA], faf: 23, bf: [18, GA], fab: 23 };
    const D = { ...R, hip: [24, 41.4], lean: -3, cl: -1, hd: -2, tw: 2, pt: 0.8, af: [90, 0], aim: 0, nock: 1, hb: [1, 1], asb: -1, ff: [32, GA], bf: [17, GA] };
    CLIPS.bow = {
      type: 'human', weapon: W, name: '활 쏘기 (들기, 당기기, 겨누기, 놓기, 따라가기)', trail: 'hand_back', ib: 12,
      keys: {
        rest: R,
        lift: { ...R, hip: [24, 41], lean: 4, af: [60, 30], aim: -10, nock: 1, hb: [9, 5], asb: 1, tw: 0.8 },
        draw: D,
        aimA: { ...D, hip: [24, 41.6], aim: -0.6 },
        aimB: { ...D, hip: [24.1, 41.5], aim: 0.4 },
        rel:  { ...D, nock: 0, twang: 2, hb: [-4, 0.5], af: [88, 0], aim: -5, hd: -4, arrow: [52, 31] },
        fol:  { ...D, nock: 0, twang: -0.6, hb: [-5, 1.5], af: [90, 0], aim: -2, arrow: [74, 31] },
        low:  { ...R, hip: [24, 41], lean: 3, af: [40, 25], aim: 30, nock: 0, hb: [4, 9], asb: 1, arrow: [80, 31] },
        rest2: { ...R, arrow: [80, 31] },
      },
      start: ['rest', 260, '대기', '대기'],
      segs: [
        ['lift', 1, 140, 'io', '활 들기', '활 들기'], ['draw', 1, 180, 'io', '당기기', '당기기'],
        ['aimA', 1, 150, 'lin', '겨누기', '겨누기'], ['aimB', 1, 150, 'lin', '겨누기', '겨누기'], ['aimA', 1, 150, 'lin', '겨누기', '겨누기'],
        ['rel', 1, 30, 'lin', '놓기', '놓기', 60, { shake: 1 }], ['fol', 1, 120, 'out', '따라가기', '놓기', 200],
        ['low', 1, 200, 'io', '내리기', '내리기'], ['rest2', 1, 200, 'io', '대기', '대기'],
      ],
    };
  }

  // 30) 대검 모아 베기: 칼을 뒤로 낮게 빼고 웅크려 힘 모으기(단계마다 더 낮아지고 떨림) -> 한 걸음 크게 내딛으며 아래에서 위로 크게 올려베기 -> 오래 멈춤
  {
    const G0 = CLIPS.great3.keys.guard, G = SHIFT(G0, 5);
    CLIPS.charge = {
      type: 'human', weapon: G0.W, name: '대검 모아 베기 (힘 모으기 2단계)', trail: 'weapon_tip', ib: 12,
      keys: {
        guard: G,
        load:  { ...G, hip: [28, 44.5], lean: 22, cl: 5, hd: -14, tw: -2.6, pt: -1.6, af: [-50, 30], wr: 50, ff: [36, GA], bf: [19, GA] },
        l1a:   { ...G, hip: [28.2, 45.4], lean: 24, cl: 6, hd: -15, tw: -2.8, pt: -1.6, af: [-52, 28], wr: 52, ff: [36.5, GA], bf: [18.5, GA] },
        l1b:   { ...G, hip: [27.8, 45.2], lean: 24, cl: 6, hd: -15, tw: -2.8, pt: -1.6, af: [-51, 29], wr: 51, ff: [36.5, GA], bf: [18.5, GA] },
        l2a:   { ...G, hip: [28.2, 46.6], lean: 27, cl: 7, hd: -17, tw: -3, pt: -1.8, af: [-56, 26], wr: 56, ff: [37, GA], bf: [18, GA] },
        l2b:   { ...G, hip: [27.8, 46.4], lean: 27, cl: 7, hd: -17, tw: -3, pt: -1.8, af: [-55, 27], wr: 55, ff: [37, GA], bf: [18, GA] },
        go:    { ...G, hip: [32, 45], lean: 14, cl: 3, hd: -10, tw: 0.4, pt: 0.4, af: [60, 10], wr: -10, ff: [41, GA], bf: [20, 56.2], fab: 38 },
        hit:   { ...G, hip: [36, 41.4], lean: -10, cl: -4, hd: -16, tw: 3, pt: 1.8, af: [150, 10], wr: -30, ff: [44, GA], bf: [23, 56], fab: 45 },
        fol:   { ...G, hip: [36.2, 41.2], lean: -13, cl: -5, hd: -17, tw: 3.2, pt: 1.8, af: [162, 12], wr: -40, ff: [44, GA], bf: [23, 56], fab: 45 },
        rec:   { ...G, hip: [35, 43.4], lean: 10, ff: [43, GA], bf: [26, GA] },
        end:   SHIFT(G0, 15.5),
      },
      start: ['guard', 220, '겨눔', '겨눔'],
      segs: [
        ['load', 1, 180, 'io', '예비', '힘 모으기'],
        ['l1a', 1, 90, 'lin', '힘 모으기 1단계', '힘 모으기', 0, { shake: 1 }], ['l1b', 1, 90, 'lin', '힘 모으기 1단계', '힘 모으기', 0, { shake: 1 }],
        ['l2a', 1, 90, 'lin', '힘 모으기 2단계', '힘 모으기', 0, { shake: 1 }], ['l2b', 1, 90, 'lin', '힘 모으기 2단계', '힘 모으기', 0, { shake: 1 }],
        ['l2a', 1, 90, 'lin', '힘 모으기 2단계', '힘 모으기', 0, { shake: 1 }],
        ['go', 1, 40, 'in', '휘두름', '올려베기', 0, { sm: 1, from: 0.3 }], ['hit', 1, 40, 'lin', '맞음', '올려베기', 200, { sm: 1, shake: 3 }],
        ['fol', 1, 160, 'out', '끝자세', '올려베기'], ['rec', 1, 200, 'io', '복귀', '복귀'], ['end', 1, 220, 'io', '겨눔', '겨눔'],
      ],
    };
  }

  // 31) 점프 베기: 웅크림 -> 뛰어오르며 올려베기 -> 꼭대기에서 칼을 다시 들기 -> 떨어지며 내려베기 -> 착지
  {
    const W = WPN.sword, GD = CLIPS.sword3.keys.guard;
    CLIPS.jumpslash = {
      type: 'human', weapon: W, name: '점프 베기 (올려베기, 내려베기, 착지)', trail: 'weapon_tip', ib: 12,
      keys: {
        guard: GD,
        crouch:{ ...GD, hip: [25, 45.6], lean: 16, cl: 4, hd: -10, tw: -1, pt: -0.6, af: [10, 40], wr: -10, ab: [-30, 40], ff: [33.5, GA], bf: [17, GA] },
        take:  { ...GD, hip: [27, 39.5], lean: 6, cl: 2, hd: -8, af: [-20, 40], wr: 30, ab: [40, 40], ff: [32.5, 54.5], faf: 50, bf: [19, 55.6], fab: 60 },
        up:    { ...GD, hip: [30, 34], lean: -8, cl: -3, hd: -12, tw: 2, pt: 1, af: [140, 10], wr: -20, ab: [-45, 40], ff: [36, 46], faf: 40, bf: [25, 47.5], fab: 60 },
        apex:  { ...GD, hip: [31, 33], lean: -6, cl: -2, hd: -8, tw: -1.4, pt: -0.6, af: [170, 30], wr: -70, ab: [60, 30], ff: [37, 45], faf: 30, bf: [26, 46.5], fab: 60 },
        down:  { ...GD, hip: [34, 36], lean: 26, cl: 6, hd: -4, tw: 2.4, pt: 1.2, af: [85, 0], wr: 8, ab: [-60, 30], ff: [40, 47], faf: 40, bf: [28.5, 48.5], fab: 60 },
        fall:  { ...GD, hip: [36, 41], lean: 18, cl: 4, hd: -6, af: [70, 5], wr: 0, ab: [-40, 35], ff: [42.5, 52.5], faf: 30, bf: [30.5, 53.5], fab: 50 },
        land:  { ...GD, hip: [37, 46.8], lean: 26, cl: 6, hd: -2, af: [72, 8], wr: -5, ab: [-50, 35], ff: [43.5, GA], bf: [29.5, 56.2], fab: 38 },
        rec:   { ...GD, hip: [36.5, 43.4], lean: 12, ff: [44, GA], bf: [27.5, GA] },
        end:   SHIFT(GD, 11),
      },
      start: ['guard', 200, '겨눔', '겨눔'],
      segs: [
        ['crouch', 1, 90, 'out', '예비', '뛰어오르기'], ['take', 1, 40, 'in', '뛰어오르기', '뛰어오르기'],
        ['up', 1, 40, 'out', '맞음', '1 올려베기', 50, { sm: 1, k0: 0.9, k1: 0.4 }], ['apex', 1, 100, 'out', '꼭대기', '2 내려베기', 40],
        ['down', 1, 40, 'in', '맞음', '2 내려베기', 60, { sm: 1, shake: 1 }], ['fall', 1, 70, 'in', '떨어짐', '착지'],
        ['land', 1, 40, 'in', '착지', '착지', 90, { shake: 1 }], ['rec', 1, 160, 'io', '복귀', '복귀'], ['end', 1, 200, 'io', '겨눔', '겨눔'],
      ],
    };
  }

  // ======== 사람 모양 괴물 걷기 ========
  // 32) 거인 걷기: 무거운 걸음. 발이 닿은 직후 골반이 크게 내려앉고(2px) 천천히 올라옴. 윗몸은 앞으로 숙이고, 팔은 작게 늦게 흔들리고, 머리는 두 장 늦게 끄덕임. 디딜 때마다 화면이 1px 흔들림
  {
    const o = { base: 21, S: 7.5, duty: 0.62, strike: 0.12, heel: 0.6, faStrike: -6, faOff: 40, path: (b, S) => [[b - 3, 54, 28], [b + 3, 54.3, 6]] };
    const PH = ['쿵 디딤', '내려앉기', '지나가기', '밀어내기'];
    const drop = t => { const u = frac(t * 2 - 0.06); return u < 0.2 ? Math.sin(u / 0.2 * Math.PI / 2) : Math.cos((u - 0.2) / 0.8 * Math.PI / 2) ** 1.3; };
    CLIPS.giantwalk = {
      type: 'human', creature: 'giant', name: '거인 걷기 (무거운 걸음, 제자리 한 사이클)', trail: 'hip', loop: true,
      ...cyc(8, 160, t => {
        const n = legCycle(t, o), f = legCycle(t - 0.5, o), d = drop(t), dh = drop(t - 0.12);
        const ua = -14 * Math.cos(TAU * (t - 0.2));
        return { S: 1.35, AS: 1.2, hip: [21, 34.8 + 2 * d], lean: 13 + 2 * dh, cl: 6 + 1.5 * dh, hd: -15 + 4 * dh,
          pt: 1 * Math.cos(TAU * t), tw: -1.4 * Math.cos(TAU * (t - 0.08)),
          af: [8 + ua, 22 + Math.max(0, ua) * 0.6], ab: [8 - ua, 22 + Math.max(0, -ua) * 0.6], ff: n.a, faf: n.fa, bf: f.a, fab: f.fa };
      }, i => PH[i % 4], i => i < 4 ? '주황 발 디딤' : '파랑 발 디딤'),
    };
    CLIPS.giantwalk.segs[3][7] = { shake: 1 };
  }
  // 33) 웨어울프 살금살금 걷기: 웅크리고 발끝으로 걸음. 위아래 출렁임이 작고, 팔은 몸 가까이에서 작게, 머리가 먼저 두리번거림
  {
    const o = { base: 26, S: 6, duty: 0.6, strike: 0.15, heel: 0.55, faStrike: 20, faOff: 60, path: (b, S) => [[b - 3, 53.5, 50], [b + 3, 53.8, 40]] };
    const PH = ['디딤', '받아내기', '지나가기', '밀어내기'];
    CLIPS.werewalk = {
      type: 'human', creature: 'were', name: '웨어울프 살금살금 걷기 (제자리 한 사이클)', trail: 'head', loop: true, tail: true,
      ...cyc(8, 110, t => {
        const n = legCycle(t, o), f = legCycle(t - 0.5, o), c = Math.cos(4 * Math.PI * (t - 0.05));
        const ua = -12 * Math.cos(TAU * (t - 0.1));
        const tip = q => { const fa = Math.max(q.fa, 45); return [q.a[0], Math.min(q.a[1], GROUND - 0.2 - HL.foot * 1.08 * Math.sin(R(fa)))]; };  // 발끝으로 서서 발목을 들어 올림
        return { S: 1.08, AS: 1.3, hip: [26, 41.2 + 0.5 * c], lean: 32, cl: 10, hd: -34 + 5 * Math.sin(TAU * (t + 0.15)),
          pt: 0.8 * Math.cos(TAU * t), tw: -1 * Math.cos(TAU * (t - 0.06)),
          af: [62 + ua, 62], ab: [55 - ua, 66], ff: tip(n), faf: Math.max(n.fa, 45), bf: tip(f), fab: Math.max(f.fa, 45) };
      }, i => PH[i % 4], i => i < 4 ? '주황 발 디딤' : '파랑 발 디딤'),
    };
  }

  // ======== 괴물 맞기 ========
  // 맞는 장은 사이 장 없이 바로 꺾이고, 짧게 멈춘 뒤 천천히 풀림(사람 맞기와 같은 원칙). 몸집과 재질에 따라 풀리는 방식이 다름
  // 34) 짐승 맞기: 머리가 먼저 튕겨 올라가고 앞발이 들림 -> 뒤로 비틀 -> 머리를 털고 -> 다시 자세
  {
    const I = CLIPS.lunge.keys.idle;
    CLIPS.beasthurt = {
      type: 'quad', name: '짐승 맞기 (머리가 튕기고 뒤로 비틀, 머리 털기)', trail: 'head', ib: 12,
      keys: {
        idle: I,
        hit:  { ...I, hip: [15.5, 37], chest: [38.5, 35.5], arch: 0.4, na: -58, ha: -20, jaw: 11, ta: 135, tc: 5, fn: [41.5, 55], ff: [39, 58] },
        back: { ...I, hip: [13.5, 39.5], chest: [37, 38.5], arch: 1, na: -36, ha: 0, jaw: 8, ta: 145, tc: 10, fn: [39.5, 58], ff: [37.5, 58], hn: [16.5, 58], hf: [13, 58] },
        sh1:  { ...I, hip: [13.6, 39.3], chest: [37.4, 39.6], arch: 1.6, na: -8, ha: 24, jaw: 4, ta: 155, fn: [39.5, 58], ff: [37.5, 58], hn: [16.5, 58], hf: [13, 58] },
        sh2:  { ...I, hip: [13.6, 39.3], chest: [37.4, 39.4], arch: 1.6, na: -30, ha: -6, jaw: 4, ta: 165, fn: [39.5, 58], ff: [37.5, 58], hn: [16.5, 58], hf: [13, 58] },
        rec:  { ...I, hip: [14.5, 38.4], chest: [39.5, 39.2], ff: [38.5, 58], fn: [41.5, 58], hn: [17, 58], hf: [14, 58] },
        idle2: I,
      },
      start: ['idle', 200, '대기', '대기'],
      segs: [
        ['hit', 1, 40, 'lin', '맞음', '맞음', 70, { shake: 2 }], ['back', 1, 110, 'out', '비틀', '맞음'],
        ['sh1', 1, 70, 'io', '머리 털기', '머리 털기'], ['sh2', 1, 70, 'io', '머리 털기', '머리 털기'], ['sh1', 1, 70, 'io', '머리 털기', '머리 털기'],
        ['rec', 1, 160, 'io', '복귀', '복귀'], ['idle2', 1, 200, 'io', '대기', '대기'],
      ],
    };
  }
  // 35) 슬라임 맞기: 맞은 쪽이 움푹 눌리며 옆으로 쏠림(부피 유지) -> 반대로 튕기며 늘어남 -> 출렁임이 점점 작아짐
  {
    const I = CLIPS.slime.keys.idle;
    CLIPS.slimehurt = {
      type: 'slime', name: '슬라임 맞기 (눌렸다 튕기고 출렁임)', trail: 'top', ib: 12,
      keys: {
        idle: I,
        hit:  { ...I, cx: 18.5, h: 8, sk: -5 },
        reb:  { ...I, cx: 18, h: 15, sk: 3 },
        w1:   { ...I, cx: 18, h: 10, sk: -1.6 },
        w2:   { ...I, cx: 18, h: 13.2, sk: 0.8 },
        w3:   { ...I, cx: 18, h: 11.4, sk: -0.3 },
        rest: { ...I, cx: 18 },
      },
      start: ['idle', 200, '대기', '대기'],
      segs: [
        ['hit', 1, 40, 'lin', '맞음', '맞음', 60, { shake: 1 }], ['reb', 1, 80, 'out', '튕김', '맞음'],
        ['w1', 1, 80, 'io', '출렁임', '출렁임'], ['w2', 1, 90, 'io', '출렁임', '출렁임'], ['w3', 1, 100, 'io', '출렁임', '출렁임'], ['rest', 1, 160, 'io', '대기', '대기'],
      ],
    };
  }
  // 36) 날개 괴물 맞기: 몸이 뒤로 젖혀지며 위로 튕김, 날개가 앞으로 휘날림 -> 균형을 잃고 떨어짐 -> 날개를 크게 펴서 잡고 -> 날갯짓으로 제자리
  {
    const K = CLIPS.hover.keys, T = K.top;
    CLIPS.flyerhurt = {
      type: 'flyer', name: '날개 괴물 맞기 (튕겨 오름, 떨어짐, 날개로 잡기)', trail: 'wing_near_tip', ib: 12,
      keys: {
        top: T, dmid: K.dmid, dbot: K.dbot,
        hit:  { ...T, body: [27.5, 26.5], ba: -62, hd: -16, jaw: 12, wn: [-150, 40, 30], tl: 2, tc: 2 },
        fall: { ...T, body: [27, 36.5], ba: 10, hd: 10, jaw: 6, wn: [-60, 20, 25], tl: 18, tc: 18 },
        catch:{ ...K.dmid, body: [28.5, 38.5], ba: -20, hd: 4, wn: [-5, 0, -10], tl: 14, tc: 16 },
        up1:  K.up1, up2: K.up2, up3: K.up3,
        top2: T,
      },
      start: ['top', 140, '날기', '날기'],
      segs: [
        ['dmid', 1, 70, 'lin', '날기', '날기'], ['dbot', 1, 70, 'lin', '날기', '날기'],
        ['hit', 1, 40, 'lin', '맞음', '맞음', 70, { shake: 2 }], ['fall', 1, 120, 'in', '떨어짐', '맞음'],
        ['catch', 1, 70, 'out', '날개로 잡기', '되찾기', 40], ['up1', 1, 80, 'io', '날갯짓', '되찾기'], ['up2', 1, 80, 'io', '날갯짓', '되찾기'], ['up3', 1, 80, 'io', '날갯짓', '되찾기'],
        ['top2', 1, 110, 'io', '날기', '날기'],
      ],
    };
  }

  // 37) 달리다 반대로 꺾기: 앞발로 박아 미끄러지며 몸을 뒤로 젖힘 -> 낮게 웅크린 채 몸을 돌림(폭이 좁아짐) -> 반대쪽 달리기 첫 걸음으로 차고 나감
  {
    const D = -2, RR = k => SHIFT(RUN[k], D), L = k => ({ ...SHIFT(RUN[k], D), sx: -1 });
    CLIPS.skidturn = {
      type: 'human', name: '달리다 반대로 꺾기', trail: 'hip', ib: 12,
      keys: {
        r5: RR('k5'), r6: RR('k6'), r7: RR('k7'), r0: RR('k0'),
        brake: { ...RR('k0'), hip: [30.5, 43.6], lean: -22, cl: -6, hd: 0, pt: 1.5, tw: -1, af: [80, 30], ab: [55, 40], ff: [40, GA], faf: -14, bf: [22, 55.6], fab: 40 },
        piv1:  { ...RR('k0'), hip: [31.5, 45.6], lean: 18, cl: 6, hd: -14, pt: 0, tw: 0, sx: 0.3, af: [30, 60], ab: [30, 60], ff: [38.5, GA], faf: 23, bf: [25, GA], fab: 30 },
        piv2:  { ...RR('k0'), hip: [31.5, 44.8], lean: 24, cl: 6, hd: -18, pt: 0, tw: 0, sx: -0.5, af: [-30, 70], ab: [40, 60], ff: [37, GA], faf: 23, bf: [26, GA], fab: 40 },
        push:  { ...L('k4'), hip: [31, 41.4], lean: 22, cl: 4, hd: -14 },
        l5: L('k5'), l6: L('k6'), l7: L('k7'), l0: L('k0'),
      },
      start: ['r5', 70, '달리기', '오른쪽으로 달리기'],
      segs: [
        ['r6', 1, 70, 'lin', '달리기', '오른쪽으로 달리기'], ['r7', 1, 70, 'lin', '달리기', '오른쪽으로 달리기'], ['r0', 1, 70, 'lin', '달리기', '오른쪽으로 달리기'],
        ['brake', 1, 60, 'out', '제동', '꺾기'], ['piv1', 1, 70, 'io', '돌기', '꺾기'], ['piv2', 1, 50, 'lin', '돌기', '꺾기'],
        ['push', 1, 60, 'in', '차고 나가기', '꺾기'], ['l5', 1, 70, 'lin', '달리기', '왼쪽으로 달리기'], ['l6', 1, 70, 'lin', '달리기', '왼쪽으로 달리기'], ['l7', 1, 70, 'lin', '달리기', '왼쪽으로 달리기'], ['l0', 1, 70, 'lin', '달리기', '왼쪽으로 달리기'],
      ],
    };
  }
  // 38) 높은 곳에서 떨어져 착지: 떨어지는 동안 팔을 위로, 다리는 아래로 뻗어 땅을 찾음 -> 닿는 순간 깊게 웅크려 받음(화면 흔들림) -> 잠깐 버틴 뒤 일어섬
  {
    const A = SHIFT(IDLE, 2);
    CLIPS.land = {
      type: 'human', name: '높은 곳에서 떨어져 착지', trail: 'hip', ib: 12,
      keys: {
        fall1: { ...A, hip: [30, 19.5], lean: -4, cl: -2, hd: 6, af: [150, 30], ab: [130, 30], ff: [34, 36.5], faf: 40, bf: [27, 35.5], fab: 60 },
        fall2: { ...A, hip: [30.4, 26], lean: -2, cl: -2, hd: 10, af: [165, 20], ab: [150, 20], ff: [35, 44.5], faf: 50, bf: [27.5, 43], fab: 60 },
        reach: { ...A, hip: [30.8, 36], lean: 4, cl: 0, hd: 12, af: [140, 25], ab: [120, 25], ff: [36.5, 55.4], faf: 40, bf: [26.5, 54.8], fab: 50 },
        imp:   { ...A, hip: [31.4, 49.4], lean: 38, cl: 10, hd: -24, af: [50, 20], ab: [30, 20], ff: [38, GA], faf: 23, bf: [25, 56.2], fab: 38 },
        sink:  { ...A, hip: [31.6, 50.4], lean: 42, cl: 12, hd: -26, af: [40, 15], ab: [22, 15], ff: [38, GA], bf: [25, 56.2], fab: 38 },
        rise:  { ...A, hip: [31, 43.4], lean: 14, cl: 4, hd: -8, af: [15, 25], ab: [5, 25], ff: [37.5, GA], bf: [26, GA] },
        idle:  A,
      },
      start: ['fall1', 70, '떨어짐', '떨어짐'],
      segs: [
        ['fall2', 1, 60, 'in', '떨어짐', '떨어짐'], ['reach', 1, 50, 'in', '떨어짐', '떨어짐'],
        ['imp', 1, 40, 'lin', '착지', '착지', 60, { shake: 2 }], ['sink', 1, 120, 'out', '받아내기', '착지', 120],
        ['rise', 1, 180, 'io', '일어나기', '일어나기'], ['idle', 1, 220, 'io', '대기', '대기'],
      ],
    };
  }

  // ======== 마법, 던지기, 웅크려 걷기 ========
  // 39) 마법 시전: 두 손을 가슴 앞에 모아 구슬을 키움(떨림) -> 머리 위로 들어 올려 더 키움 -> 한 걸음 내딛으며 두 손을 앞으로 밀어 쏨 -> 반동으로 몸이 뒤로 밀림
  {
    const A = { ...SHIFT(IDLE, -4), orb: [0, 0, 0], hide: 0 };
    const Y = 33.5;
    CLIPS.cast = {
      type: 'human', name: '마법 시전 (모으기, 들어 올리기, 밀어 쏘기)', trail: 'hand_front', ib: 12, shot: 'orb',
      keys: {
        idle: A,
        gath: { ...A, hip: [24.6, 41.8], lean: 8, cl: 3, hd: -12, tw: 0.4, af: [30, 80], ab: [40, 80], orb: [2, 0, 1.5] },
        g1:   { ...A, hip: [24.4, 42.6], lean: 10, cl: 4, hd: -14, tw: 0.4, af: [32, 80], ab: [42, 80], orb: [2, 0, 2.6] },
        g2:   { ...A, hip: [24.6, 42.8], lean: 10, cl: 4, hd: -14, tw: 0.4, af: [31, 82], ab: [41, 81], orb: [2, 0, 3.2] },
        up:   { ...A, hip: [24.2, 39.6], lean: -10, cl: -4, hd: -18, tw: 0, af: [160, 10], ab: [165, 10], orb: [0, 3, 4.6], ff: [30.5, 55.6], faf: 10 },
        push: { ...A, hip: [28.5, 41.4], lean: 20, cl: 5, hd: -8, tw: 0.6, pt: 0.6, af: [92, 0], ab: [88, 0], orb: [4, 0, 4.2], ff: [36, GA], faf: 23, bf: [21.5, 56.2], fab: 38 },
        rel:  { ...A, hip: [26.8, 41], lean: -6, cl: -3, hd: -14, af: [96, 5], ab: [92, 5], orb: [4, 0, 0], shot: [50, Y], ff: [36, GA], bf: [21.5, GA] },
        fol:  { ...A, hip: [26.4, 41.2], lean: 2, cl: 0, hd: -8, af: [75, 15], ab: [70, 15], orb: [0, 0, 0], shot: [72, Y], ff: [36, GA], bf: [21.5, GA] },
        rec:  { ...A, hip: [25.4, 40.8], lean: 4, af: [20, 20], ab: [10, 20], shot: [80, Y], ff: [33, GA], bf: [21, GA] },
        idle2: { ...A, shot: [80, Y] },
      },
      start: ['idle', 220, '대기', '대기'],
      segs: [
        ['gath', 1, 160, 'io', '모으기', '모으기'], ['g1', 1, 100, 'lin', '모으기', '모으기', 0, { shake: 1 }], ['g2', 1, 100, 'lin', '모으기', '모으기', 0, { shake: 1 }],
        ['up', 1, 140, 'out', '들어 올리기', '들어 올리기', 120],
        ['push', 1, 50, 'in', '밀기', '쏘기'], ['rel', 1, 30, 'lin', '쏘기', '쏘기', 50, { shake: 2 }], ['fol', 1, 120, 'out', '반동', '쏘기'],
        ['rec', 1, 180, 'io', '복귀', '복귀'], ['idle2', 1, 200, 'io', '대기', '대기'],
      ],
    };
  }
  // 40) 단검 던지기: 빈손은 앞으로 뻗어 겨누고 던지는 팔은 머리 뒤로 -> 앞발을 내딛고 -> 팔을 위로 채찍처럼 돌려 놓음 -> 던진 팔은 몸 앞을 지나 아래로 따라가고 빈손은 뒤로 당김
  {
    const W = WPN.dagger, A = { ...SHIFT(IDLE, -4), W, af: [8, 15], wr: -35, hide: 0 };
    CLIPS.throw = {
      type: 'human', weapon: W, name: '단검 던지기', trail: 'hand_front', ib: 12, shot: 'knife',
      keys: {
        idle: A,
        wind: { ...A, hip: [23, 41], lean: -12, cl: -4, hd: -6, tw: -2.4, pt: -1.4, af: [200, 80], wr: -20, ab: [100, 10], ff: [29, 54.4], faf: 10, bf: [19.5, GA] },
        step: { ...A, hip: [26, 41.8], lean: -4, cl: -2, hd: -6, tw: -2.6, pt: -0.6, af: [205, 70], wr: -20, ab: [95, 15], ff: [34, GA], faf: -5, bf: [19.5, GA] },
        rel:  { ...A, hip: [28, 42.2], lean: 16, cl: 4, hd: -6, tw: 2.6, pt: 1.4, af: [110, 20], wr: -10, ab: [-40, 40], ff: [34, GA], faf: 23, bf: [20.5, 56.2], fab: 38, hide: 1, shot: [46, 26] },
        fol:  { ...A, hip: [29, 43.4], lean: 28, cl: 6, hd: -4, tw: 2.8, pt: 1.6, af: [40, 25], wr: -10, ab: [-55, 40], ff: [34.5, GA], bf: [21.5, 56.2], fab: 40, hide: 1, shot: [70, 25] },
        rec:  { ...A, hip: [27.5, 41.2], lean: 8, af: [15, 25], ab: [-10, 25], ff: [34.5, GA], bf: [23.5, GA], hide: 1, shot: [80, 25] },
        idle2: { ...SHIFT(A, 4), hide: 1, shot: [80, 25] },
      },
      start: ['idle', 200, '대기', '대기'],
      segs: [
        ['wind', 1, 160, 'io', '예비', '던지기'], ['step', 1, 70, 'in', '내딛기', '던지기'],
        ['rel', 1, 40, 'in', '놓기', '던지기', 50, { sm: 1, ja: 'elbow_front', jb: 'hand_front', ext: 2, k0: 0.5, k1: 0.1 }], ['fol', 1, 90, 'out', '따라가기', '던지기', 60],
        ['rec', 1, 160, 'io', '복귀', '복귀'], ['idle2', 1, 200, 'io', '대기', '대기'],
      ],
    };
  }
  // 41) 웅크려 걷기: 키를 40% 가까이 낮추고 앞으로 숙임. 발끝부터 조심스럽게 디디고(빨리 들고 천천히 내림), 출렁임은 작게, 팔은 균형을 잡듯 벌리고, 머리는 두리번거림
  {
    const o = { base: 29, S: 5, duty: 0.66, strike: 0.25, heel: 0.55, faStrike: 25, faOff: 45, path: (b, S) => [[b - 3, 53, 35], [b + 1, 53.6, 30], [b + 3.5, 55.2, 28]] };
    const PH = ['발끝 디딤', '받아내기', '지나가기', '밀어내기'];
    CLIPS.sneak = {
      type: 'human', name: '웅크려 걷기 (살금살금, 제자리 한 사이클)', trail: 'head', loop: true,
      ...cyc(8, 140, t => {
        const n = legCycle(t, o), f = legCycle(t - 0.5, o), c = Math.cos(4 * Math.PI * (t - 0.1));
        const ua = -10 * Math.cos(TAU * (t - 0.12));
        return { hip: [29, 47.6 + 0.4 * c], lean: 24, cl: 6, hd: -20 + 6 * Math.sin(TAU * (t + 0.2)), pt: 0.8 * Math.cos(TAU * t), tw: -1 * Math.cos(TAU * (t - 0.06)),
          af: [45 + ua, 55], ab: [-25 - ua, 25], ff: n.a, faf: n.fa, bf: f.a, fab: f.fa };
      }, i => PH[i % 4], i => i < 4 ? '주황 발 디딤' : '파랑 발 디딤'),
    };
  }

  // ======== 창 5연타, 한손 도끼, 무기별 겨눔 숨쉬기 ========
  // 42) 창 5연타: 짧게 두 번 찌르기(3연타 앞부분과 같음) -> 3타 길게 찌르기 -> 4타 머리 위로 들어 내려치기 -> 5타 크게 내딛어 몸 전체로 찌르기
  // 창은 칼보다 예비와 끝자세를 길게(Slynyrd 56: 창 200, 50, 50, 50, 150, 50ms). 두 손이 자루를 잡고 있어 빈손 대신 뒷손이 밀고 앞손이 길을 잡음
  {
    const S3 = CLIPS.spear3, K = S3.keys, W = S3.weapon;
    const keys = { ...K,
      d_up:  { ...K.c_fol, hip: [22, 41.2], lean: -10, cl: -3, hd: -12, tw: -1.6, pt: -0.8, hb: [-3, -2], hf: [6, -5], wa: -55, ff: [33, GA], bf: [16, GA] },
      d_hit: { ...K.c_fol, hip: [26, 45.4], lean: 26, cl: 5, hd: -2, tw: 1.4, pt: 1, hb: [6, 4], hf: [12, 6], wa: 26, ff: [37, GA], bf: [17, 56.2], fab: 38 },
      d_reb: { ...K.c_fol, hip: [26, 45], lean: 24, cl: 5, hd: -3, tw: 1.4, pt: 1, hb: [6, 3], hf: [12, 5], wa: 20, ff: [37, GA], bf: [17, 56.2], fab: 38 },
      e_pull:{ ...K.c_pull, hip: [21, 44.2], lean: -10, cl: 0, hd: -10, tw: -2, pt: -1, hb: [-8, 11], hf: [5, 8.5], wa: -6, ff: [33, GA], bf: [15, GA] },
      e_go:  { ...K.c_go, hip: [25, 44], hb: [4, 8.5], hf: [9, 7.5], wa: -4, ff: [36.5, 54.6], faf: -5, bf: [15.5, 56.2], fab: 38 },
      e_hit: { ...K.c_hit, hip: [26.5, 46.6], lean: 32, cl: 6, hb: [10, 6.5], hf: [11, 6.5], wa: -3, ff: [39, GA], bf: [15.5, 56.2], fab: 40 },
      e_fol: { ...K.c_fol, hip: [26.8, 47], lean: 34, cl: 6, hb: [10, 7], hf: [11, 7], wa: -2, ff: [39, GA], bf: [15.5, 56.2], fab: 40 },
      e_rec: { ...K.rec1, hip: [27, 43], ff: [36, GA], bf: [20, GA] },
      end:   SHIFT(K.guard, 9),
    };
    const segs = S3.segs.slice(0, S3.segs.findIndex(s => s[0] === 'c_fol') + 1).map(s => s.slice());
    segs.forEach(s => { s[5] = s[5].replace('3타 내딛고 찌르기', '3타 길게 찌르기'); });
    const T = { sm: 1, thrust: 1 };
    segs.push(
      ['d_up', 1, 180, 'io', '예비', '4타 내려치기', 40], ['d_hit', 1, 40, 'in', '맞음', '4타 내려치기', 80, { sm: 1, k0: 0.6, k1: 0.2, shake: 1 }], ['d_reb', 1, 60, 'out', '튕김', '4타 내려치기'],
      ['e_pull', 1, 200, 'io', '예비', '5타 몸 전체로 찌르기', 60], ['e_go', 1, 45, 'in', '휘두름', '5타 몸 전체로 찌르기', 0, T],
      ['e_hit', 1, 35, 'out', '맞음', '5타 몸 전체로 찌르기', 160, { ...T, shake: 2 }], ['e_fol', 1, 160, 'out', '끝자세', '5타 몸 전체로 찌르기'],
      ['e_rec', 1, 150, 'io', '복귀', '복귀'], ['end', 1, 180, 'io', '복귀', '복귀']);
    CLIPS.spear5 = { type: 'human', weapon: W, name: '창 5연타 (찌르기 3번, 내려치기, 몸 전체로 찌르기)', trail: 'weapon_tip', ib: 12, keys, start: S3.start, segs };
  }

  // 43) 한손 도끼 3연타: 한손검과 같은 길이지만 머리가 무거움. 예비를 길게, 맞는 장 뒤에 머리가 한 번 튕기는 장, 끝자세에서 오래 멈춤
  {
    const W = { kind: 'axe', name: '한손 도끼', len: 12, back: 1.5, two: 0 };
    const S = CLIPS.sword3, keys = {};
    for (const k in S.keys) keys[k] = { ...S.keys[k], W };
    keys.a_reb = { ...keys.a_hit, af: [96, 4], wr: -14 };
    keys.c_reb = { ...keys.c_hit, af: [78, 4], wr: -18 };
    const segs = [];
    for (const s of S.segs) {
      const t = s.slice();
      if (t[4] === '예비') t[2] = Math.round(t[2] * 1.4);
      if (t[4] === '끝자세') t[2] = Math.round(t[2] * 1.3);
      t[5] = t[5].replace('내려베기', '내려찍기').replace('올려베기', '올려치기').replace('뛰어들며 내려찍기', '뛰어들며 내려찍기');
      segs.push(t);
      if (s[0] === 'a_hit') segs.push(['a_reb', 1, 50, 'out', '튕김', t[5]]);
      if (s[0] === 'c_hit') segs.push(['c_reb', 1, 60, 'out', '튕김', t[5]]);
    }
    CLIPS.axe3 = { type: 'human', weapon: W, name: '한손 도끼 3연타 (내려찍기, 올려치기, 뛰어들며 내려찍기)', trail: 'weapon_tip', ib: 12, keys, start: S.start, segs };
  }

  // 44~46) 무기별 겨눔 숨쉬기: 전투 대기는 2초쯤에 한 번 숨쉼(분당 25~30번). 들이쉴 때 어깨와 가슴이 0.5px 오르고 무기 끝이 1px 들림. 무게는 두 발에 고르게, 좌우로 아주 조금 옮김
  // 첫 장과 마지막 장이 이어지게 한 바퀴를 사인 곡선으로 만듦. 겨눔 포즈가 각 무기 연타의 첫 장과 같아서 바로 공격으로 넘어감
  {
    const mk = (id, name, G, dWr) => {
      CLIPS[id] = {
        type: 'human', weapon: G.W, name, trail: 'weapon_tip', loop: true,
        ...cyc(8, 260, t => {
          const b = Math.sin(TAU * t), s = Math.sin(TAU * t + 0.6);
          const o = { ...G, hip: [G.hip[0] + 0.3 * s, G.hip[1] + 0.35 * b], cl: (G.cl ?? 0) - 0.8 * b, hd: (G.hd ?? 0) + 1.2 * Math.sin(TAU * t - 0.8) };
          if (G.af) o.af = [G.af[0] + 2.5 * b, G.af[1] + 2 * b];
          if (G.ab) o.ab = [G.ab[0] + 2 * b, G.ab[1] + 2 * b];
          if (G.wr != null) o.wr = G.wr - dWr * b;
          if (G.hb) o.hb = [G.hb[0], G.hb[1] - 0.5 * b];
          if (G.hf) o.hf = [G.hf[0], G.hf[1] - 0.5 * b];
          if (G.wa != null && G.W.slide) o.wa = G.wa - 2 * b;
          return o;
        }, i => i < 4 ? '들이쉬기' : '내쉬기', () => '숨쉬기'),
      };
    };
    mk('idle_sword', '한손검 겨눔 숨쉬기 (반복)', CLIPS.sword3.keys.guard, 4);
    mk('idle_great', '대검 겨눔 숨쉬기 (반복)', CLIPS.great3.keys.guard, 3);
    mk('idle_spear', '창 겨눔 숨쉬기 (반복)', CLIPS.spear3.keys.guard, 0);
  }

  // ======== 벽 차고 뛰기, 낮은 벽 오르기, 사다리 ========
  const RAISE = (p, dy) => ({ ...p, hip: [p.hip[0], p.hip[1] + dy], ff: [p.ff[0], p.ff[1] + dy], bf: [p.bf[0], p.bf[1] + dy] });
  // 47) 벽 차고 뛰기: 벽으로 날아가 두 발로 붙음 -> 미끄러지며 무릎을 접어 힘을 모음(몸은 벽 반대쪽을 봄, 손은 벽을 짚음) -> 두 발로 차고 반대로 날아감 -> 착지
  // 벽 쪽 발과 손이 먼저 닿고, 차기 전에 웅크리는 장이 있어야 힘이 느껴짐. 벽에 붙은 몸은 sx -1(왼쪽을 봄)로 뒤집어 그림
  {
    const WX = 50, M = (hx, x) => 2 * hx - x;   // 뒤집힌 몸에서 화면 x를 몸 기준 x로 바꿈
    const L = p => ({ ...p, sx: -1 });
    CLIPS.walljump = {
      type: 'human', name: '벽 차고 뛰기 (붙기, 미끄러지기, 차기, 착지)', trail: 'hip', ib: 12,
      props: [{ x: WX, y: 6, w: 14, h: 52, edge: 'l' }],
      keys: {
        air:   { ...IDLE, hip: [33, 31], lean: -6, cl: -2, hd: -4, af: [120, 30], ab: [100, 30], ff: [41, 38], faf: -40, bf: [35, 42], fab: -20 },
        hit:   L({ ...IDLE, hip: [43.5, 30], lean: 8, cl: 2, hd: -6, af: [40, 40], ab: [-70, 30], ff: [M(43.5, 49), 38], faf: -90, bf: [M(43.5, 49.2), 43], fab: -90 }),
        slide1: L({ ...IDLE, hip: [43.5, 33.5], lean: 12, cl: 3, hd: -8, af: [50, 40], ab: [-75, 25], ff: [M(43.5, 49), 41], faf: -90, bf: [M(43.5, 49.2), 46.5], fab: -90 }),
        slide2: L({ ...IDLE, hip: [44.5, 37], lean: 22, cl: 5, hd: -14, af: [30, 60], ab: [-80, 20], ff: [M(44.5, 49), 42.5], faf: -90, bf: [M(44.5, 49.2), 47.5], fab: -90 }),
        kick:  L({ ...IDLE, hip: [38, 31.5], lean: 30, cl: 6, hd: -16, af: [120, 20], ab: [90, 20], ff: [M(38, 48.5), 40], faf: -60, bf: [M(38, 48), 44], fab: -50 }),
        fly:   L({ ...IDLE, hip: [28, 27], lean: 10, cl: 2, hd: -6, af: [140, 30], ab: [-40, 30], ff: [M(28, 30), 40], faf: 20, bf: [M(28, 34), 41], fab: 40 }),
        fall:  L({ ...IDLE, hip: [19, 35], lean: 6, cl: 1, hd: -2, af: [110, 30], ab: [60, 30], ff: [M(19, 15), 50], faf: 30, bf: [M(19, 22), 51], fab: 40 }),
        land:  L({ ...IDLE, hip: [16, 47], lean: 30, cl: 8, hd: -18, af: [50, 20], ab: [20, 20], ff: [M(16, 10), GA], faf: 23, bf: [M(16, 21), 56.2], fab: 38 }),
        rise:  L({ ...SHIFT(IDLE, -13), hip: [15.8, 41.5], lean: 8, hd: -6 }),
        idle:  L(SHIFT(IDLE, -13)),
      },
      start: ['air', 90, '날아감', '벽으로'],
      segs: [
        ['hit', 1, 40, 'in', '붙기', '벽', 60, { shake: 1 }], ['slide1', 1, 80, 'lin', '미끄러짐', '벽'], ['slide2', 1, 90, 'out', '모으기', '벽', 60],
        ['kick', 1, 40, 'in', '차기', '차고 뛰기'], ['fly', 1, 90, 'out', '날아감', '차고 뛰기'], ['fall', 1, 90, 'in', '떨어짐', '차고 뛰기'],
        ['land', 1, 40, 'in', '착지', '착지', 80, { shake: 1 }], ['rise', 1, 160, 'io', '일어나기', '착지'], ['idle', 1, 220, 'io', '대기', '대기'],
      ],
    };
  }
  // 48) 낮은 벽 오르기: 다가가 웅크림 -> 뛰어 두 손으로 모서리를 잡음 -> 팔로 밀며 가슴을 턱 위로 -> 앞발을 올리고 무릎을 꿇음 -> 일어섬
  // 64px 캔버스라 높은 턱에 매달리면 발이 땅 밑으로 내려가서, 키 3분의 1쯤 되는 낮은 벽(14px)으로 함
  {
    const TOP = 44, BX = 34;
    CLIPS.mantle = {
      type: 'human', name: '낮은 벽 올라서기 (잡기, 밀어 올리기, 무릎, 일어서기)', trail: 'hip', ib: 12,
      props: [{ x: BX, y: TOP, w: 30, h: 58 - TOP, edge: 'l' }],
      keys: {
        idle:  SHIFT(IDLE, -14),
        crouch:{ ...SHIFT(IDLE, -10), hip: [19, 44.4], lean: 22, cl: 5, hd: -14, af: [-40, 30], ab: [-30, 30], ff: [25, GA], bf: [14, GA] },
        grab:  { ...IDLE, hip: [27, 36.5], lean: 12, cl: 3, hd: -10, af: [120, 20], ab: [110, 20], ff: [30, 50.5], faf: 40, bf: [24, 52], fab: 50 },
        pull:  { ...IDLE, hip: [30, 35], lean: 34, cl: 8, hd: -20, af: [25, 70], ab: [15, 70], ff: [35.5, TOP - 1.6], faf: 23, bf: [25, 51.5], fab: 60 },
        kneel: { ...IDLE, hip: [37, 34.5], lean: 24, cl: 6, hd: -14, af: [20, 30], ab: [10, 30], ff: [43, TOP - 1.4], faf: 23, bf: [35, TOP - 1.2], fab: 178 },
        rise:  { ...RAISE(SHIFT(IDLE, 12), TOP - 58), hip: [40.8, 29.6], lean: 12, cl: 3, hd: -8 },
        top:   RAISE(SHIFT(IDLE, 12), TOP - 58),
      },
      start: ['idle', 200, '대기', '다가가기'],
      segs: [
        ['crouch', 1, 120, 'io', '예비', '뛰어 잡기'], ['grab', 1, 60, 'out', '잡기', '뛰어 잡기', 60],
        ['pull', 1, 140, 'io', '밀어 올리기', '올라서기'], ['kneel', 1, 140, 'io', '무릎 올리기', '올라서기', 40],
        ['rise', 1, 150, 'io', '일어서기', '올라서기'], ['top', 1, 220, 'io', '대기', '대기'],
      ],
    };
  }
  // 49) 사다리 오르기: 반대쪽 손과 발이 함께 올라감(오른손과 왼발, 왼손과 오른발). 손이 먼저 다음 칸을 잡고, 발이 따라 올라감. 칸 간격 6px, 한 걸음에 몸이 6px 올라감
  {
    const LX0 = 33, LX1 = 38, gap = 6, R0 = 56;
    const rung = y => R0 - gap * Math.round((R0 - y) / gap);
    const pose = (H, even, lift) => {
      const hipX = 27.5, neck = [hipX + 1.2, H - 12.9];
      const hi = rung(H - 20), mid = hi + gap, fhi = rung(H + 10), flo = Math.min(fhi + gap, GROUND + 0.2);   // 맨 아래 발은 땅을 딛음
      const hand = (y, up) => [LX0 + 1 - neck[0] - (up ? 2 : 0), y - neck[1] - (up ? 2 : 0)];
      const A = { hip: [hipX, H], lean: 6, cl: 2, hd: -12, tw: 0, pt: 0, faf: 10, fab: 10 };
      A.hf = hand(even ? hi : mid, lift && even); A.hb = hand(even ? mid : hi, lift && !even);
      A.ff = [LX0 - 0.5 - (lift && !even ? 2 : 0), (even ? flo : fhi) - 1.6 - (lift && !even ? 2 : 0)]; A.bf = [LX0 - 1 - (lift && even ? 2 : 0), (even ? fhi : flo) - 1.6 - (lift && even ? 2 : 0)];
      return A;
    };
    const keys = {}, segs = [];
    for (let i = 0; i < 5; i++) { keys['k' + i] = pose(44 - gap * i, i % 2 === 0, false); if (i) keys['m' + i] = pose(44 - gap * (i - 0.5), i % 2 === 1, true); }
    for (let i = 1; i < 5; i++) segs.push(['m' + i, 1, 90, 'io', '손 뻗기', (i % 2 ? '주황 손, 파랑 발' : '파랑 손, 주황 발')], ['k' + i, 1, 110, 'out', '당겨 오르기', (i % 2 ? '주황 손, 파랑 발' : '파랑 손, 주황 발')]);
    CLIPS.ladder = {
      type: 'human', name: '사다리 오르기 (두 걸음, 24px)', trail: 'hand_front', ib: 12,
      props: [{ kind: 'ladder', x0: LX0, x1: LX1, y0: 2, y1: 58, r0: R0, gap }],
      keys, start: ['k0', 160, '매달림', '시작'], segs,
    };
  }

  // ======== 거인, 웨어울프 맞기와 쓰러지기 ========
  // 큰 몸은 맞아도 덜 밀리고 늦게 풀림(무게). 머리와 윗몸만 먼저 꺾이고, 발은 한 박자 늦게 한 걸음 물러남. 화면 흔들림은 크게
  // 50) 거인 맞기: 머리가 뒤로 젖혀짐 -> 뒷발로 한 걸음 물러나 버팀 -> 고개를 흔들고 -> 앞으로 몸을 숙이며 다시 자세
  {
    const G = CLIPS.giant.keys.idle;
    CLIPS.giant_hurt = {
      type: 'human', creature: 'giant', name: '거인 맞기 (젖혀졌다 한 걸음 버티기)', trail: 'head', ib: 12,
      keys: {
        idle: G,
        hit:  { ...G, hip: [17, 35.4], lean: -10, cl: -8, hd: 12, tw: -0.6, af: [-35, 40], ab: [40, 50] },
        push: { ...G, hip: [15, 37], lean: -6, cl: -6, hd: 4, tw: -0.4, af: [-25, 35], ab: [30, 45], ff: [27, GA], bf: [8.5, GA] },
        brace:{ ...G, hip: [14.5, 38.4], lean: 16, cl: 6, hd: -20, tw: 0.4, af: [30, 60], ab: [-20, 40], ff: [27, GA], bf: [8.5, GA] },
        sh1:  { ...G, hip: [14.6, 38.2], lean: 18, cl: 6, hd: -6, af: [30, 55], ab: [-15, 40], ff: [27, GA], bf: [8.5, GA] },
        sh2:  { ...G, hip: [14.6, 38.2], lean: 18, cl: 6, hd: -24, af: [30, 55], ab: [-15, 40], ff: [27, GA], bf: [8.5, GA] },
        rec:  { ...G, hip: [16, 36.6], ff: [27, GA], bf: [11, GA] },
        idle2:{ ...SHIFT(G, -2) },
      },
      start: ['idle', 220, '대기', '대기'],
      segs: [
        ['hit', 1, 40, 'lin', '맞음', '맞음', 110, { shake: 3 }], ['push', 1, 120, 'out', '밀림', '맞음'],
        ['brace', 1, 160, 'io', '버티기', '버티기', 60, { shake: 1 }],
        ['sh1', 1, 90, 'io', '고개 흔들기', '버티기'], ['sh2', 1, 90, 'io', '고개 흔들기', '버티기'],
        ['rec', 1, 240, 'io', '복귀', '복귀'], ['idle2', 1, 260, 'io', '대기', '대기'],
      ],
    };
  }
  // 51) 거인 쓰러지기: 크게 휘청 -> 한쪽 무릎이 먼저 땅에 닿음(쿵) -> 한 손으로 땅을 짚고 버티다 -> 팔이 꺾이며 앞으로 엎어짐(가장 큰 쿵) -> 먼지처럼 한 번 들썩
  {
    const G = CLIPS.giant.keys.idle;
    CLIPS.giant_down = {
      type: 'human', creature: 'giant', name: '거인 쓰러지기 (휘청, 무릎, 손 짚기, 엎어짐)', trail: 'head', ib: 12,
      keys: {
        idle: G,
        hit:  { ...G, hip: [17, 35.2], lean: -12, cl: -9, hd: 14, af: [-40, 40], ab: [45, 50] },
        reel: { ...G, hip: [16, 36.4], lean: -4, cl: -4, hd: 18, af: [-20, 30], ab: [30, 30], ff: [28, GA], bf: [10, GA] },
        sag:  { ...G, hip: [17.5, 39], lean: 14, cl: 10, hd: 24, af: [0, 10], ab: [-6, 10], ff: [28, GA], bf: [10, GA] },
        knee: { ...G, hip: [18, 44.6], lean: 20, cl: 12, hd: 22, af: [10, 6], ab: [-8, 6], ff: [28, GA], faf: 23, bf: [9.5, 56.4], fab: 178 },
        prop: { ...G, hip: [19, 45], lean: 46, cl: 12, hd: 4, af: [48, 4], ab: [10, 10], ff: [28, GA], bf: [9.5, 56.4], fab: 178 },
        give: { ...G, hip: [20, 45.8], lean: 56, cl: 12, hd: 16, af: [70, 60], ab: [20, 10], ff: [28, GA], bf: [9.5, 56.4], fab: 178 },
        fall: { ...G, hip: [30, 53.4], lean: 87, cl: 0, hd: -4, af: [6, 10], ab: [2, 10], ff: [6, 55], faf: 150, bf: [4.5, 55.4], fab: 160 },
        boun: { ...G, hip: [30.1, 51.8], lean: 83, cl: 0, hd: -12, af: [-6, 20], ab: [-10, 20], ff: [6.5, 54.2], faf: 140, bf: [5, 54.8], fab: 150 },
        still:{ ...G, hip: [30.1, 53.6], lean: 88, cl: 0, hd: -2, af: [4, 6], ab: [0, 6], ff: [6, 55.2], faf: 155, bf: [4.5, 55.6], fab: 165 },
      },
      start: ['idle', 220, '대기', '대기'],
      segs: [
        ['hit', 1, 40, 'lin', '맞음', '맞음', 100, { shake: 3 }], ['reel', 1, 200, 'out', '휘청', '휘청'], ['sag', 1, 240, 'io', '힘 빠짐', '휘청', 60],
        ['knee', 1, 110, 'in', '무릎 쿵', '무릎', 140, { shake: 2 }], ['prop', 1, 220, 'io', '손 짚기', '버티기', 160],
        ['give', 1, 120, 'in', '팔 꺾임', '엎어짐'], ['fall', 1, 60, 'in', '엎어짐', '엎어짐', 30, { shake: 4 }],
        ['boun', 1, 80, 'out', '들썩', '엎어짐'], ['still', 1, 160, 'in', '멈춤', '멈춤', 800],
      ],
    };
  }
  // 52) 웨어울프 맞기: 가벼워서 더 크게 튕김. 머리가 들리고 팔이 벌어짐 -> 뒤로 펄쩍 물러나며 더 낮게 웅크림 -> 으르렁(머리를 낮게 내밀고 몸을 떪) -> 자세
  {
    const G = CLIPS.were.keys.idle;
    CLIPS.were_hurt = {
      type: 'human', creature: 'were', name: '웨어울프 맞기 (튕겨 물러나 낮게 으르렁)', trail: 'head', ib: 12, tail: true,
      keys: {
        idle: G,
        hit:  { ...G, hip: [22, 39.4], lean: 4, cl: -6, hd: 18, tw: -0.8, af: [-20, 40], ab: [150, 40], ff: [31, 55.2] },
        hop:  { ...G, hip: [17, 37], lean: 14, cl: 0, hd: -6, af: [30, 60], ab: [60, 70], ff: [24, 50], faf: 40, bf: [12, 51.5], fab: 30 },
        crouch:{ ...G, hip: [16, 44.2], lean: 46, cl: 14, hd: -44, af: [70, 80], ab: [60, 90], ff: [24, 55.2], bf: [8, 55.4] },
        gr1:  { ...G, hip: [16.3, 44], lean: 48, cl: 14, hd: -46, af: [72, 78], ab: [62, 88], ff: [24, 55.2], bf: [8, 55.4] },
        gr2:  { ...G, hip: [15.8, 44.3], lean: 47, cl: 14, hd: -42, af: [70, 80], ab: [60, 90], ff: [24, 55.2], bf: [8, 55.4] },
        rec:  { ...G, hip: [17, 41], ff: [25, 55.2], bf: [9, 55.4] },
      },
      start: ['idle', 160, '대기', '대기'],
      segs: [
        ['hit', 1, 30, 'lin', '맞음', '맞음', 70, { shake: 2 }], ['hop', 1, 90, 'out', '물러남', '뒤로 펄쩍'], ['crouch', 1, 80, 'in', '착지', '뒤로 펄쩍', 40],
        ['gr1', 1, 60, 'lin', '으르렁', '으르렁', 0, { shake: 1 }], ['gr2', 1, 60, 'lin', '으르렁', '으르렁'], ['gr1', 1, 60, 'lin', '으르렁', '으르렁'], ['gr2', 1, 60, 'lin', '으르렁', '으르렁'],
        ['rec', 1, 200, 'io', '복귀', '복귀'], ['rec', 1, 160, 'io', '대기', '대기'],
      ],
    };
  }
  // 53) 웨어울프 쓰러지기: 맞고 몸을 일으켜 세움(마지막 울부짖음) -> 다리가 풀려 옆으로 주저앉음 -> 앞으로 쓰러지고 꼬리가 마지막으로 늘어짐
  {
    const G = CLIPS.were.keys.idle;
    CLIPS.were_down = {
      type: 'human', creature: 'were', name: '웨어울프 쓰러지기 (울부짖고 주저앉아 쓰러짐)', trail: 'head', ib: 12, tail: true,
      keys: {
        idle: G,
        hit:  { ...G, hip: [22.5, 39], lean: 2, cl: -6, hd: 16, af: [-25, 40], ab: [140, 40], ff: [31, 55.2] },
        rear: { ...G, hip: [21.5, 36.4], lean: -10, cl: -10, hd: 34, af: [-30, 50], ab: [-40, 50], ff: [30, GA], faf: 23, bf: [15, GA], fab: 23 },
        rear2:{ ...G, hip: [21.5, 36.6], lean: -11, cl: -10, hd: 38, af: [-34, 50], ab: [-44, 50], ff: [30, GA], faf: 23, bf: [15, GA], fab: 23 },
        sag:  { ...G, hip: [22.5, 41], lean: 20, cl: 12, hd: 30, af: [0, 10], ab: [-6, 10], ff: [30, GA], faf: 23, bf: [15, GA], fab: 23 },
        knee: { ...G, hip: [23, 46.6], lean: 26, cl: 12, hd: 26, af: [-4, 6], ab: [-10, 6], ff: [31, GA], faf: 23, bf: [15, 56.4], fab: 178 },
        fall: { ...G, hip: [25, 54.2], lean: 88, cl: 0, hd: -4, af: [160, 15], ab: [162, 15], ff: [6.5, 55.2], faf: 150, bf: [5, 55.6], fab: 160 },
        boun: { ...G, hip: [25.1, 52.8], lean: 84, cl: 0, hd: -12, af: [150, 20], ab: [152, 20], ff: [7, 54.4], faf: 140, bf: [5.5, 55], fab: 150 },
        still:{ ...G, hip: [25.1, 54.4], lean: 89, cl: 0, hd: -2, af: [165, 5], ab: [167, 5], ff: [6.5, 55.4], faf: 155, bf: [5, 55.8], fab: 165 },
      },
      start: ['idle', 160, '대기', '대기'],
      segs: [
        ['hit', 1, 30, 'lin', '맞음', '맞음', 80, { shake: 2 }], ['rear', 1, 180, 'out', '울부짖음', '울부짖음'], ['rear2', 1, 300, 'lin', '울부짖음', '울부짖음', 0, { shake: 1 }],
        ['sag', 1, 200, 'io', '힘 빠짐', '주저앉음', 60], ['knee', 1, 110, 'in', '무릎 꺾임', '주저앉음', 80],
        ['fall', 1, 60, 'in', '쓰러짐', '쓰러짐', 30, { shake: 2 }], ['boun', 1, 70, 'out', '튕김', '쓰러짐'], ['still', 1, 160, 'in', '멈춤', '멈춤', 800],
      ],
    };
  }

  // ======== 사신 낫, 할버드 ========
  // 54) 사신 낫 3연타: 머리 위에서 앞으로 내려 걸고 몸 쪽으로 끌어당김(낫은 당길 때 벰) -> 허리를 돌려 몸 둘레로 크게 휩쓸기 -> 뛰어올라 땅에 내려꽂고 뽑기
  // 날은 휘두르는 쪽에 있어서 내려 걸 때는 날이 아래(몸 쪽)를 봄. 빈손(파랑)도 자루를 잡고 있어서 두 손이 함께 움직이고, 당길 때 골반이 뒤로 빠짐
  {
    const W = WPN.scythe;
    const G = { W, hip: [24, 41.4], lean: 6, cl: 2, hd: -6, tw: 0.2, pt: 0.2, af: [35, 85], wa: -78, two: -8, ff: [32, GA], faf: 23, bf: [16.5, GA], fab: 23 };
    const F = { sm: 1, k0: 0.97, k1: 0.55 }, D2 = { sm: 1, depth: 1, k0: 0.9, k1: 0.25 };
    CLIPS.scythe3 = {
      type: 'human', weapon: W, name: '사신 낫 3연타 (걸어 당기기, 휩쓸기, 뛰어 내려꽂기)', trail: 'weapon_tip', ib: 12,
      keys: {
        guard: G,
        a_up:  { ...G, hip: [22.5, 41.8], lean: -10, cl: -4, hd: -6, tw: -1.2, pt: -0.6, af: [178, 30], wa: -132, ff: [31, GA], bf: [15, 56.2], fab: 38 },
        a_mid: { ...G, hip: [25.5, 42.4], lean: 10, cl: 3, hd: -4, tw: 0.6, pt: 0.4, af: [145, 10], wa: -55 },
        a_hit: { ...G, hip: [29, 45], lean: 30, cl: 6, hd: 2, tw: 1.4, pt: 1, af: [96, 0], wa: 38, ff: [37, GA], bf: [19, 56.2], fab: 40 },
        a_pull:{ ...G, hip: [24.5, 44], lean: 14, cl: 4, hd: -2, tw: 0.4, pt: 0.2, af: [40, 55], wa: 52, ff: [35, GA], bf: [16, GA] },
        a_fol: { ...G, hip: [24, 43.6], lean: 12, cl: 4, hd: -3, tw: 0.3, pt: 0.2, af: [30, 60], wa: 60, ff: [35, GA], bf: [16, GA] },
        b_load:{ ...G, hip: [23.5, 43], lean: 10, cl: 2, hd: -4, tw: -2.2, pt: -1.2, af: [55, 60], wa: undefined, yaw: -160, pitch: -12, ff: [35, GA], bf: [16, 56.2], fab: 40 },
        b_go:  { ...G, hip: [25, 43.4], lean: 12, cl: 2, hd: -3, tw: -0.4, pt: 0.6, af: [75, 25], wa: undefined, yaw: 110, pitch: 2, ff: [35, GA], bf: [16, 56.2], fab: 40 },
        b_hit: { ...G, hip: [26.5, 43.8], lean: 14, cl: 3, hd: -2, tw: 2, pt: 1.4, af: [85, 5], wa: undefined, yaw: 15, pitch: 4, ff: [36, GA], bf: [17, 56.2], fab: 40 },
        b_fol: { ...G, hip: [26.5, 43.6], lean: 10, cl: 3, hd: -3, tw: 2.4, pt: 1.6, af: [65, 30], wa: undefined, yaw: -75, pitch: 2, ff: [36, GA], bf: [17, 56.2], fab: 40 },
        c_dip: { ...G, hip: [26, 46.4], lean: 22, cl: 6, hd: -10, tw: -0.4, pt: -0.2, af: [-20, 40], wa: 150, ff: [34, GA], bf: [17.5, GA] },
        c_jump:{ ...G, hip: [28, 34.5], lean: -12, cl: -6, hd: -6, tw: -1, pt: -0.6, af: [185, 25], wa: -138, ff: [34, 50], faf: 30, bf: [21, 48], fab: 60 },
        c_down:{ ...G, hip: [31, 37], lean: 20, cl: 6, hd: -4, tw: 0.6, pt: 0.4, af: [140, 10], wa: -30, ff: [38, 53], faf: 20, bf: [23, 51], fab: 40 },
        c_hit: { ...G, hip: [32, 45], lean: 32, cl: 8, hd: 4, tw: 1, pt: 0.8, af: [84, 0], wa: 34, ff: [39, GA], bf: [21, 56.2], fab: 42 },
        c_stuck:{ ...G, hip: [32.2, 45.4], lean: 33, cl: 8, hd: 5, tw: 1, pt: 0.8, af: [82, 0], wa: 35, ff: [39, GA], bf: [21, 56.2], fab: 42 },
        c_yank:{ ...G, hip: [29.5, 44], lean: 10, cl: 3, hd: -4, tw: 0.2, pt: 0.2, af: [70, 40], wa: 5, ff: [38, GA], bf: [21, GA] },
        end:   SHIFT(G, 6),
      },
      start: ['guard', 220, '겨눔', '겨눔'],
      segs: [
        ['a_up', 1, 240, 'out', '예비', '1타 걸어 당기기', 60], ['a_mid', 1, 50, 'in', '휘두름', '1타 걸어 당기기', 0, F],
        ['a_hit', 1, 50, 'lin', '걸기', '1타 걸어 당기기', 70, { ...F, shake: 1 }], ['a_pull', 1, 120, 'in', '당겨 베기', '1타 걸어 당기기', 0, { sm: 1, k0: 0.9, k1: 0.4 }],
        ['a_fol', 1, 140, 'out', '끝자세', '1타 걸어 당기기'],
        ['b_load', 1, 220, 'io', '예비', '2타 휩쓸기', 60], ['b_go', 1, 60, 'in', '휘두름', '2타 휩쓸기', 0, D2],
        ['b_hit', 1, 50, 'lin', '맞음', '2타 휩쓸기', 60, { ...D2, shake: 1 }], ['b_fol', 1, 200, 'out', '끝자세', '2타 휩쓸기', 0, D2],
        ['c_dip', 1, 140, 'io', '웅크림', '3타 뛰어 내려꽂기'], ['c_jump', 1, 130, 'out', '뛰어오름', '3타 뛰어 내려꽂기', 60],
        ['c_down', 1, 50, 'in', '휘두름', '3타 뛰어 내려꽂기', 0, F], ['c_hit', 1, 40, 'lin', '꽂힘', '3타 뛰어 내려꽂기', 100, { ...F, shake: 3 }],
        ['c_stuck', 1, 220, 'out', '끝자세', '3타 뛰어 내려꽂기'], ['c_yank', 1, 120, 'in', '뽑기', '복귀', 40], ['end', 1, 260, 'io', '겨눔', '겨눔'],
      ],
    };
  }
  // 55) 할버드 4연타: 머리 위에서 도끼날로 내려찍어 땅에 박음 -> 뽑아 허리 높이에서 창끝으로 찌르기 -> 멀리 뻗어 갈고리를 걸고 끌어당김 -> 어깨에 메었다가 몸 전체로 크게 내려치기
  // 할버드는 찌르고(창끝), 찍고(도끼날), 걸어 당기는(갈고리) 무기. 두 손을 넓게 잡고, 뒷손(주황)이 자루 끝 쪽
  {
    const W = WPN.halberd;
    const G = { W, hip: [21, 42.2], lean: 10, cl: 3, hd: -8, tw: 0.3, pt: 0.3, af: [45, 70], wa: -14, two: -9, ff: [30.5, GA], faf: 23, bf: [13, GA], fab: 23 };
    const F = { sm: 1, k0: 0.97, k1: 0.55 }, T = { sm: 1, thrust: 1 };
    CLIPS.halberd4 = {
      type: 'human', weapon: W, name: '할버드 4연타 (내려찍기, 찌르기, 갈고리 당기기, 어깨에서 내려치기)', trail: 'weapon_tip', ib: 12,
      keys: {
        guard: G,
        a_up:  { ...G, hip: [20, 42], lean: -8, cl: -4, hd: -6, tw: -1.2, pt: -0.6, af: [178, 35], wa: -108, ff: [29.5, GA], bf: [12, 56.2], fab: 38 },
        a_mid: { ...G, hip: [23, 42.8], lean: 12, cl: 3, hd: -4, tw: 0.6, pt: 0.4, af: [140, 10], wa: -40 },
        a_hit: { ...G, hip: [26, 45], lean: 30, cl: 8, hd: 2, tw: 1.4, pt: 1, af: [88, 0], wa: 40, ff: [34.5, GA], bf: [15, 56.2], fab: 42 },
        a_stuck:{ ...G, hip: [26.2, 45.4], lean: 31, cl: 8, hd: 3, tw: 1.4, pt: 1, af: [86, 0], wa: 41, ff: [34.5, GA], bf: [15, 56.2], fab: 42 },
        a_out: { ...G, hip: [23.5, 43.5], lean: 14, cl: 4, hd: -4, tw: 0.4, pt: 0.2, af: [60, 50], wa: 15, ff: [33, GA], bf: [15, GA] },
        b_pull:{ ...G, hip: [21.5, 43.4], lean: 4, cl: 0, hd: -8, tw: -1.4, pt: -0.8, af: [20, 95], wa: -2, ff: [32, GA], bf: [14, GA] },
        b_hit: { ...G, hip: [27, 44.6], lean: 22, cl: 6, hd: -4, tw: 1.6, pt: 1, af: [82, 0], wa: -2, ff: [37.5, GA], bf: [15.5, 56.2], fab: 42 },
        b_fol: { ...G, hip: [27.3, 44.8], lean: 23, cl: 6, hd: -4, tw: 1.6, pt: 1, af: [84, 0], wa: -1, ff: [37.5, GA], bf: [15.5, 56.2], fab: 42 },
        c_reach:{ ...G, hip: [27, 43.6], lean: 18, cl: 4, hd: -8, tw: 1, pt: 0.6, af: [140, 0], wa: -40, ff: [37, GA], bf: [17, GA] },
        c_hook:{ ...G, hip: [27.2, 43.8], lean: 19, cl: 4, hd: -8, tw: 1, pt: 0.6, af: [138, 0], wa: -36, ff: [37, GA], bf: [17, GA] },
        c_pull:{ ...G, hip: [22, 43.8], lean: -10, cl: -4, hd: -10, tw: -1.2, pt: -0.6, af: [60, 80], wa: -12, ff: [35, GA], bf: [14, GA], faf: 5 },
        d_carry:{ ...G, hip: [24.5, 42.6], lean: -6, cl: -4, hd: -6, tw: -2.2, pt: -1.2, af: [160, 100], wa: 212, ff: [33.5, GA], bf: [15, 56.2], fab: 40 },
        d_ch:  { ...G, hip: [24.3, 42.4], lean: -8, cl: -5, hd: -5, tw: -2.4, pt: -1.3, af: [165, 100], wa: 216, ff: [33.5, GA], bf: [15, 56.2], fab: 40 },
        d_mid: { ...G, hip: [27, 43.4], lean: 16, cl: 4, hd: -4, tw: 0.8, pt: 0.6, af: [150, 10], wa: -50, ff: [36, GA], bf: [17, 56.2], fab: 40 },
        d_hit: { ...G, hip: [30, 45.4], lean: 32, cl: 9, hd: 4, tw: 1.6, pt: 1.2, af: [86, 0], wa: 40, ff: [39, GA], bf: [19, 56.2], fab: 44 },
        d_hold:{ ...G, hip: [30.2, 45.7], lean: 33, cl: 9, hd: 5, tw: 1.6, pt: 1.2, af: [84, 0], wa: 41, ff: [39, GA], bf: [19, 56.2], fab: 44 },
        rec:   { ...G, hip: [28, 44], lean: 16, cl: 4, hd: -4, af: [60, 50], wa: 10, ff: [38, GA], bf: [21, GA] },
        end:   SHIFT(G, 8),
      },
      start: ['guard', 220, '겨눔', '겨눔'],
      segs: [
        ['a_up', 1, 260, 'out', '예비', '1타 내려찍기', 60], ['a_mid', 1, 50, 'in', '휘두름', '1타 내려찍기', 0, F],
        ['a_hit', 1, 50, 'lin', '맞음', '1타 내려찍기', 90, { ...F, shake: 2 }], ['a_stuck', 1, 200, 'out', '박힘', '1타 내려찍기'], ['a_out', 1, 150, 'in', '뽑기', '1타 내려찍기'],
        ['b_pull', 1, 170, 'io', '예비', '2타 찌르기', 50], ['b_hit', 1, 50, 'in', '찌름', '2타 찌르기', 80, { ...T, shake: 1 }], ['b_fol', 1, 120, 'out', '끝자세', '2타 찌르기'],
        ['c_reach', 1, 110, 'out', '뻗기', '3타 갈고리 당기기'], ['c_hook', 1, 70, 'lin', '걸기', '3타 갈고리 당기기', 40], ['c_pull', 1, 110, 'in', '당기기', '3타 갈고리 당기기', 80, { sm: 1, k0: 0.9, k1: 0.5, shake: 1 }],
        ['d_carry', 1, 230, 'io', '예비', '4타 어깨에서 내려치기'], ['d_ch', 1, 300, 'lin', '힘 모으기', '4타 어깨에서 내려치기', 0, { shake: 1 }],
        ['d_mid', 1, 60, 'in', '휘두름', '4타 어깨에서 내려치기', 0, F], ['d_hit', 1, 50, 'lin', '맞음', '4타 어깨에서 내려치기', 110, { ...F, shake: 3 }],
        ['d_hold', 1, 250, 'out', '끝자세', '4타 어깨에서 내려치기'], ['rec', 1, 180, 'io', '복귀', '복귀'], ['end', 1, 260, 'io', '겨눔', '겨눔'],
      ],
    };
  }

  // ======== 괴력으로 큰 무기를 한 손에 ========
  // 거인은 사람이 두 손으로 드는 무기를 한 손으로 휘두름. 빈손(파랑)은 무기를 돕지 않고 반대로 뻗어 몸을 버팀(compensation)
  // 무게를 보이는 방법: 무기가 먼저 가고 몸이 끌려감. 예비는 길게(무기를 끌거나 어깨 뒤로 넘김), 휘두르는 장은 아주 짧게, 맞은 뒤 무기가 목표를 30~60도 지나치고(넘침) 그 힘에 발이 한 걸음 끌려 나감. 회복이 가장 길고 마무리타가 가장 김
  // 56) 거인 한손 대검 3연타: 땅에 끌던 대검을 어깨 뒤로 들어 비스듬히 내려베기(힘에 끌려 한 걸음) -> 그 힘을 받아 되돌려 올려베기 -> 머리 뒤로 넘겨 한 손으로 내려찍고 빈 주먹으로 땅을 짚음
  {
    const W = WPN.gcleaver;
    const G = { W, S: 1.35, AS: 1.2, hip: [13, 36], lean: 14, cl: 6, hd: -14, tw: 0.4, pt: 0.4, af: [30, 30], wa: 62, ab: [10, 25], ff: [23, GA], faf: 23, bf: [7, GA], fab: 23 };
    const F = { sm: 1, k0: 0.97, k1: 0.5 };
    CLIPS.giant_cleave = {
      type: 'human', creature: 'giant', weapon: W, name: '거인 한손 대검 3연타 (내려베기, 되돌려 올려베기, 넘겨 내려찍기)', trail: 'weapon_tip', ib: 12,
      keys: {
        guard: G,
        a_drag:{ ...G, hip: [12.5, 36.6], lean: 6, cl: 2, hd: -10, tw: -1.6, pt: -0.8, af: [160, 120], wa: 205, ab: [50, 40], ff: [23, GA], bf: [6.5, 56.2], fab: 38 },
        a_up:  { ...G, hip: [12, 35.6], lean: -10, cl: -6, hd: -6, tw: -2.2, pt: -1, af: [150, 55], wa: -122, ab: [55, 50], ff: [23.5, 55.6], faf: 10, bf: [6.5, 56.2], fab: 38 },
        a_mid: { ...G, hip: [15, 37], lean: 14, cl: 6, hd: -10, tw: 0.4, pt: 0.4, af: [150, 10], wa: -55, ab: [20, 40], ff: [25, GA] },
        a_hit: { ...G, hip: [18, 41.5], lean: 36, cl: 10, hd: -22, tw: 1.8, pt: 1, af: [95, 0], wa: 42, ab: [-60, 40], ff: [28.5, GA], bf: [8, 56.2], fab: 40 },
        a_over:{ ...G, hip: [19.5, 42.5], lean: 42, cl: 10, hd: -24, tw: 2.2, pt: 1.2, af: [55, 0], wa: 112, ab: [-70, 30], ff: [28.5, GA], bf: [13, 55.8], fab: 50 },
        a_set: { ...G, hip: [19.6, 42.8], lean: 43, cl: 10, hd: -25, tw: 2.2, pt: 1.2, af: [52, 0], wa: 116, ab: [-72, 30], ff: [28.5, GA], bf: [12, GA] },
        b_mid: { ...G, hip: [20, 40], lean: 18, cl: 4, hd: -14, tw: 0.4, pt: 0.2, af: [80, 10], wa: 20, ab: [-30, 40], ff: [28.5, GA], bf: [12, GA] },
        b_hit: { ...G, hip: [20.5, 37.5], lean: -4, cl: -4, hd: -8, tw: -1.6, pt: -0.8, af: [130, 0], wa: -22, ab: [50, 50], ff: [29, GA], bf: [12, GA] },
        b_over:{ ...G, hip: [19, 37], lean: -12, cl: -6, hd: -6, tw: -2, pt: -1, af: [160, 40], wa: -95, ab: [60, 55], ff: [28, 55.6], faf: 10, bf: [9, GA] },
        c_load:{ ...G, hip: [18.5, 37.4], lean: -16, cl: -8, hd: -4, tw: -2.4, pt: -1.2, af: [158, 60], wa: -126, ab: [75, 20], ff: [28, 55.6], faf: 10, bf: [9, 56.2], fab: 40 },
        c_ch:  { ...G, hip: [18.3, 37.2], lean: -18, cl: -9, hd: -3, tw: -2.5, pt: -1.3, af: [160, 62], wa: -129, ab: [78, 20], ff: [28, 55.6], faf: 10, bf: [9, 56.2], fab: 40 },
        c_mid: { ...G, hip: [21, 39], lean: 20, cl: 8, hd: -12, tw: 0.6, pt: 0.4, af: [150, 10], wa: -45, ab: [40, 30], ff: [30, GA], bf: [10, 56.2], fab: 40 },
        c_hit: { ...G, hip: [24, 45], lean: 50, cl: 12, hd: -30, tw: 1.4, pt: 1, af: [92, 0], wa: 58, ab: [88, 5], ff: [33, GA], bf: [12, 56.4], fab: 22 },
        c_sink:{ ...G, hip: [24.2, 45.4], lean: 51, cl: 12, hd: -31, tw: 1.4, pt: 1, af: [90, 0], wa: 59, ab: [86, 5], ff: [33, GA], bf: [12, 56.4], fab: 22 },
        pull:  { ...G, hip: [22, 40], lean: 30, cl: 10, hd: -20, tw: 0.4, pt: 0.4, af: [45, 20], wa: 70, ab: [30, 25], ff: [32, GA], bf: [14, GA] },
        end:   SHIFT(G, 9),
      },
      start: ['guard', 260, '대기', '대기'],
      segs: [
        ['a_drag', 1, 260, 'io', '끌기', '1타 내려베기'], ['a_up', 1, 300, 'out', '예비', '1타 내려베기', 80],
        ['a_mid', 1, 50, 'in', '휘두름', '1타 내려베기', 0, F], ['a_hit', 1, 50, 'lin', '맞음', '1타 내려베기', 100, { ...F, shake: 2 }],
        ['a_over', 1, 120, 'out', '넘침', '1타 내려베기', 0, { sm: 1, k0: 0.95, k1: 0.6 }], ['a_set', 1, 160, 'out', '끌려 한 걸음', '1타 내려베기'],
        ['b_mid', 1, 70, 'in', '휘두름', '2타 되돌려 올려베기', 0, F], ['b_hit', 1, 50, 'lin', '맞음', '2타 되돌려 올려베기', 90, { ...F, shake: 2 }],
        ['b_over', 1, 150, 'out', '넘침', '2타 되돌려 올려베기'],
        ['c_load', 1, 200, 'io', '예비', '3타 넘겨 내려찍기'], ['c_ch', 1, 320, 'lin', '힘 모으기', '3타 넘겨 내려찍기', 0, { shake: 1 }],
        ['c_mid', 1, 50, 'in', '휘두름', '3타 넘겨 내려찍기', 0, F], ['c_hit', 1, 50, 'lin', '맞음', '3타 넘겨 내려찍기', 160, { ...F, shake: 4 }],
        ['c_sink', 1, 340, 'out', '끝자세', '3타 넘겨 내려찍기'], ['pull', 1, 360, 'io', '뽑기', '복귀'], ['end', 1, 380, 'io', '대기', '대기'],
      ],
    };
    for (const k in CLIPS.giant_cleave.keys) CLIPS.giant_cleave.keys[k] = SHIFT(CLIPS.giant_cleave.keys[k], 5);   // 머리 뒤로 넘긴 대검이 화면 안에 남게
  }
  // 57) 거인 한손 망치 2연타: 망치를 몸 뒤로 크게 돌려 옆으로 후려치기(허리째 돌고 망치가 몸 앞을 한참 지나감) -> 그 힘으로 한 바퀴 머리 위로 돌려 내려찍기. 빈손은 반대쪽으로 크게 뻗어 균형
  {
    const W = WPN.ghammer;
    const G = { W, S: 1.35, AS: 1.2, hip: [14, 36], lean: 12, cl: 6, hd: -14, tw: 0.4, pt: 0.4, af: [15, 40], wa: 75, ab: [10, 25], ff: [24, GA], faf: 23, bf: [8, GA], fab: 23 };
    const D = { sm: 1, depth: 1, k0: 0.9, k1: 0.3 }, F = { sm: 1, k0: 0.97, k1: 0.5 };
    CLIPS.giant_hammer = {
      type: 'human', creature: 'giant', weapon: W, name: '거인 한손 망치 3연타 (옆으로 후려치기, 올려치기, 돌려 내려찍기)', trail: 'weapon_tip', ib: 12,
      keys: {
        guard: G,
        a_load:{ ...G, hip: [13, 37], lean: 8, cl: 2, hd: -12, tw: -2.4, pt: -1.4, af: [40, 20], wa: undefined, yaw: -165, pitch: 15, ab: [70, 40], ff: [25, GA], bf: [7, 56.2], fab: 40 },
        a_go:  { ...G, hip: [15.5, 38], lean: 14, cl: 4, hd: -12, tw: -0.4, pt: 0.6, af: [70, 10], wa: undefined, yaw: 100, pitch: 8, ab: [20, 40], ff: [26, GA], bf: [8, 56.2], fab: 40 },
        a_hit: { ...G, hip: [17.5, 38.5], lean: 16, cl: 4, hd: -12, tw: 2, pt: 1.4, af: [80, 0], wa: undefined, yaw: 10, pitch: 10, ab: [-50, 40], ff: [27, GA], bf: [9, 56.2], fab: 40 },
        a_over:{ ...G, hip: [19, 39], lean: 14, cl: 4, hd: -12, tw: 2.6, pt: 1.8, af: [70, 20], wa: undefined, yaw: -70, pitch: 8, ab: [-60, 40], ff: [27, GA], bf: [14, 55.8], fab: 50 },
        u_low: { ...G, hip: [19, 40], lean: 20, cl: 6, hd: -16, tw: 1, pt: 0.8, af: [20, 20], wa: 115, ab: [-40, 40], ff: [27, GA], bf: [13, GA] },
        u_mid: { ...G, hip: [20, 39], lean: 12, cl: 3, hd: -12, tw: 0.2, pt: 0.2, af: [70, 10], wa: 25, ab: [-20, 40], ff: [28, GA], bf: [13, GA] },
        u_hit: { ...G, hip: [20.5, 37], lean: -6, cl: -4, hd: -8, tw: -1.6, pt: -0.8, af: [130, 0], wa: -30, ab: [55, 50], ff: [28.5, GA], bf: [13, GA] },
        u_over:{ ...G, hip: [19.5, 36.6], lean: -12, cl: -6, hd: -6, tw: -2, pt: -1, af: [155, 30], wa: -85, ab: [60, 55], ff: [28, 55.6], faf: 10, bf: [11, GA] },
        b_up:  { ...G, hip: [19, 36.5], lean: -12, cl: -6, hd: -6, tw: -1.6, pt: -0.8, af: [152, 55], wa: -122, ab: [60, 50], ff: [28, 55.6], faf: 10, bf: [12, GA] },
        b_top: { ...G, hip: [18.8, 36.2], lean: -14, cl: -7, hd: -5, tw: -1.8, pt: -0.9, af: [158, 60], wa: -128, ab: [65, 50], ff: [28, 55.6], faf: 10, bf: [12, GA] },
        b_mid: { ...G, hip: [21, 38.5], lean: 20, cl: 8, hd: -12, tw: 0.6, pt: 0.4, af: [150, 10], wa: -45, ab: [20, 30], ff: [30, GA], bf: [12, 56.2], fab: 40 },
        b_hit: { ...G, hip: [23.5, 44.5], lean: 46, cl: 12, hd: -28, tw: 1.2, pt: 1, af: [92, 0], wa: 62, ab: [-55, 30], ff: [32, GA], bf: [13, 56.4], fab: 22 },
        b_reb: { ...G, hip: [23.5, 44], lean: 44, cl: 12, hd: -27, tw: 1.2, pt: 1, af: [94, 0], wa: 54, ab: [-50, 30], ff: [32, GA], bf: [13, 56.4], fab: 22 },
        b_set: { ...G, hip: [23.7, 44.8], lean: 47, cl: 12, hd: -29, tw: 1.2, pt: 1, af: [91, 0], wa: 63, ab: [-55, 30], ff: [32, GA], bf: [13, 56.4], fab: 22 },
        rec:   { ...G, hip: [22, 39], lean: 26, cl: 8, hd: -18, af: [40, 20], wa: 80, ab: [20, 25], ff: [31, GA], bf: [15, GA] },
        end:   SHIFT(G, 8),
      },
      start: ['guard', 260, '대기', '대기'],
      segs: [
        ['a_load', 1, 340, 'io', '예비', '1타 옆으로 후려치기', 80], ['a_go', 1, 60, 'in', '휘두름', '1타 옆으로 후려치기', 0, D],
        ['a_hit', 1, 50, 'lin', '맞음', '1타 옆으로 후려치기', 90, { ...D, shake: 2 }], ['a_over', 1, 180, 'out', '넘침', '1타 옆으로 후려치기', 0, D],
        ['u_low', 1, 160, 'io', '끌어내리기', '2타 올려치기'], ['u_mid', 1, 60, 'in', '휘두름', '2타 올려치기', 0, F],
        ['u_hit', 1, 50, 'lin', '맞음', '2타 올려치기', 90, { ...F, shake: 2 }], ['u_over', 1, 150, 'out', '넘침', '2타 올려치기'],
        ['b_up', 1, 200, 'io', '돌려 올리기', '3타 돌려 내려찍기'], ['b_top', 1, 220, 'out', '힘 모으기', '3타 돌려 내려찍기', 120, { shake: 1 }],
        ['b_mid', 1, 50, 'in', '휘두름', '3타 돌려 내려찍기', 0, F], ['b_hit', 1, 50, 'lin', '맞음', '3타 돌려 내려찍기', 120, { ...F, shake: 4 }],
        ['b_reb', 1, 60, 'out', '튕김', '3타 돌려 내려찍기'], ['b_set', 1, 320, 'in', '끝자세', '3타 돌려 내려찍기'],
        ['rec', 1, 380, 'io', '복귀', '복귀'], ['end', 1, 380, 'io', '대기', '대기'],
      ],
    };
    for (const k in CLIPS.giant_hammer.keys) CLIPS.giant_hammer.keys[k] = SHIFT(CLIPS.giant_hammer.keys[k], 3);   // 뒤로 휘두를 때 망치가 화면 안에 남게
  }
  // 59) 거인 한손 도끼 3연타: 어깨 위로 들어 비스듬히 내려찍어 도끼날이 땅을 물고 -> 뜯어내며 허리째 옆으로 휩쓸기(도끼가 몸 안쪽까지 돌아감) -> 뛰어올라 머리 위에서 내려찍고 빈 주먹으로 땅을 짚음
  {
    const W = WPN.gaxe;
    const G = { W, S: 1.35, AS: 1.2, hip: [13, 36], lean: 12, cl: 6, hd: -14, tw: 0.4, pt: 0.4, af: [20, 35], wa: 72, ab: [10, 25], ff: [23, GA], faf: 23, bf: [7, GA], fab: 23 };
    const F = { sm: 1, k0: 0.97, k1: 0.5 }, D = { sm: 1, depth: 1, k0: 0.9, k1: 0.3 };
    CLIPS.giant_axe = {
      type: 'human', creature: 'giant', weapon: W, name: '거인 한손 도끼 3연타 (내려찍기, 뜯어내며 휩쓸기, 뛰어 내려찍기)', trail: 'weapon_tip', ib: 12,
      keys: {
        guard: G,
        a_up:  { ...G, hip: [12.5, 35.6], lean: -10, cl: -6, hd: -6, tw: -2.2, pt: -1, af: [152, 55], wa: -122, ab: [55, 50], ff: [23.5, 55.6], faf: 10, bf: [6.5, 56.2], fab: 38 },
        a_ch:  { ...G, hip: [12.3, 35.4], lean: -12, cl: -7, hd: -5, tw: -2.3, pt: -1.1, af: [155, 58], wa: -126, ab: [58, 50], ff: [23.5, 55.6], faf: 10, bf: [6.5, 56.2], fab: 38 },
        a_mid: { ...G, hip: [15, 37], lean: 14, cl: 6, hd: -10, tw: 0.4, pt: 0.4, af: [150, 10], wa: -55, ab: [20, 40], ff: [25, GA] },
        a_hit: { ...G, hip: [18, 41.5], lean: 36, cl: 10, hd: -22, tw: 1.8, pt: 1, af: [95, 0], wa: 46, ab: [-60, 40], ff: [28.5, GA], bf: [8, 56.2], fab: 40 },
        a_bite:{ ...G, hip: [18.2, 41.9], lean: 37, cl: 10, hd: -23, tw: 1.8, pt: 1, af: [93, 0], wa: 47, ab: [-62, 40], ff: [28.5, GA], bf: [8, 56.2], fab: 40 },
        a_rip: { ...G, hip: [17, 40], lean: 22, cl: 6, hd: -16, tw: 0.6, pt: 0.4, af: [65, 35], wa: 25, ab: [-30, 40], ff: [28, GA], bf: [9, GA] },
        b_load:{ ...G, hip: [16.5, 39], lean: 10, cl: 2, hd: -12, tw: -2.4, pt: -1.4, af: [40, 20], wa: undefined, yaw: -160, pitch: 15, ab: [70, 40], ff: [28, GA], bf: [9, 56.2], fab: 40 },
        b_go:  { ...G, hip: [18.5, 39.5], lean: 14, cl: 4, hd: -12, tw: -0.4, pt: 0.6, af: [70, 10], wa: undefined, yaw: 100, pitch: 6, ab: [20, 40], ff: [29, GA], bf: [10, 56.2], fab: 40 },
        b_hit: { ...G, hip: [20, 40], lean: 16, cl: 4, hd: -12, tw: 2, pt: 1.4, af: [80, 0], wa: undefined, yaw: 10, pitch: 8, ab: [-50, 40], ff: [30, GA], bf: [11, 56.2], fab: 40 },
        b_over:{ ...G, hip: [21.5, 40.5], lean: 14, cl: 4, hd: -12, tw: 2.6, pt: 1.8, af: [70, 20], wa: undefined, yaw: -70, pitch: 6, ab: [-60, 40], ff: [30, GA], bf: [16, 55.8], fab: 50 },
        c_dip: { ...G, hip: [21.5, 44.5], lean: 24, cl: 8, hd: -16, tw: 0.2, pt: 0.2, af: [30, 60], wa: 100, ab: [-30, 40], ff: [30, GA], bf: [15, GA] },
        c_jump:{ ...G, hip: [24, 31], lean: -12, cl: -6, hd: -6, tw: -1, pt: -0.6, af: [152, 55], wa: -125, ab: [60, 50], ff: [31, 46.5], faf: 30, bf: [18, 44.5], fab: 60 },
        c_down:{ ...G, hip: [27, 35.5], lean: 22, cl: 8, hd: -12, tw: 0.6, pt: 0.4, af: [140, 10], wa: -35, ab: [30, 30], ff: [34, 52], faf: 20, bf: [20, 50], fab: 40 },
        c_hit: { ...G, hip: [28, 45], lean: 48, cl: 12, hd: -30, tw: 1.2, pt: 1, af: [92, 0], wa: 56, ab: [88, 5], ff: [36, GA], bf: [17, 56.4], fab: 22 },
        c_sink:{ ...G, hip: [28.2, 45.4], lean: 49, cl: 12, hd: -31, tw: 1.2, pt: 1, af: [90, 0], wa: 57, ab: [86, 5], ff: [36, GA], bf: [17, 56.4], fab: 22 },
        pull:  { ...G, hip: [26, 40], lean: 28, cl: 9, hd: -20, tw: 0.4, pt: 0.4, af: [40, 25], wa: 72, ab: [30, 25], ff: [35, GA], bf: [19, GA] },
        end:   SHIFT(G, 13),
      },
      start: ['guard', 260, '대기', '대기'],
      segs: [
        ['a_up', 1, 300, 'io', '예비', '1타 내려찍기', 60], ['a_ch', 1, 140, 'lin', '힘 모으기', '1타 내려찍기'],
        ['a_mid', 1, 50, 'in', '휘두름', '1타 내려찍기', 0, F], ['a_hit', 1, 50, 'lin', '맞음', '1타 내려찍기', 100, { ...F, shake: 2 }],
        ['a_bite', 1, 180, 'out', '날이 땅을 묾', '1타 내려찍기'], ['a_rip', 1, 120, 'in', '뜯어내기', '2타 휩쓸기', 0, { shake: 1 }],
        ['b_load', 1, 220, 'io', '예비', '2타 휩쓸기', 60], ['b_go', 1, 60, 'in', '휘두름', '2타 휩쓸기', 0, D],
        ['b_hit', 1, 50, 'lin', '맞음', '2타 휩쓸기', 90, { ...D, shake: 2 }], ['b_over', 1, 180, 'out', '넘침', '2타 휩쓸기', 0, D],
        ['c_dip', 1, 160, 'io', '웅크림', '3타 뛰어 내려찍기'], ['c_jump', 1, 160, 'out', '뛰어오름', '3타 뛰어 내려찍기', 80],
        ['c_down', 1, 50, 'in', '휘두름', '3타 뛰어 내려찍기', 0, F], ['c_hit', 1, 40, 'lin', '맞음', '3타 뛰어 내려찍기', 160, { ...F, shake: 4 }],
        ['c_sink', 1, 340, 'out', '끝자세', '3타 뛰어 내려찍기'], ['pull', 1, 360, 'io', '뽑기', '복귀'], ['end', 1, 380, 'io', '대기', '대기'],
      ],
    };
    for (const k in CLIPS.giant_axe.keys) CLIPS.giant_axe.keys[k] = SHIFT(CLIPS.giant_axe.keys[k], 3);
  }
  // 58) 거인 대검 끌며 걷기: 거인 걷기에 대검을 한 손으로 들고 칼끝을 땅에 끌게 함. 디딜 때마다 칼끝이 한 박자 늦게 끌려옴
  {
    const W = WPN.gcleaver, base = CLIPS.giantwalk;
    const fr0 = base.keys ? null : null;
    CLIPS.giant_drag = {
      ...base, weapon: W, name: '거인 대검 끌며 걷기 (제자리 한 사이클)', trail: 'weapon_tip',
      keys: Object.fromEntries(Object.entries(base.keys).map(([k, p], i) => [k, { ...p, W, af: [12 + (p.af ? p.af[0] - 8 : 0) * 0.4, 12], wa: 158 + 3 * Math.sin(i / 8 * TAU - 1), two: 0 }])),
    };
  }

  // 키 하나 끼워 넣기: after 키 다음 구간 앞에 새 키와 구간을 넣음
  const INS = (id, before, name, pose, seg) => {
    const c = CLIPS[id]; c.keys[name] = pose;
    const i = c.segs.findIndex(sg => sg[0] === before); c.segs.splice(i, 0, [name, ...seg]);
  };
  // 대검 1타 끝(앞 아래)에서 2타 예비(뒤 아래)로 갈 때 칼이 땅을 뚫지 않게: 손목을 돌려 칼을 눕혀 다리 옆으로 지나가는 장
  INS('great3', 'b_load', 'b_pass', { ...CLIPS.great3.keys.a_fol, hip: [25, 43.5], lean: 16, af: [15, 25], wr: 100 }, [1, 60, 'io', '예비', '2타 크게 올려베기']);
  CLIPS.great3.segs.find(sg => sg[0] === 'b_load').splice(2, 1, 100);
  Object.assign(CLIPS.great3.keys.a_up, { hip: [26.5, 42.6] });

  // 제자리 반복 동작은 몸이 실제로 앞으로 가지 않으므로, 머리띠가 뒤로 날리도록 바람 값을 줌
  CLIPS.run.wind = 0.9; CLIPS.walk.wind = 0.3; CLIPS.were.tail = true;

  // ======== 이어 보기: 여러 클립을 실제로 이어 붙인 클립 ========
  // 각 부분의 시작 골반 x를 앞 부분의 끝 골반 x에 맞춰 옮기고(이동 거리 누적), 마지막 포즈와 첫 포즈가 다르면 그 사이에 섞는 장을 하나 넣음
  // 마지막에 전체를 옮겨 화면 가운데에 오게 함. 이어지는 곳이 튀는지 직접 확인하는 용도
  const CHAIN = (id, name, parts, blendMs = 110, nudge = 0) => {
    const keys = {}, segs = []; let start = null, last = null, dxAll = 0, weapon = null, creature = null;
    const SH = (p, dx) => ({ ...p, hip: [p.hip[0] + dx, p.hip[1]], ...(p.ff ? { ff: [p.ff[0] + dx, p.ff[1]] } : {}), ...(p.bf ? { bf: [p.bf[0] + dx, p.bf[1]] } : {}), ...(p.arrow ? { arrow: [p.arrow[0] + dx, p.arrow[1]] } : {}) });
    parts.forEach((pt, n) => {
      const c = CLIPS[pt.id], pre = 'p' + n + '_';
      weapon = weapon || c.weapon; creature = creature || c.creature;
      let ss = c.segs.map(s => s.slice());
      if (pt.reps) for (let r = 1; r < pt.reps; r++) ss = ss.concat(c.segs.map(s => s.slice()), [[c.start[0], 1, c.start[1], 'lin', c.start[2], c.start[3]]]);
      let first = [c.start[0], 1, c.start[1], 'lin', c.start[2], c.start[3]];
      if (pt.from && pt.from !== c.start[0]) { const i = ss.findIndex(s => s[0] === pt.from); first = ss[i]; ss = ss.slice(i + 1); }
      if (pt.to) { const i = ss.findIndex(s => s[0] === pt.to); ss = ss.slice(0, i + 1); }
      const p0 = c.keys[first[0]], dx = last ? last.hip[0] - p0.hip[0] : 0;
      for (const k in c.keys) keys[pre + k] = SH(c.keys[k], dx);
      if (!last) start = [pre + first[0], first[2], first[4], first[5]];
      else {
        const lastS = SOLVE[c.type](last), nowS = SOLVE[c.type](keys[pre + first[0]]);
        let m = 0; for (const k in lastS) if (Array.isArray(lastS[k]) && nowS[k] && typeof lastS[k][0] === 'number') m = Math.max(m, Math.hypot(lastS[k][0] - nowS[k][0], lastS[k][1] - nowS[k][1]));
        segs.push([pre + first[0], 1, m < 1 ? first[2] : blendMs, 'io', m < 1 ? first[4] : '잇기', m < 1 ? first[5] : '잇는 장']);
      }
      ss.forEach(s => { const t = s.slice(); t[0] = pre + s[0]; segs.push(t); });
      last = keys[segs.length ? segs[segs.length - 1][0] : start[0]];
    });
    // 화면 가운데로: 골반 x의 가장 왼쪽과 오른쪽 가운데가 32에 오게
    const xs = Object.values(keys).map(p => p.hip[0]), mid = (Math.min(...xs) + Math.max(...xs)) / 2 - 30 - nudge;
    for (const k in keys) keys[k] = SH(keys[k], -mid);
    CLIPS[id] = { type: 'human', name, trail: 'hip', ib: 12, keys, start, segs, chain: parts.map(p => p.id), ...(weapon ? { weapon } : {}), ...(creature ? { creature } : {}) };
  };
  CHAIN('ch_move', '이어 보기: 달리기 -> 멈추기 -> 돌아서기', [{ id: 'run', reps: 2 }, { id: 'runstop', from: 'r0' }, { id: 'turn', from: 'idle' }]);
  CHAIN('ch_sword', '이어 보기: 칼 들기 -> 한손검 3연타 -> 칼 내리기', [{ id: 'ready', to: 'guard' }, { id: 'sword3' }, { id: 'ready', from: 'guard' }]);
  CHAIN('ch_dodge', '이어 보기: 뒤로 빠지기 -> 대시 -> 맨손 5연타', [{ id: 'backstep' }, { id: 'dash' }, { id: 'fist5' }]);
  CHAIN('ch_down', '이어 보기: 세게 맞기 -> 날아가 쓰러졌다 일어나기', [{ id: 'hurt', from: 'idle2' }, { id: 'getup' }], 110, 6);

  // 끊김 줄이기: 느린 구간의 큰 움직임에 사이 장 넣기 (반복 사이클은 이미 고르게 나뉘어 있어 제외)
  for (const id of ['jump', 'roll', 'punch', 'hit', 'sword3', 'great3', 'spear3', 'hammer3', 'hsword', 'hgreat', 'haxe', 'giant', 'were', 'beastslam', 'flyer', 'slime', 'lunge']) CLIPS[id].ib = 12;

  // 클립 -> 스프라이트 프레임 목록
  // c.ib(사이 장 기준 px): 느린 구간(한 장 70ms 이상)에서 관절이 이 거리보다 많이 움직이면 사이 장을 넣어 2~3장으로 나눔(전체 시간은 그대로)
  // 사이 장은 앞뒤 키까지 보는 곡선(카디널 스플라인)으로 계산해 손과 무기 끝이 직선이 아니라 호를 그리며 지나감
  // 빠른 휘두름(70ms 미만)과 스미어 장은 그대로 한 장: 게임답게 빠른 건 빠르게
  const maxMove = (c, a, b) => {
    const ja = SOLVE[c.type](a), jb = SOLVE[c.type](b); let m = 0;
    for (const k in ja) if (Array.isArray(ja[k]) && jb[k] && typeof ja[k][0] === 'number') m = Math.max(m, Math.hypot(ja[k][0] - jb[k][0], ja[k][1] - jb[k][1]));
    return m;
  };
  function spline(P, A, B, N, t, ten) {
    // 카디널 스플라인: A에서 B로, 기울기는 (B-P), (N-A)에 ten을 곱함. 숫자와 숫자 배열만
    const h1 = 2 * t * t * t - 3 * t * t + 1, h2 = -2 * t * t * t + 3 * t * t, h3 = t * t * t - 2 * t * t + t, h4 = t * t * t - t * t;
    const f = (p, a, b, n) => h1 * a + h2 * b + h3 * ten * (b - p) + h4 * ten * (n - a);
    const o = {};
    for (const k of new Set([...Object.keys(A), ...Object.keys(B)])) {
      const a = A[k] ?? B[k], b = B[k] ?? A[k], p = P[k] ?? a, n = N[k] ?? b;
      if (Array.isArray(a)) o[k] = a.map((v, i) => Array.isArray(v) ? v.map((w, j) => f(p[i]?.[j] ?? w, w, b[i][j], n[i]?.[j] ?? b[i][j])) : f(p[i] ?? v, v, b[i], n[i] ?? b[i]));
      else o[k] = typeof a === 'number' ? f(typeof p === 'number' ? p : a, a, b, typeof n === 'number' ? n : b) : a;
    }
    // 발이 땅을 뚫지 않게: 두 키 중 더 낮은 발목 높이까지만
    for (const k of ['ff', 'bf']) if (o[k] && a_ok(A[k]) && a_ok(B[k])) o[k][1] = Math.min(o[k][1], Math.max(A[k][1], B[k][1]));
    return o;
  }
  const a_ok = v => Array.isArray(v) && typeof v[1] === 'number';
  function frames(id) {
    const c = CLIPS[id], out = [];
    let cur = c.keys[c.start[0]], prevKey = cur, prevHold = 1;
    out.push({ pose: cur, ms: c.start[1], phase: c.start[2], beat: c.start[3], key: c.start[0] });
    c.segs.forEach(([to, n, ms, e, phase, beat, hold, opt], si) => {
      const b = c.keys[to], nx = c.segs[si + 1] ? c.keys[c.segs[si + 1][0]] : b;
      let N = n, M = ms, sp = false;
      if (c.ib && !opt?.sm && n === 1 && ms >= 70) {
        const d = maxMove(c, cur, b);
        if (d > c.ib && ms >= 70) { N = Math.max(1, Math.min(3, Math.ceil(d / c.ib), Math.floor(ms / 35))); M = Math.round(ms / N); sp = N > 1; }
      }
      // 멈춘 장(hold)에서 출발하거나 멈춘 장으로 들어가면 그 끝의 기울기를 줄여 부드럽게 서고 출발함
      const P = prevHold ? cur : prevKey, Nn = hold ? b : nx;
      for (let i = 1; i <= N; i++) {
        const t = ease[e](i / N);
        const pose = sp && i < N ? spline(P, cur, b, Nn, t, 0.5) : mix(cur, b, t);
        const f = { pose, ms: (sp ? (i === N ? ms - M * (N - 1) : M) : ms) + (i === N && hold ? hold : 0), phase, beat, key: i === N ? to : null };
        if (sp && i < N) f.ib = true;
        if (opt?.sm) f.smear = smearPoly(c, cur, b, ease[e]((i - 1) / N), ease[e](i / N), opt);
        if (opt?.shake) f.shake = opt.shake;
        out.push(f);
      }
      prevKey = cur; prevHold = hold || 0; cur = b;
    });
    if (c.type === 'human' && (c.tail || OPT.scarf)) chains(c, out);
    return out;
  }
  // ---------- 따라오는 부분 (머리띠 꼬리, 꼬리) ----------
  // Celeste 머리카락 방식: 점 5개 사슬. 첫 점은 몸에 붙고, 나머지 점은 '앞 점 + 늘어지는 방향'으로 조금씩 따라가며 앞 점과의 거리는 정해진 길이를 넘지 않음
  // 물리 계산은 아니지만 몸이 움직이면 늦게 따라오고(겹침 동작), 멈추면 한 박자 뒤에 멈춤(따라오기). 반복 동작은 두 바퀴 돌려 두 번째 바퀴 값을 씀
  const OPT = { scarf: false };
  function chains(c, out) {
    const defs = [];
    if (OPT.scarf || c.scarf) defs.push({ name: 'scarf', n: 5, len: 2.3, k: 0.45, hang: [-1.1, 0.9], anchor: j => { const f = j.eye[0] >= j.head[0] ? 1 : -1; return [j.head[0] - 3.2 * f, j.head[1] - 1]; } });
    if (c.tail) defs.push({ name: 'tail', n: 5, len: 2.4, k: 0.35, hang: [-1.4, 0.5], anchor: j => { const f = j.eye[0] >= j.head[0] ? 1 : -1; return [j.hip[0] - 1.5 * f, j.hip[1] - 0.5]; } });
    const J = out.map(f => SOLVE.human(f.pose));
    for (const d of defs) {
      let P = null, prevA = null;
      const passes = c.loop ? 2 : 1;
      for (let pass = 0; pass < passes; pass++) out.forEach((f, i) => {
        const j = J[i], A = d.anchor(j), face = j.eye[0] >= j.head[0] ? 1 : -1;
        if (!P) { P = [A]; for (let q = 1; q < d.n; q++) P.push([A[0] + d.hang[0] * face * q * 1.4, A[1] + d.hang[1] * q * 1.4]); prevA = A; }
        // 한 장이 보이는 동안(ms) 사슬이 따라가는 걸음 수. 짧은 장에서는 덜 따라가서 늦게 보이고, 오래 멈춘 장에서는 가라앉음
        const steps = Math.max(1, Math.round(f.ms / 45)), wind = c.wind ?? 0;
        P[0] = A;
        for (let s = 1; s <= steps; s++) {
          for (let q = 1; q < d.n; q++) {
            const t = [P[q - 1][0] + (d.hang[0] - wind) * face * d.len, P[q - 1][1] + (d.hang[1] - wind * 0.3) * d.len];
            P[q] = [P[q][0] + (t[0] - P[q][0]) * d.k, P[q][1] + (t[1] - P[q][1]) * d.k];
            const dx = P[q][0] - P[q - 1][0], dy = P[q][1] - P[q - 1][1], L = Math.hypot(dx, dy);
            if (L > d.len) { P[q] = [P[q - 1][0] + dx / L * d.len, P[q - 1][1] + dy / L * d.len]; }
            if (P[q][1] > GROUND - 0.5) P[q][1] = GROUND - 0.5;
          }
        }
        if (pass === passes - 1) (f.chains = f.chains || {})[d.name] = P.map(p => [p[0], p[1]]);
        prevA = A;
      });
    }
  }
  // 스미어: 앞 프레임에서 이 프레임까지 무기가 쓸고 간 면. 앞쪽(지금)은 넓고 꼬리(예전)는 가늘게
  function smearPoly(c, a, b, t0, t1, opt) {
    if (opt.thrust) {  // 찌르기: 앞 프레임 끝 위치(가늘게)에서 지금 날 뒤(넓게)까지 쐐기 모양
      const p = SOLVE[c.type](mix(a, b, t0)).weapon_tip, j = SOLVE[c.type](mix(a, b, t1)), t = j.weapon_tip, g = j.weapon_grip;
      const L = Math.hypot(t[0] - g[0], t[1] - g[1]) || 1, d = [(t[0] - g[0]) / L, (t[1] - g[1]) / L], n = [-d[1], d[0]];
      const e = add(t, d, -4.5);
      return [add(p, n, -0.6), add(p, n, 0.6), add(e, n, 2.2), add(e, n, -2.2)];
    }
    const N = opt.n ?? 7, outer = [], inner = [], zs = [];
    const k0 = opt.k0 ?? 0.92, k1 = opt.k1 ?? 0.45;   // 무기 길이 중 스미어 안쪽 끝 위치 (꼬리, 앞쪽)
    const from = opt.from ?? 0;                        // 0이면 앞 프레임 위치부터, 0.5면 중간부터
    const ja = opt.ja ?? 'weapon_grip', jb = opt.jb ?? 'weapon_tip', ext = opt.ext ?? 0;  // 손톱·주먹은 팔꿈치 -> 손 + ext
    for (let i = 0; i <= N; i++) {
      const u = i / N, t = t0 + (t1 - t0) * (from + (1 - from) * u);
      const j = SOLVE[c.type](mix(a, b, t)), g = j[ja], h = j[jb], k = k0 + (k1 - k0) * u;
      const l = Math.hypot(h[0] - g[0], h[1] - g[1]) || 1, tip = [h[0] + (h[0] - g[0]) / l * ext, h[1] + (h[1] - g[1]) / l * ext];
      outer.push(tip); inner.push([g[0] + (tip[0] - g[0]) * k, g[1] + (tip[1] - g[1]) * k]); zs.push(j.weapon_depth ?? 1);
    }
    if (!opt.depth) return outer.concat(inner.reverse());
    // 깊이가 있는 휩쓸기: 몸 뒤로 지나가는 조각과 몸 앞을 지나는 조각을 나눠 그림
    const back = [], front = [];
    for (let i = 0; i < N; i++) (zs[i] + zs[i + 1] < -0.2 ? back : front).push([outer[i], outer[i + 1], inner[i + 1], inner[i]]);
    return { back, front };
  }
  const solve = (id, pose) => SOLVE[CLIPS[id].type](pose);

  const KIND = { human: '사람(맨손)', quad: '네발 짐승', flyer: '날개 달린 괴물', slime: '슬라임' };
  function exportJSON(id) {
    const c = CLIPS[id], fs = frames(id);
    const r = p => [Math.round(p[0]), Math.round(p[1])];
    return {
      clip: id, name: c.name, skeleton: c.type, skeleton_name: c.weapon ? '사람(무기 ' + c.weapon.name + ')' : KIND[c.type], canvas: [SIZE, SIZE], facing: 'right', ground_y: GROUND, origin: 'top-left, y down',
      loop: !!c.loop, total_ms: fs.reduce((s, f) => s + f.ms, 0), ...(c.weapon ? { weapon: c.weapon } : {}),
      frames: fs.map((f, i) => {
        const j = solve(id, f.pose), o = {};
        for (const k in j) o[k] = typeof j[k] === 'number' ? Math.round(j[k] * 100) / 100 : r(j[k]);
        if (f.chains) for (const n in f.chains) f.chains[n].forEach((p, q) => { if (q) o[n + '_' + q] = r(p); });
        return { frame: i + 1, ms: f.ms, beat: f.beat, phase: f.phase, ...(f.smear ? { smear: true } : {}), ...(f.shake ? { screen_shake_px: f.shake } : {}), joints: o };
      }),
    };
  }

  // ---------- 픽셀 그리기 (RGBA 버퍼, 너비 w) ----------
  const COL = {
    back: [70, 110, 190, 255], front: [255, 140, 60, 255], body: [235, 235, 225, 255],
    accent: [250, 205, 60, 255], tip: [230, 50, 50, 255], joint: [255, 255, 255, 255],
    wingB: [70, 110, 190, 255], memB: [45, 70, 120, 255], memF: [150, 90, 50, 255],
    slime: [110, 220, 150, 255], mass: [88, 84, 76, 255], memFF: [120, 72, 40, 255], memBF: [40, 58, 96, 255], slimeIn: [40, 120, 80, 255], eye: [20, 30, 25, 255],
  };
  function px(buf, w, x, y, c) {
    x = Math.round(x); y = Math.round(y);
    if (x < 0 || y < 0 || x >= w || y >= w) return;
    const i = (y * w + x) * 4; buf[i] = c[0]; buf[i + 1] = c[1]; buf[i + 2] = c[2]; buf[i + 3] = c[3];
  }
  function line(buf, w, a, b, c) {
    let x0 = Math.round(a[0]), y0 = Math.round(a[1]); const x1 = Math.round(b[0]), y1 = Math.round(b[1]);
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    for (;;) {
      px(buf, w, x0, y0, c);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) { err += dy; x0 += sx; }
      if (e2 <= dx) { err += dx; y0 += sy; }
    }
  }
  function circle(buf, w, ctr, r, c) {
    const cx = Math.round(ctr[0]), cy = Math.round(ctr[1]);
    let x = r, y = 0, e = 1 - r;
    while (x >= y) {
      for (const [a, b] of [[x, y], [y, x], [-y, x], [-x, y], [-x, -y], [-y, -x], [y, -x], [x, -y]]) px(buf, w, cx + a, cy + b, c);
      y++;
      if (e < 0) e += 2 * y + 1; else { x--; e += 2 * (y - x) + 1; }
    }
  }
  function fillPoly(buf, w, pts, c, ymax) {
    const ys = pts.map(p => p[1]), y0 = Math.max(0, Math.floor(Math.min(...ys))), y1 = Math.min(ymax ?? (w - 1), w - 1, Math.ceil(Math.max(...ys)));
    for (let y = y0; y <= y1; y++) {
      const yy = y + 0.5, xs = [];
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length];
        if ((a[1] <= yy && b[1] > yy) || (b[1] <= yy && a[1] > yy)) xs.push(a[0] + (yy - a[1]) / (b[1] - a[1]) * (b[0] - a[0]));
      }
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) px(buf, w, x, y, c);
    }
  }
  function disc(buf, w, c, r, col, inner) {   // 속이 찬 원(마법 구슬). 가운데는 밝게
    for (let y = -Math.ceil(r); y <= Math.ceil(r); y++) for (let x = -Math.ceil(r); x <= Math.ceil(r); x++) {
      const d = Math.hypot(x, y); if (d <= r + 0.3) px(buf, w, c[0] + x, c[1] + y, d < r * 0.45 ? inner : col);
    }
  }
  const WC = { wall: [62, 66, 62, 255], orb: [120, 200, 255, 255], orbIn: [235, 250, 255, 255], steel: [205, 215, 228, 255], edge: [120, 132, 152, 255], wood: [150, 100, 55, 255], gold: [250, 205, 60, 255], smear: [214, 236, 255, 255], smearB: [120, 150, 175, 255], claw: [245, 245, 235, 255], fur: [96, 80, 70, 255], skin: [110, 96, 84, 255] };
  function drawWeapon(buf, w, j, W) {
    const g = j.weapon_grip, t = j.weapon_tip, b = j.weapon_butt;
    const L = Math.hypot(t[0] - g[0], t[1] - g[1]) || 1, d = [(t[0] - g[0]) / L, (t[1] - g[1]) / L], n = [-d[1], d[0]];
    const at = s => add(g, d, s);
    if (W.kind === 'bow') {   // 활대(갈색 곡선), 시위(흰 선), 화살(회색, 촉은 흰색)
      const bl = Math.hypot(j.bow_bottom[0] - j.bow_top[0], j.bow_bottom[1] - j.bow_top[1]) || 1, nn = [(j.bow_bottom[0] - j.bow_top[0]) / bl, (j.bow_bottom[1] - j.bow_top[1]) / bl], d = [nn[1], -nn[0]];
      const top = j.bow_top, bot = j.bow_bottom, mid = add(g, d, 1.2);
      line(buf, w, top, mid, WC.wood); line(buf, w, mid, bot, WC.wood);
      line(buf, w, top, j.string, COL.body); line(buf, w, j.string, bot, COL.body);
      if (j.arrow_nock) { line(buf, w, j.arrow_nock, t, WC.edge); px(buf, w, t[0], t[1], WC.steel); }
      if (j.arrow_fly) { const a = j.arrow_fly; line(buf, w, [a[0] - 9, a[1]], a, WC.edge); px(buf, w, a[0], a[1], WC.steel); px(buf, w, a[0] - 9, a[1] - 1, COL.tip); }
      return;
    }
    if (W.kind === 'sword' || W.kind === 'great') {
      const gw = W.kind === 'great' ? 3 : 2;
      line(buf, w, b, at(0.5), WC.wood);
      line(buf, w, add(at(1), n, -gw), add(at(1), n, gw), WC.gold);
      line(buf, w, at(2), t, WC.steel);
      if (W.kind === 'great') line(buf, w, add(at(2), n, 1), add(add(t, d, -2), n, 1), WC.edge);
      if (W.bw) {   // 넓은 칼날(거인 대검): 날 끝으로 갈수록 살짝 넓어지는 넓적한 날, 아래쪽 가장자리는 어둡게
        fillPoly(buf, w, [add(at(2), n, -W.bw * 0.7), add(add(t, d, -1.5), n, -W.bw), add(t, n, -W.bw * 0.4), t, add(at(2), n, W.bw * 0.5)], WC.steel);
        line(buf, w, add(at(2), n, -W.bw * 0.7), add(add(t, d, -1.5), n, -W.bw), WC.edge);
      }
    } else if (W.kind === 'spear') {
      line(buf, w, b, add(t, d, -4), WC.wood);
      fillPoly(buf, w, [add(t, d, 0.6), add(add(t, d, -4.5), n, 1.8), add(add(t, d, -4.5), n, -1.8)], WC.steel);
      line(buf, w, add(t, d, -4), t, WC.edge);
    } else if (W.kind === 'axe') {
      line(buf, w, b, add(t, d, 1), WC.wood);
      const hs = W.hs ?? 1, h = [add(add(t, d, -3 * hs), n, 0.5), add(add(t, d, -4 * hs), n, 5 * hs), add(add(t, d, 1.5 * hs), n, 5.5 * hs), add(add(t, d, 1), n, 0.5)];
      fillPoly(buf, w, h, WC.steel); line(buf, w, h[1], h[2], WC.edge);
    } else if (W.kind === 'scythe') {
      // 사신 낫: 긴 자루 끝에서 날이 옆(+n, 휘두르는 쪽)으로 뻗고 자루 쪽으로 휘어 들어옴. 바깥 등은 어두운 색, 안쪽 날은 밝은 색
      line(buf, w, b, add(t, d, 0.5), WC.wood);
      const P = (a, c) => add(add(t, d, a), n, c);
      const back = [P(1, 0), P(0.5, 3), P(-1, 6), P(-3.5, 8.5), P(-7, 10)], edge = [P(-1.5, 1), P(-2, 3.5), P(-3.5, 6), P(-7, 10)];
      fillPoly(buf, w, [...back, ...edge.slice(0, -1).reverse()], WC.steel);
      for (let i = 0; i + 1 < back.length; i++) line(buf, w, back[i], back[i + 1], WC.edge);
      px(buf, w, P(-7, 10)[0], P(-7, 10)[1], COL.tip);
    } else if (W.kind === 'halberd') {
      // 할버드: 맨 위 찌르는 창끝, 한쪽(+n, 휘두르는 쪽)에 도끼날, 반대쪽(-n)에 갈고리
      line(buf, w, b, add(t, d, -3), WC.wood);
      fillPoly(buf, w, [add(t, d, 0.6), add(add(t, d, -3.5), n, 1.3), add(add(t, d, -3.5), n, -1.3)], WC.steel);
      const A = (a, c) => add(add(t, d, a), n, c);
      const blade = [A(-4, 0.5), A(-3, 4.5), A(-6, 5.5), A(-10, 4.5), A(-9, 0.5)];
      fillPoly(buf, w, blade, WC.steel); line(buf, w, blade[1], blade[3], WC.edge); line(buf, w, blade[1], blade[2], WC.edge); line(buf, w, blade[2], blade[3], WC.edge);
      line(buf, w, A(-6, -0.5), A(-4.5, -3.5), WC.steel); px(buf, w, A(-4, -4)[0], A(-4, -4)[1], WC.edge);
    } else if (W.kind === 'hammer') {
      line(buf, w, b, t, WC.wood);
      const hs = W.hs ?? 1, h = [add(add(t, d, -2 * hs), n, -3.5 * hs), add(add(t, d, -2 * hs), n, 3.5 * hs), add(add(t, d, 2.5 * hs), n, 3.5 * hs), add(add(t, d, 2.5 * hs), n, -3.5 * hs)];
      fillPoly(buf, w, h, WC.steel);
      h.forEach((p, i) => line(buf, w, p, h[(i + 1) % 4], WC.edge));
    }
  }
  const DRAW = {
    human(buf, w, j) {
      const C = DRAW._C, behind = j.weapon_grip && DRAW._W && (j.weapon_depth ?? 0) < -0.2;
      if (behind) drawWeapon(buf, w, j, DRAW._W);
      if (C === 'giant') {  // 거인: 몸통 덩어리
        const n = [j.neck[0] - j.hip[0], j.neck[1] - j.hip[1]], L = Math.hypot(...n), u = [-n[1] / L, n[0] / L];
        fillPoly(buf, w, [add(j.hip, u, 3), add(j.chest, u, 5), add(j.neck, u, 4), add(j.neck, u, -4), add(j.chest, u, -6), add(j.hip, u, -4)], COL.mass);
      }
      if (C === 'were') {   // 웨어울프: 등 털 덩어리
        const n = [j.neck[0] - j.hip[0], j.neck[1] - j.hip[1]], L = Math.hypot(...n), u = [-n[1] / L, n[0] / L];
        fillPoly(buf, w, [add(j.hip, u, 2), add(j.chest, u, 3.5), add(j.neck, u, 3), add(j.neck, u, -3.5), add(j.chest, u, -4.5), add(j.hip, u, -3)], WC.fur);
      }
      line(buf, w, j.shoulder_back, j.elbow_back, COL.back); line(buf, w, j.elbow_back, j.hand_back, COL.back);
      line(buf, w, j.hip_back, j.knee_back, COL.back); line(buf, w, j.knee_back, j.foot_back, COL.back); line(buf, w, j.foot_back, j.toe_back, COL.back);
      line(buf, w, j.hip, j.chest, COL.body); line(buf, w, j.chest, j.neck, COL.body);
      line(buf, w, j.shoulder_back, j.shoulder, COL.body); line(buf, w, j.hip_back, j.hip_front, COL.body);
      circle(buf, w, j.head, C === 'giant' ? 5 : 4, COL.body); px(buf, w, j.eye[0], j.eye[1], COL.tip);
      if (C === 'were') {   // 주둥이와 귀
        const f = [j.eye[0] - j.head[0], j.eye[1] - j.head[1]], L = Math.hypot(...f) || 1, d = [f[0] / L, f[1] / L], n = [d[1], -d[0]];
        fillPoly(buf, w, [add(add(j.head, d, 2.5), n, 1.5), add(add(j.head, d, 7.5), n, 0.5), add(add(j.head, d, 7), n, -1.5), add(add(j.head, d, 2.5), n, -2.5)], COL.body);
        line(buf, w, add(add(j.head, d, -1), n, 3), add(add(j.head, d, -2.5), n, 6.5), COL.body);
        line(buf, w, add(add(j.head, d, 1), n, 3.5), add(add(j.head, d, 0), n, 7), COL.body);
      }
      if (C) DRAW._hand(buf, w, j, 'back');
      line(buf, w, j.hip_front, j.knee_front, COL.front); line(buf, w, j.knee_front, j.foot_front, COL.front); line(buf, w, j.foot_front, j.toe_front, COL.front);
      if (DRAW._F) DRAW._F.forEach(q => fillPoly(buf, w, q, WC.smear, GROUND));
      if (j.weapon_grip && DRAW._W && !behind) drawWeapon(buf, w, j, DRAW._W);
      line(buf, w, j.shoulder, j.elbow_front, COL.front); line(buf, w, j.elbow_front, j.hand_front, COL.front);
      if (C) DRAW._hand(buf, w, j, 'front');
      for (const k of ['neck', 'hip', 'chest', 'elbow_front', 'hand_front', 'knee_front', 'foot_front']) px(buf, w, j[k][0], j[k][1], COL.joint);
    },
    // 거인의 큰 주먹, 웨어울프의 손톱 세 개
    _hand(buf, w, j, side) {
      const e = j['elbow_' + side], h = j['hand_' + side], L = Math.hypot(h[0] - e[0], h[1] - e[1]) || 1, d = [(h[0] - e[0]) / L, (h[1] - e[1]) / L], n = [-d[1], d[0]];
      const c = side === 'front' ? COL.front : COL.back;
      if (DRAW._C === 'giant') { fillPoly(buf, w, [add(add(h, d, -1), n, -2), add(add(h, d, -1), n, 2), add(add(h, d, 2.5), n, 2), add(add(h, d, 2.5), n, -2)], c); }
      if (DRAW._C === 'were') for (const o of [-1.5, 0, 1.5]) line(buf, w, add(h, n, o * 0.6), add(add(h, d, 4), n, o), WC.claw);
    },
    quad(buf, w, j) {
      line(buf, w, add(j.chest, [-1, -1]), j.front_far_elbow, COL.back); line(buf, w, j.front_far_elbow, j.front_far_foot, COL.back);
      line(buf, w, add(j.hip, [-1, -1]), j.hind_far_knee, COL.back); line(buf, w, j.hind_far_knee, j.hind_far_foot, COL.back);
      line(buf, w, j.hip, j.tail_mid, COL.body); line(buf, w, j.tail_mid, j.tail_tip, COL.body);
      const bodyP = [j.hip, j.spine_mid, j.chest, j.belly_front, j.belly_mid, j.belly_back];
      fillPoly(buf, w, bodyP, COL.mass);
      line(buf, w, j.hip, j.spine_mid, COL.body); line(buf, w, j.spine_mid, j.chest, COL.body);
      line(buf, w, j.belly_back, j.belly_mid, COL.body); line(buf, w, j.belly_mid, j.belly_front, COL.body);
      line(buf, w, j.chest, j.belly_front, COL.body); line(buf, w, j.hip, j.belly_back, COL.body);
      line(buf, w, j.chest, j.head, COL.body); line(buf, w, j.belly_front, j.head, COL.body);
      circle(buf, w, j.head, 4, COL.body);
      line(buf, w, j.head, j.snout, COL.body); line(buf, w, j.head, j.jaw, COL.tip); line(buf, w, j.head, j.horn, COL.accent);
      line(buf, w, j.hip, j.hind_near_knee, COL.front); line(buf, w, j.hind_near_knee, j.hind_near_foot, COL.front);
      line(buf, w, j.chest, j.front_near_elbow, COL.front); line(buf, w, j.front_near_elbow, j.front_near_foot, COL.front);
      for (const k of ['hip', 'chest', 'spine_mid', 'front_near_elbow', 'hind_near_knee']) px(buf, w, j[k][0], j[k][1], COL.joint);
    },
    flyer(buf, w, j) {
      const mid = [(j.body[0] + j.hip[0]) / 2, (j.body[1] + j.hip[1]) / 2];
      fillPoly(buf, w, [j.body, j.wing_far_elbow, j.wing_far_wrist, j.wing_far_tip, mid, j.hip], COL.memBF);
      line(buf, w, j.wing_far_tip, mid, COL.memB); line(buf, w, j.wing_far_wrist, j.hip, COL.memB);
      line(buf, w, add(j.body, [-1, -1]), j.wing_far_elbow, COL.wingB); line(buf, w, j.wing_far_elbow, j.wing_far_wrist, COL.wingB); line(buf, w, j.wing_far_wrist, j.wing_far_tip, COL.wingB);
      line(buf, w, add(j.hip, [-1, 0]), j.knee_far, COL.back); line(buf, w, j.knee_far, j.foot_far, COL.back);
      line(buf, w, j.hip, j.tail_mid, COL.body); line(buf, w, j.tail_mid, j.tail_tip, COL.body);
      line(buf, w, j.body, j.hip, COL.body); line(buf, w, add(j.body, [0, 1]), add(j.hip, [0, 1]), COL.body);
      line(buf, w, j.body, j.head, COL.body); circle(buf, w, j.head, 2, COL.body);
      line(buf, w, j.head, j.snout, COL.body); line(buf, w, j.head, j.jaw, COL.tip);
      line(buf, w, j.hip, j.knee_near, COL.front); line(buf, w, j.knee_near, j.foot_near, COL.front);
      fillPoly(buf, w, [j.body, j.wing_near_elbow, j.wing_near_wrist, j.wing_near_tip, mid, j.hip], COL.memFF);
      line(buf, w, j.wing_near_tip, mid, COL.memF); line(buf, w, j.wing_near_wrist, j.hip, COL.memF);
      line(buf, w, j.body, j.wing_near_elbow, COL.front); line(buf, w, j.wing_near_elbow, j.wing_near_wrist, COL.front); line(buf, w, j.wing_near_wrist, j.wing_near_tip, COL.front);
      for (const k of ['body', 'hip', 'wing_near_elbow', 'wing_near_wrist', 'knee_near']) px(buf, w, j[k][0], j[k][1], COL.joint);
      px(buf, w, j.wing_near_tip[0], j.wing_near_tip[1], COL.tip); px(buf, w, j.foot_near[0], j.foot_near[1], COL.tip);
    },
    slime(buf, w, j) {
      const pts = Array.from({ length: SL.n }, (_, i) => j['outline_' + i]);
      fillPoly(buf, w, pts, COL.slimeIn);
      pts.forEach((p, i) => line(buf, w, p, pts[(i + 1) % pts.length], COL.slime));
      px(buf, w, j.eye[0], j.eye[1], COL.eye); px(buf, w, j.eye[0], j.eye[1] - 1, COL.eye);
      px(buf, w, j.eye[0] - 3, j.eye[1], COL.eye); px(buf, w, j.eye[0] - 3, j.eye[1] - 1, COL.eye);
      px(buf, w, j.center[0], j.center[1], COL.joint); px(buf, w, j.top[0], j.top[1], COL.tip);
    },
  };
  // f(선택): frames()의 프레임. 스미어가 있으면 몸보다 먼저(뒤에) 그림
  const drawPixels = (buf, w, j, id, f) => {
    const c = CLIPS[id], sm = f?.smear;
    // 벽, 턱, 사다리 같은 배경(클립에 props가 있을 때만). 사람보다 먼저 그림
    if (c.props) for (const p of c.props) {
      if (p.kind === 'ladder') {
        for (let y = p.y0; y <= p.y1; y++) { px(buf, w, p.x0, y, WC.wood); px(buf, w, p.x1, y, WC.wood); }
        for (let y = p.r0; y >= p.y0; y -= p.gap) for (let x = p.x0; x <= p.x1; x++) px(buf, w, x, y, WC.wood);
      } else {
        for (let y = p.y; y < p.y + p.h; y++) for (let x = p.x; x < p.x + p.w; x++) px(buf, w, x, y, (y === p.y || (p.edge === 'l' && x === p.x) || (p.edge === 'r' && x === p.x + p.w - 1)) ? WC.edge : WC.wall);
      }
    }
    if (Array.isArray(sm)) fillPoly(buf, w, sm, WC.smear, GROUND);
    else if (sm) sm.back.forEach(q => fillPoly(buf, w, q, WC.smearB, GROUND));
    DRAW._W = c.weapon || null; DRAW._C = c.creature || null; DRAW._F = sm && !Array.isArray(sm) ? sm.front : null;
    if (f?.chains) for (const n in f.chains) {   // 따라오는 부분은 몸 뒤에 그림. 끝으로 갈수록 가늘게
      const P = f.chains[n], col = n === 'tail' ? WC.fur : COL.tip;
      for (let q = 1; q < P.length; q++) { line(buf, w, P[q - 1], P[q], col); if (q < 3 && n === 'scarf') line(buf, w, [P[q - 1][0], P[q - 1][1] + 1], [P[q][0], P[q][1] + 1], col); }
    }
    DRAW[c.type](buf, w, j);
    if (j.orb) disc(buf, w, j.orb, j.orb_r, WC.orb, WC.orbIn);
    if (j.shot) { const k = c.shot || 'orb'; if (k === 'orb') { disc(buf, w, j.shot, 3, WC.orb, WC.orbIn); line(buf, w, [j.shot[0] - 8, j.shot[1]], [j.shot[0] - 3, j.shot[1]], WC.orbIn); } else { line(buf, w, [j.shot[0] - 6, j.shot[1]], j.shot, WC.steel); line(buf, w, [j.shot[0] - 7, j.shot[1]], [j.shot[0] - 6, j.shot[1]], WC.wood); } }
    DRAW._W = DRAW._C = DRAW._F = null;
  };

  // 대략적인 무게중심 x와, 땅을 딛고 있는 범위 (시각화용 추정값)
  function com(j, id) {
    const t = CLIPS[id].type;
    if (t === 'human') return j.hip[0] * 0.45 + j.chest[0] * 0.25 + j.neck[0] * 0.15 + ((j.hand_back[0] + j.hand_front[0]) / 2) * 0.15;
    if (t === 'quad') return ((j.hip[0] + j.chest[0]) / 2) * 0.75 + j.spine_mid[0] * 0.1 + j.head[0] * 0.15;
    if (t === 'flyer') return j.body[0] * 0.55 + j.hip[0] * 0.45;
    return j.center[0];
  }
  function support(j, id) {
    const t = CLIPS[id].type;
    const feet = t === 'human' ? [j.foot_front, j.foot_back, j.toe_front, j.toe_back].map(p => [p[0], p[1] + 1.4]) : t === 'quad' ? [j.front_near_foot, j.front_far_foot, j.hind_near_foot, j.hind_far_foot]
      : t === 'slime' ? (j.bottom[1] >= GROUND - 0.5 ? Array.from({ length: SL.n }, (_, i) => j['outline_' + i]).filter(p => p[1] >= GROUND - 1.5) : []) : [];
    const on = feet.filter(p => p[1] >= GROUND - 1.5).map(p => p[0]);
    return on.length ? [Math.min(...on), Math.max(...on)] : null;
  }
  G.MRig = { OPT, SIZE, GROUND, CLIPS, SOLVE, mix, frames, solve, exportJSON, drawPixels, ease, com, support, ik, HL, QL, FL };
})(typeof window !== 'undefined' ? window : globalThis);
