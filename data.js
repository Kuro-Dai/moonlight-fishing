const DEPTHS = [
  { id: 0, label: '1.0m', name: '얕은수초', desc: '피라미·버들치·꺾지·가물치' },
  { id: 1, label: '2.0m', name: '중층권', desc: '토종붕어·모래무지·밀어·누치' },
  { id: 2, label: '3.2m', name: '바닥권', desc: '월척·동자개·미꾸라지·잉어' },
  { id: 3, label: '4.5m', name: '깊은골', desc: '메기·쏘가리·장어·대물 잉어' }
];
const DEPTHS_BY_BG = {
  pond: DEPTHS,
  valley: [
    { id: 0, label: '0.5m', name: '얕은여울', desc: '버들개·금강모치·쉬리' },
    { id: 1, label: '1.0m', name: '자갈여울', desc: '어름치·돌고기·산천어' },
    { id: 2, label: '1.8m', name: '중층소', desc: '참종개·기름종개·금강산천어' },
    { id: 3, label: '2.8m', name: '깊은소', desc: '열목어·둑중개·홍송어' }
  ],
  river: [
    { id: 0, label: '2.0m', name: '수변권', desc: '끄리·강준치·블루길·빙어' },
    { id: 1, label: '4.0m', name: '중층권', desc: '배스·백련어·웅어·모치' },
    { id: 2, label: '6.5m', name: '본류권', desc: '초어·황복·종어' },
    { id: 3, label: '9.0m', name: '심층골', desc: '대두어·철갑상어·대왕잉어' }
  ]
};
const HOOKS = [
  { id: 0, name: '띄우기', desc: '예신 빠름' },
  { id: 1, name: '바닥닿게', desc: '찌올림 우수' },
  { id: 2, name: '바닥안착', desc: '대물 특화' }
];
const CHEMIS = [
  { id: 0, name: '초록', color: '#3eff9e', dim: '#187549' },
  { id: 1, name: '주황', color: '#ffae3d', dim: '#8a520d' },
  { id: 2, name: '레드', color: '#ff5c6c', dim: '#82202b' }
];
const CHEMIS_BY_BG = {
  pond: CHEMIS,
  valley: [
    { id: 0, name: '핫핑크', color: '#ff4da6', dim: '#831843' },
    { id: 1, name: '네온골드', color: '#ffd166', dim: '#92400e' },
    { id: 2, name: '코랄', color: '#ff7847', dim: '#9a3412' }
  ],
  river: [
    { id: 0, name: '골드', color: '#fde047', dim: '#854d0e' },
    { id: 1, name: '네온민트', color: '#34f5c5', dim: '#0f766e' },
    { id: 2, name: '퍼플', color: '#e879f9', dim: '#701a75' }
  ]
};
const BAITS = [
  { id: 'worm', name: '지렁이', price: 0, qty: 0, free: true, desc: '무제한 기본 · 동자개/메기 선호' },
  { id: 'gluten', name: '글루텐 떡밥', price: 40, qty: 20, desc: '토종·월척 붕어 찌올림 특화' },
  { id: 'fishmeal', name: '어분 떡밥', price: 70, qty: 20, desc: '잉어·대물 집어력 상승' },
  { id: 'feed', name: '양식장 사료', price: 80, qty: 20, desc: '붕어·잉어·메기 광역 유인' },
  { id: 'corn', name: '옥수수', price: 90, qty: 20, desc: '잡어 회피 · 월척/잉어' },
  { id: 'krill', name: '크릴', price: 110, qty: 20, desc: '메기·쏘가리·동자개 특화' }
];
const RODS = [
  { lv: 0, name: '대나무 2.4칸', price: 0, power: 1.0, maxKg: 1.8, desc: '기본 민물 대낚시' },
  { lv: 1, name: '카본 2.8칸', price: 240, power: 1.3, maxKg: 3.5, desc: '탄력 상승' },
  { lv: 2, name: '경질 3.2칸', price: 580, power: 1.65, maxKg: 6.0, desc: '월척 안정 제압' },
  { lv: 3, name: '장대 3.6칸', price: 1150, power: 2.0, maxKg: 9.5, desc: '잉어·메기 대응' },
  { lv: 4, name: '청룡대 4.0칸', price: 2200, power: 2.45, maxKg: 14, desc: '대물 쏘가리 전용' }
];
const LINES = [
  { lv: 0, name: '나일론 1.5호', price: 0, strength: 1.0, desc: '기본 원줄' },
  { lv: 1, name: '카본 2.0호', price: 200, strength: 1.35, desc: '버팀력 +35%' },
  { lv: 2, name: '고강도 2.5호', price: 500, strength: 1.75, desc: '잉어 돌진 방어' },
  { lv: 3, name: '합사 3.0호', price: 1050, strength: 2.25, desc: '대물 사투 안전' }
];
const RODS_BY_BG = {
  pond: RODS,
  valley: [
    { lv: 0, name: '버들 경량대 1.8m', price: 0, power: 1.0, maxKg: 1.6, desc: '계곡 기본 초경량대' },
    { lv: 1, name: '청계 카본 2.0m', price: 280, power: 1.35, maxKg: 3.2, desc: '여울 입질 감도 상승' },
    { lv: 2, name: '비취 트라우트 2.2m', price: 720, power: 1.8, maxKg: 5.8, desc: '산천어·어름치 대응' },
    { lv: 3, name: '산천 티탄 2.4m', price: 1650, power: 2.35, maxKg: 10.5, desc: '대물 열목어·홍송어' }
  ],
  river: [
    { lv: 0, name: '중류 카본 3.6칸', price: 0, power: 1.05, maxKg: 2.4, desc: '강가 기본 장대' },
    { lv: 1, name: '강변 강질 4.0칸', price: 360, power: 1.45, maxKg: 5.2, desc: '유속·배스 제압' },
    { lv: 2, name: '청파 원투 4.5칸', price: 920, power: 1.95, maxKg: 9.8, desc: '초어·대두어 대응' },
    { lv: 3, name: '대하천 용대 5.0칸', price: 2400, power: 2.6, maxKg: 16.5, desc: '철갑상어·대왕잉어' }
  ]
};
const LINES_BY_BG = {
  pond: LINES,
  valley: [
    { lv: 0, name: '청계 나일론 1.0호', price: 0, strength: 1.0, desc: '계곡 기본 투명줄' },
    { lv: 1, name: '계류 플로로 1.5호', price: 240, strength: 1.4, desc: '여울 마찰 방어' },
    { lv: 2, name: '옥빛 카본 2.0호', price: 620, strength: 1.85, desc: '송어 급발진 방어' },
    { lv: 3, name: '빙옥 합사 2.5호', price: 1450, strength: 2.35, desc: '홍송어 사투 안전' }
  ],
  river: [
    { lv: 0, name: '대하 나일론 2.0호', price: 0, strength: 1.05, desc: '강가 기본 원줄' },
    { lv: 1, name: '청강 카본 2.5호', price: 320, strength: 1.5, desc: '강물 유속 저항' },
    { lv: 2, name: '강철 합사 3.5호', price: 820, strength: 2.05, desc: '황복·종어 제압' },
    { lv: 3, name: '흑룡 합사 4.5호', price: 1950, strength: 2.65, desc: '철갑상어 전용' }
  ]
};
const SNACKS = [
  { id: 'ramen', name: '컵라면', price: 55, icon: '🍜', buff: '제압력 +8%', desc: '뜨끈한 국물 · 2분간 힘싸움 조금 편해져요' },
  { id: 'coffee', name: '믹스커피', price: 40, icon: '☕', buff: '입질 대기 -12%', desc: '잠 깨는 한 잔 · 2분간 집중력 상승' },
  { id: 'drink', name: '캔 음료수', price: 45, icon: '🥤', buff: '줄 버팀력 +8%', desc: '시원한 목넘김 · 2분간 텐션 여유' },
  { id: 'snack', name: '바삭 과자', price: 50, icon: '🍪', buff: '대물 확률 +8%', desc: '손이 가는 안주 · 2분간 소소한 행운' }
];
function pixelBaitSvg(id) {
  if (id === 'chum') return `<svg viewBox="0 0 24 24" width="38" height="38" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="9" width="16" height="10" fill="#5c4732"/><rect x="5" y="10" width="14" height="8" fill="#8b6b4a"/><rect x="7" y="7" width="10" height="3" fill="#a6835c"/><rect x="8" y="12" width="2" height="2" fill="#d9c3a3"/><rect x="13" y="11" width="2" height="2" fill="#4a3725"/><rect x="11" y="15" width="2" height="2" fill="#d9c3a3"/><rect x="15" y="15" width="2" height="2" fill="#4a3725"/></svg>`;
  if (id === 'gluten') return `<svg viewBox="0 0 24 24" width="38" height="38" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="7" width="12" height="11" fill="#e2e8f0"/><rect x="8" y="5" width="8" height="2" fill="#f8fafc"/><rect x="5" y="10" width="14" height="5" fill="#f8fafc"/><rect x="8" y="10" width="3" height="2" fill="#ffffff"/><rect x="7" y="17" width="10" height="2" fill="#cbd5e1"/></svg>`;
  if (id === 'fishmeal') return `<svg viewBox="0 0 24 24" width="38" height="38" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="7" width="12" height="11" fill="#9c724d"/><rect x="8" y="5" width="8" height="2" fill="#b08968"/><rect x="5" y="10" width="14" height="5" fill="#b08968"/><rect x="9" y="11" width="2" height="2" fill="#6b4423"/><rect x="13" y="13" width="2" height="2" fill="#d4b493"/><rect x="7" y="17" width="10" height="2" fill="#6b4423"/></svg>`;
  if (id === 'feed') return `<svg viewBox="0 0 24 24" width="38" height="38" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="12" width="5" height="6" fill="#5c3a21"/><rect x="6" y="11" width="3" height="2" fill="#7c5333"/><rect x="10" y="8" width="5" height="10" fill="#7c5333"/><rect x="11" y="7" width="3" height="2" fill="#9c6f49"/><rect x="15" y="11" width="4" height="7" fill="#5c3a21"/><rect x="16" y="10" width="2" height="2" fill="#7c5333"/></svg>`;
  if (id === 'corn') return `<svg viewBox="0 0 24 24" width="38" height="38" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="4" width="8" height="14" fill="#facc15"/><rect x="9" y="5" width="2" height="3" fill="#fef08a"/><rect x="13" y="5" width="2" height="3" fill="#eab308"/><rect x="9" y="9" width="2" height="3" fill="#eab308"/><rect x="13" y="9" width="2" height="3" fill="#fef08a"/><rect x="9" y="13" width="2" height="3" fill="#fef08a"/><rect x="13" y="13" width="2" height="3" fill="#eab308"/><rect x="7" y="16" width="10" height="4" fill="#16a34a"/></svg>`;
  return `<svg viewBox="0 0 24 24" width="38" height="38" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="11" width="9" height="4" fill="#fb7185"/><rect x="13" y="9" width="4" height="4" fill="#fda4af"/><rect x="16" y="10" width="2" height="2" fill="#0f172a"/><rect x="4" y="13" width="3" height="3" fill="#f43f5e"/><rect x="7" y="15" width="1" height="3" fill="#fda4af"/><rect x="10" y="15" width="1" height="3" fill="#fda4af"/><rect x="13" y="14" width="1" height="3" fill="#fda4af"/><rect x="18" y="8" width="3" height="1" fill="#fecdd3"/></svg>`;
}
function pixelRodSvg(lv) {
  const c = lv === 4 ? '#38bdf8' : (lv === 3 ? '#e2bd58' : (lv === 2 ? '#c4a875' : (lv === 1 ? '#64748b' : '#8f7248')));
  const d = lv === 4 ? '#0369a1' : (lv === 3 ? '#9a7420' : (lv === 2 ? '#6e5832' : (lv === 1 ? '#334155' : '#4a3922')));
  return `<svg viewBox="0 0 24 24" width="38" height="38" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="18" width="4" height="3" fill="#26201a"/><rect x="6" y="16" width="3" height="3" fill="${d}"/><rect x="8" y="14" width="3" height="3" fill="${c}"/><rect x="10" y="12" width="3" height="3" fill="${d}"/><rect x="12" y="10" width="3" height="3" fill="${c}"/><rect x="14" y="8" width="3" height="2" fill="${c}"/><rect x="16" y="6" width="3" height="2" fill="${c}"/><rect x="18" y="4" width="3" height="2" fill="#e6f2ec"/><rect x="20" y="6" width="1" height="6" fill="#9dd1c4"/></svg>`;
}
function pixelLineSvg(lv) {
  const s = lv === 3 ? '#3eff9e' : (lv === 2 ? '#ffd166' : (lv === 1 ? '#67e8f9' : '#cbd5e1'));
  return `<svg viewBox="0 0 24 24" width="38" height="38" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="4" width="14" height="3" fill="#475569"/><rect x="7" y="7" width="10" height="10" fill="${s}"/><rect x="7" y="9" width="10" height="1" fill="rgba(0,0,0,0.22)"/><rect x="7" y="12" width="10" height="1" fill="rgba(0,0,0,0.22)"/><rect x="7" y="15" width="10" height="1" fill="rgba(0,0,0,0.22)"/><rect x="5" y="17" width="14" height="3" fill="#475569"/><rect x="17" y="11" width="3" height="1" fill="${s}"/><rect x="19" y="12" width="1" height="6" fill="${s}"/></svg>`;
}
function pixelSnackSvg(id) {
  if (id === 'ramen') return `<svg viewBox="0 0 24 24" width="38" height="38" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect x="7" y="2" width="1" height="4" fill="#d4e7e0"/><rect x="12" y="1" width="1" height="5" fill="#d4e7e0"/><rect x="16" y="2" width="1" height="4" fill="#d4e7e0"/><rect x="4" y="7" width="16" height="3" fill="#e63946"/><rect x="5" y="10" width="14" height="10" fill="#f1f5f9"/><rect x="6" y="12" width="12" height="3" fill="#e63946"/><rect x="6" y="15" width="12" height="2" fill="#ffd166"/><rect x="7" y="20" width="10" height="2" fill="#cbd5e1"/></svg>`;
  if (id === 'coffee') return `<svg viewBox="0 0 24 24" width="38" height="38" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect x="9" y="2" width="1" height="4" fill="#d4e7e0"/><rect x="13" y="1" width="1" height="5" fill="#d4e7e0"/><rect x="5" y="7" width="12" height="12" fill="#e6d5b8"/><rect x="6" y="9" width="10" height="8" fill="#6f4e37"/><rect x="17" y="9" width="3" height="2" fill="#e6d5b8"/><rect x="19" y="10" width="2" height="5" fill="#e6d5b8"/><rect x="17" y="14" width="3" height="2" fill="#e6d5b8"/><rect x="6" y="19" width="10" height="2" fill="#b89f78"/></svg>`;
  if (id === 'drink') return `<svg viewBox="0 0 24 24" width="38" height="38" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="3" width="8" height="2" fill="#cbd5e1"/><rect x="7" y="5" width="10" height="15" fill="#38bdf8"/><rect x="7" y="10" width="10" height="5" fill="#f8fafc"/><rect x="9" y="11" width="6" height="3" fill="#0284c7"/><rect x="8" y="20" width="8" height="2" fill="#94a3b8"/></svg>`;
  return `<svg viewBox="0 0 24 24" width="38" height="38" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="4" width="14" height="2" fill="#fbbf24"/><rect x="4" y="6" width="16" height="12" fill="#d97706"/><rect x="6" y="8" width="12" height="8" fill="#fef3c7"/><rect x="9" y="10" width="2" height="2" fill="#b45309"/><rect x="13" y="11" width="2" height="2" fill="#b45309"/><rect x="10" y="13" width="3" height="2" fill="#d97706"/><rect x="5" y="18" width="14" height="2" fill="#fbbf24"/></svg>`;
}

const HOOK_SIZES = [
  { id: 1, name: '1호', desc: '소형어 특화 (피라미·참붕어·미꾸라지)' },
  { id: 2, name: '2호', desc: '중형 만능 (토종붕어·동자개·누치)' },
  { id: 3, name: '3호', desc: '대물 전용 (월척·잉어·메기·가물치)' }
];

// 무료 선택 가능한 낚시터 배경 3곳 (배경별 30종 도감 분리)
const BGS = [
  { id: 'pond', name: '달빛 저수지', short: '저수지', desc: '고요한 산골 저수지 · 토종 30종 (기본)', sky: ['#05151a','#08242b','#0d353c'], water: ['#133036','#0e272e','#0b2026','#08181d','#061216','#040c10'], ridge1: '#0a2228', ridge2: '#05151a', moonTint: '#e9f6ea' },
  { id: 'valley', name: '달빛 계곡', short: '계곡', desc: '시원한 청정 바위 여울 · 계곡어 30종', sky: ['#121226','#1f2040','#31335c'], water: ['#1f7a7a','#175f63','#10474d','#0b343b','#072329','#04161b'], ridge1: '#1c1d38', ridge2: '#101124', moonTint: '#e9d5ff' },
  { id: 'river', name: '달빛 강가', short: '강가', desc: '넓고 깊은 밤 대하천 · 강어종 30종', sky: ['#090f2b','#12204d','#213670'], water: ['#183463','#132952','#0e2042','#0a1833','#071124','#040a17'], ridge1: '#0e1938', ridge2: '#070e21', moonTint: '#fde68a' }
];
function pixelBgSvg(id) {
  const b = BGS.find(x => x.id === id) || BGS[0];
  return `<svg viewBox="0 0 36 28" width="42" height="32" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="16" fill="${b.sky[1]}"/><rect y="16" width="36" height="12" fill="${b.water[1]}"/><circle cx="27" cy="7" r="3" fill="${b.moonTint}"/><polygon points="0,16 9,8 17,14 25,9 36,16" fill="${b.ridge1}"/><rect y="18" width="12" height="1" fill="${b.moonTint}" opacity=".45"/><rect x="20" y="21" width="10" height="1" fill="${b.moonTint}" opacity=".35"/></svg>`;
}
// 국내 토종 민물고기 90종 (저수지 30 · 계곡 30 · 강가 30)
const FISH = [
  // ── 저수지 (pond) 30종 (기존 20 + 신규 10) ──
  { id: 'pirami', bg: 'pond', name: '피라미', grade: '일반', min: 8, max: 15, kg: 0.08, price: 22, style: 'dive', depths: [0,1], hooks: [1], baits: ['worm','gluten'], col: '#b8d8be', fin: '#f4a261' },
  { id: 'chambungeo', bg: 'pond', name: '참붕어', grade: '일반', min: 7, max: 13, kg: 0.06, price: 20, style: 'dive', depths: [0,1], hooks: [1], baits: ['worm','gluten'], col: '#9cb89f', fin: '#c9a66b' },
  { id: 'beodeulchi', bg: 'pond', name: '버들치', grade: '일반', min: 8, max: 14, kg: 0.07, price: 24, style: 'dive', depths: [0,1], hooks: [1], baits: ['worm','gluten'], col: '#9ea882', fin: '#6f734e' },
  { id: 'mireo', bg: 'pond', name: '밀어', grade: '일반', min: 7, max: 12, kg: 0.05, price: 26, style: 'dive', depths: [1,2], hooks: [1], baits: ['worm','krill'], col: '#8a826c', fin: '#524c3e' },
  { id: 'nabjaru', bg: 'pond', name: '납자루', grade: '일반', min: 6, max: 11, kg: 0.05, price: 28, style: 'lift', depths: [0,1], hooks: [1], baits: ['gluten','worm'], col: '#7ea8be', fin: '#e07a7a' },
  { id: 'morae', bg: 'pond', name: '모래무지', grade: '일반', min: 10, max: 19, kg: 0.14, price: 34, style: 'dive', depths: [1,2], hooks: [1,2], baits: ['worm','krill'], col: '#c2b28f', fin: '#8c7d5c' },
  { id: 'bungeo', bg: 'pond', name: '토종붕어', grade: '일반', min: 16, max: 29, kg: 0.45, price: 62, style: 'lift', depths: [1,2,3], hooks: [1,2], baits: ['gluten','worm','corn','fishmeal','feed'], col: '#c2b178', fin: '#8f7d4d' },
  { id: 'galgyeoni', bg: 'pond', name: '갈겨니', grade: '일반', min: 9, max: 17, kg: 0.09, price: 28, style: 'dive', depths: [0,1], hooks: [1], baits: ['worm','gluten'], col: '#8fa9bf', fin: '#e8954c' },
  { id: 'mikkuraji', bg: 'pond', name: '미꾸라지', grade: '희귀', min: 11, max: 20, kg: 0.12, price: 72, style: 'dive', depths: [2,3], hooks: [1], baits: ['worm'], col: '#69624c', fin: '#3d382a' },
  { id: 'dongjagae', bg: 'pond', name: '동자개', grade: '희귀', min: 14, max: 26, kg: 0.35, price: 78, style: 'dive', depths: [2,3], hooks: [1,2], baits: ['worm','krill','feed'], col: '#b89a3d', fin: '#5c4b1e' },
  { id: 'kkeokji', bg: 'pond', name: '꺾지', grade: '희귀', min: 12, max: 24, kg: 0.28, price: 95, style: 'dive', depths: [0,1], hooks: [1,2], baits: ['krill','worm'], col: '#8f8454', fin: '#4f4627' },
  { id: 'nuchi', bg: 'pond', name: '누치', grade: '희귀', min: 28, max: 52, kg: 1.6, price: 125, style: 'lift', depths: [1,2,3], hooks: [2,3], baits: ['fishmeal','corn','worm','feed'], col: '#adbab4', fin: '#6c7a74' },
  { id: 'wolcheok', bg: 'pond', name: '월척붕어', grade: '희귀', min: 30, max: 44, kg: 1.5, price: 165, style: 'lift', depths: [2,3], hooks: [2,3], baits: ['gluten','corn','fishmeal','feed'], col: '#e2bd58', fin: '#a37b1d' },
  { id: 'ingeo', bg: 'pond', name: '잉어', grade: '희귀', min: 38, max: 76, kg: 4.5, price: 225, style: 'lift', depths: [2,3], hooks: [2,3], baits: ['fishmeal','corn','gluten','feed'], col: '#9e834e', fin: '#d97a4a' },
  { id: 'hyangeo', bg: 'pond', name: '향어', grade: '희귀', min: 34, max: 68, kg: 3.8, price: 210, style: 'lift', depths: [1,2,3], hooks: [2,3], baits: ['fishmeal','corn','feed','gluten'], col: '#6d7873', fin: '#c48e4f' },
  { id: 'megi', bg: 'pond', name: '메기', grade: '전설', min: 35, max: 82, kg: 3.6, price: 340, style: 'dive', depths: [2,3], hooks: [2,3], baits: ['worm','krill','fishmeal','feed'], col: '#586153', fin: '#2e332b' },
  { id: 'ssogari', bg: 'pond', name: '쏘가리', grade: '전설', min: 28, max: 56, kg: 2.3, price: 460, style: 'dive', depths: [2,3], hooks: [2,3], baits: ['krill'], col: '#d4ab48', fin: '#4a3d1a' },
  { id: 'gamulchi', bg: 'pond', name: '가물치', grade: '전설', min: 48, max: 96, kg: 6.8, price: 520, style: 'dive', depths: [0,1,2], hooks: [3], baits: ['krill','worm'], col: '#3e4f3a', fin: '#222e20' },
  { id: 'jangeo', bg: 'pond', name: '장어', grade: '전설', min: 42, max: 88, kg: 1.9, price: 580, style: 'dive', depths: [2,3], hooks: [2,3], baits: ['worm','krill'], col: '#444b48', fin: '#232826' },
  { id: 'hwangssogari', bg: 'pond', name: '황쏘가리', grade: '전설', min: 32, max: 60, kg: 2.8, price: 690, style: 'dive', depths: [2,3], hooks: [2,3], baits: ['krill'], col: '#ffd166', fin: '#b45309' },
  // ── 저수지 (pond) 신규 10종 ──
  { id: 'gaksibungeo', bg: 'pond', name: '각시붕어', grade: '희귀', min: 3, max: 6, kg: 0.012, price: 76, style: 'lift', depths: [0,1], hooks: [1], baits: ['gluten','worm'], col: '#b9c9cf', fin: '#e86f88' },
  { id: 'tteokbungeo', bg: 'pond', name: '떡붕어', grade: '희귀', min: 18, max: 36, kg: 0.7, price: 140, style: 'lift', depths: [1,2,3], hooks: [2], baits: ['gluten','corn','fishmeal','feed'], col: '#d8cfae', fin: '#a89a70' },
  { id: 'huinjulnabjulgae', bg: 'pond', name: '흰줄납줄개', grade: '일반', min: 4, max: 8, kg: 0.02, price: 34, style: 'lift', depths: [0,1], hooks: [1], baits: ['gluten','worm'], col: '#c9d6d4', fin: '#e86a6a' },
  { id: 'gasinapjiri', bg: 'pond', name: '가시납지리', grade: '일반', min: 6, max: 10, kg: 0.05, price: 32, style: 'lift', depths: [1,2], hooks: [1], baits: ['gluten','worm'], col: '#c4d2d6', fin: '#6b7f8a' },
  { id: 'keunnapjiri', bg: 'pond', name: '큰납지리', grade: '희귀', min: 8, max: 13, kg: 0.08, price: 84, style: 'lift', depths: [1,2], hooks: [1,2], baits: ['gluten','worm'], col: '#b8c6c2', fin: '#4f6a68' },
  { id: 'julmolgae', bg: 'pond', name: '줄몰개', grade: '일반', min: 5, max: 10, kg: 0.035, price: 27, style: 'dive', depths: [1,2], hooks: [1], baits: ['worm','gluten'], col: '#a9b59a', fin: '#64705a' },
  { id: 'junggogi', bg: 'pond', name: '중고기', grade: '일반', min: 9, max: 16, kg: 0.09, price: 36, style: 'dive', depths: [1,2], hooks: [1], baits: ['worm','gluten'], col: '#8a8f66', fin: '#5c5f3c' },
  { id: 'songsari', bg: 'pond', name: '송사리', grade: '일반', min: 3, max: 5, kg: 0.008, price: 22, style: 'lift', depths: [0,1], hooks: [1], baits: ['gluten','worm'], col: '#c7b78f', fin: '#d9c79b' },
  { id: 'daenonggaengi', bg: 'pond', name: '대농갱이', grade: '희귀', min: 22, max: 50, kg: 1.1, price: 155, style: 'dive', depths: [2,3], hooks: [2,3], baits: ['worm','krill','fishmeal'], col: '#8a7a5e', fin: '#4a4030' },
  { id: 'deureongheori', bg: 'pond', name: '드렁허리', grade: '전설', min: 34, max: 72, kg: 1.15, price: 430, style: 'dive', depths: [2,3], hooks: [2], baits: ['worm','krill'], col: '#b39a5a', fin: '#6e5a2c' },
  // ── 계곡 (valley) 30종 (기존 20 + 신규 10) ──
  { id: 'beodeulgae', bg: 'valley', name: '버들개', grade: '일반', min: 9, max: 16, kg: 0.08, price: 24, style: 'dive', depths: [0,1], hooks: [1], baits: ['worm','gluten'], col: '#8fa382', fin: '#526149' },
  { id: 'geumgangmochi', bg: 'valley', name: '금강모치', grade: '일반', min: 8, max: 15, kg: 0.07, price: 28, style: 'dive', depths: [0,1], hooks: [1], baits: ['worm','krill'], col: '#b59d65', fin: '#6e5c34' },
  { id: 'jonggae', bg: 'valley', name: '종개', grade: '일반', min: 7, max: 13, kg: 0.05, price: 25, style: 'dive', depths: [1,2], hooks: [1], baits: ['worm'], col: '#9e9278', fin: '#574e3c' },
  { id: 'ssalmikkuri', bg: 'valley', name: '쌀미꾸리', grade: '일반', min: 6, max: 11, kg: 0.04, price: 27, style: 'dive', depths: [1,2], hooks: [1], baits: ['worm','gluten'], col: '#c7b89c', fin: '#7a6c55' },
  { id: 'saemi', bg: 'valley', name: '새미', grade: '일반', min: 10, max: 18, kg: 0.11, price: 32, style: 'lift', depths: [0,1], hooks: [1,2], baits: ['gluten','worm'], col: '#86a6b8', fin: '#486270' },
  { id: 'beodeulgaji', bg: 'valley', name: '버들가지', grade: '일반', min: 9, max: 16, kg: 0.09, price: 29, style: 'dive', depths: [0,1], hooks: [1], baits: ['worm','gluten'], col: '#7c9678', fin: '#495c46' },
  { id: 'dolgogi', bg: 'valley', name: '돌고기', grade: '일반', min: 8, max: 14, kg: 0.07, price: 26, style: 'dive', depths: [1,2], hooks: [1], baits: ['worm','fishmeal'], col: '#82877d', fin: '#3f453b' },
  { id: 'gamdolgogi', bg: 'valley', name: '감돌고기', grade: '일반', min: 9, max: 15, kg: 0.08, price: 34, style: 'lift', depths: [1,2], hooks: [1], baits: ['worm','gluten'], col: '#a89f6d', fin: '#5c542e' },
  { id: 'swiri', bg: 'valley', name: '쉬리', grade: '희귀', min: 11, max: 19, kg: 0.13, price: 88, style: 'dive', depths: [0,1], hooks: [1,2], baits: ['krill','worm'], col: '#69c2c9', fin: '#e8c547' },
  { id: 'eoreumchi', bg: 'valley', name: '어름치', grade: '희귀', min: 22, max: 38, kg: 0.95, price: 145, style: 'lift', depths: [1,2], hooks: [2], baits: ['worm','corn','krill'], col: '#aeb8bd', fin: '#4d5d63' },
  { id: 'dukjunggae', bg: 'valley', name: '둑중개', grade: '희귀', min: 10, max: 18, kg: 0.14, price: 96, style: 'dive', depths: [2,3], hooks: [1], baits: ['worm','krill'], col: '#7a6852', fin: '#3d3124' },
  { id: 'jagasari', bg: 'valley', name: '자가사리', grade: '희귀', min: 11, max: 20, kg: 0.18, price: 108, style: 'dive', depths: [2,3], hooks: [1,2], baits: ['worm','krill'], col: '#9c7849', fin: '#523b20' },
  { id: 'tunggari', bg: 'valley', name: '퉁가리', grade: '희귀', min: 12, max: 21, kg: 0.21, price: 115, style: 'dive', depths: [2,3], hooks: [1,2], baits: ['worm','krill'], col: '#806640', fin: '#3d2f1a' },
  { id: 'chamjonggae', bg: 'valley', name: '참종개', grade: '희귀', min: 10, max: 17, kg: 0.11, price: 92, style: 'dive', depths: [1,2], hooks: [1], baits: ['worm'], col: '#b8a57a', fin: '#615338' },
  { id: 'gireumjonggae', bg: 'valley', name: '기름종개', grade: '희귀', min: 11, max: 19, kg: 0.13, price: 98, style: 'dive', depths: [1,2], hooks: [1], baits: ['worm','gluten'], col: '#a89668', fin: '#52472d' },
  { id: 'sancheoneo', bg: 'valley', name: '산천어', grade: '전설', min: 22, max: 42, kg: 1.15, price: 380, style: 'dive', depths: [0,1,2], hooks: [2], baits: ['krill','worm'], col: '#7ab39f', fin: '#e87a7a' },
  { id: 'yeolmok', bg: 'valley', name: '열목어', grade: '전설', min: 34, max: 66, kg: 3.1, price: 540, style: 'dive', depths: [1,2,3], hooks: [2,3], baits: ['krill','worm'], col: '#6fa89d', fin: '#d96b6b' },
  { id: 'mujigaesong', bg: 'valley', name: '무지개송어', grade: '전설', min: 30, max: 58, kg: 2.6, price: 470, style: 'lift', depths: [0,1,2], hooks: [2,3], baits: ['krill','feed','corn'], col: '#8ec5d6', fin: '#f472b6' },
  { id: 'geumgangsan', bg: 'valley', name: '금강산천어', grade: '전설', min: 26, max: 48, kg: 1.7, price: 620, style: 'dive', depths: [1,2], hooks: [2], baits: ['krill'], col: '#4fd1c5', fin: '#fbbf24' },
  { id: 'hongsongeo', bg: 'valley', name: '홍송어', grade: '전설', min: 36, max: 68, kg: 3.5, price: 720, style: 'dive', depths: [2,3], hooks: [2,3], baits: ['krill','worm'], col: '#e87a6b', fin: '#9c2d23' },
  // ── 계곡 (valley) 신규 10종 ──
  { id: 'yeonjunmochi', bg: 'valley', name: '연준모치', grade: '일반', min: 6, max: 11, kg: 0.05, price: 29, style: 'dive', depths: [0,1], hooks: [1], baits: ['worm','krill'], col: '#a8976b', fin: '#5f5236' },
  { id: 'beodeulbungeo', bg: 'valley', name: '버들붕어', grade: '희귀', min: 4, max: 8, kg: 0.025, price: 92, style: 'lift', depths: [0,1], hooks: [1], baits: ['krill','worm'], col: '#6f8f86', fin: '#e87a4a' },
  { id: 'kkuguri', bg: 'valley', name: '꾸구리', grade: '희귀', min: 6, max: 10, kg: 0.04, price: 120, style: 'dive', depths: [1,2], hooks: [1], baits: ['worm','krill'], col: '#9c8a68', fin: '#54482f' },
  { id: 'dolmaja', bg: 'valley', name: '돌마자', grade: '일반', min: 5, max: 9, kg: 0.03, price: 28, style: 'dive', depths: [1,2], hooks: [1], baits: ['worm','gluten'], col: '#a39676', fin: '#5f5640' },
  { id: 'ganeundolgogi', bg: 'valley', name: '가는돌고기', grade: '희귀', min: 6, max: 10, kg: 0.035, price: 110, style: 'dive', depths: [1,2], hooks: [1], baits: ['worm','krill'], col: '#858a78', fin: '#3d4234' },
  { id: 'baegasari', bg: 'valley', name: '배가사리', grade: '희귀', min: 8, max: 14, kg: 0.06, price: 115, style: 'dive', depths: [1,2], hooks: [1], baits: ['worm','krill'], col: '#a3926a', fin: '#5a4e30' },
  { id: 'miyugi', bg: 'valley', name: '미유기', grade: '희귀', min: 14, max: 28, kg: 0.25, price: 138, style: 'dive', depths: [2,3], hooks: [2], baits: ['worm','krill'], col: '#6b6152', fin: '#332e26' },
  { id: 'kkeokjeogi', bg: 'valley', name: '꺽저기', grade: '전설', min: 10, max: 22, kg: 0.22, price: 400, style: 'dive', depths: [1,2,3], hooks: [2], baits: ['krill','worm'], col: '#b58a4a', fin: '#5a3a1c' },
  { id: 'susumikkuri', bg: 'valley', name: '수수미꾸리', grade: '일반', min: 6, max: 10, kg: 0.03, price: 33, style: 'dive', depths: [1,2], hooks: [1], baits: ['worm'], col: '#b09a62', fin: '#4e3f22' },
  { id: 'saekomikkuri', bg: 'valley', name: '새코미꾸리', grade: '희귀', min: 8, max: 14, kg: 0.05, price: 126, style: 'dive', depths: [2,3], hooks: [1], baits: ['worm','krill'], col: '#a08d68', fin: '#4f442c' },
  // ── 강가 (river) 30종 (기존 20 + 신규 10) ──
  { id: 'kkeuri', bg: 'river', name: '끄리', grade: '일반', min: 14, max: 26, kg: 0.24, price: 32, style: 'dive', depths: [0,1], hooks: [1,2], baits: ['worm','krill'], col: '#b8c4cf', fin: '#64748b' },
  { id: 'gangjunchi', bg: 'river', name: '강준치', grade: '일반', min: 24, max: 44, kg: 0.85, price: 46, style: 'lift', depths: [0,1], hooks: [2], baits: ['krill','fishmeal'], col: '#cbd5e1', fin: '#475569' },
  { id: 'chiri', bg: 'river', name: '치리', grade: '일반', min: 10, max: 18, kg: 0.10, price: 24, style: 'dive', depths: [0,1], hooks: [1], baits: ['gluten','worm'], col: '#cbd2d6', fin: '#94a3b8' },
  { id: 'salchi', bg: 'river', name: '살치', grade: '일반', min: 12, max: 21, kg: 0.14, price: 28, style: 'lift', depths: [0,1], hooks: [1], baits: ['gluten','feed'], col: '#d1d5db', fin: '#6b7280' },
  { id: 'molgae', bg: 'river', name: '몰개', grade: '일반', min: 7, max: 13, kg: 0.06, price: 22, style: 'dive', depths: [1,2], hooks: [1], baits: ['worm','gluten'], col: '#a3b39c', fin: '#63705d' },
  { id: 'dolsangeo', bg: 'river', name: '돌상어', grade: '일반', min: 8, max: 15, kg: 0.08, price: 29, style: 'dive', depths: [2,3], hooks: [1], baits: ['worm'], col: '#9e8f76', fin: '#524938' },
  { id: 'chammaja', bg: 'river', name: '참마자', grade: '일반', min: 13, max: 23, kg: 0.19, price: 36, style: 'dive', depths: [1,2], hooks: [1,2], baits: ['worm','corn'], col: '#b5a888', fin: '#6b624a' },
  { id: 'eollukdong', bg: 'river', name: '얼룩동사리', grade: '일반', min: 10, max: 18, kg: 0.15, price: 35, style: 'dive', depths: [2,3], hooks: [1,2], baits: ['worm','krill'], col: '#7a6345', fin: '#3d3020' },
  { id: 'bass', bg: 'river', name: '배스', grade: '희귀', min: 26, max: 52, kg: 1.9, price: 135, style: 'dive', depths: [0,1,2], hooks: [2,3], baits: ['krill','worm'], col: '#5c784e', fin: '#2e4026' },
  { id: 'bluegill', bg: 'river', name: '블루길', grade: '희귀', min: 14, max: 26, kg: 0.42, price: 82, style: 'lift', depths: [0,1], hooks: [1,2], baits: ['worm','corn','gluten'], col: '#4a7a8c', fin: '#e8a84a' },
  { id: 'baekryeoneo', bg: 'river', name: '백련어', grade: '희귀', min: 36, max: 72, kg: 3.9, price: 195, style: 'lift', depths: [1,2], hooks: [2,3], baits: ['feed','fishmeal','gluten'], col: '#cbd5e1', fin: '#64748b' },
  { id: 'choeo', bg: 'river', name: '초어', grade: '희귀', min: 40, max: 78, kg: 4.8, price: 220, style: 'lift', depths: [1,2,3], hooks: [2,3], baits: ['corn','feed','gluten'], col: '#8fa372', fin: '#4d5c3b' },
  { id: 'mochi', bg: 'river', name: '모치', grade: '희귀', min: 15, max: 28, kg: 0.35, price: 96, style: 'dive', depths: [1,2], hooks: [1,2], baits: ['worm','fishmeal'], col: '#9aa8a0', fin: '#525e57' },
  { id: 'bingeo', bg: 'river', name: '빙어', grade: '희귀', min: 9, max: 16, kg: 0.07, price: 78, style: 'lift', depths: [0,1], hooks: [1], baits: ['gluten','krill'], col: '#dbeafe', fin: '#93c5fd' },
  { id: 'ungeo', bg: 'river', name: '웅어', grade: '희귀', min: 18, max: 32, kg: 0.38, price: 118, style: 'lift', depths: [0,1,2], hooks: [1,2], baits: ['krill','worm'], col: '#e2e8f0', fin: '#64748b' },
  { id: 'daedueo', bg: 'river', name: '대두어', grade: '전설', min: 52, max: 102, kg: 7.4, price: 510, style: 'dive', depths: [2,3], hooks: [3], baits: ['feed','fishmeal'], col: '#6d7a7d', fin: '#363d40' },
  { id: 'hwangbok', bg: 'river', name: '황복', grade: '전설', min: 28, max: 52, kg: 2.2, price: 580, style: 'lift', depths: [2,3], hooks: [2,3], baits: ['krill','worm'], col: '#e2bd58', fin: '#8a6518' },
  { id: 'jongeo', bg: 'river', name: '종어', grade: '전설', min: 38, max: 74, kg: 4.1, price: 610, style: 'dive', depths: [2,3], hooks: [2,3], baits: ['worm','krill','fishmeal'], col: '#9e8f78', fin: '#4a4033' },
  { id: 'cheolgap', bg: 'river', name: '철갑상어', grade: '전설', min: 65, max: 135, kg: 11.5, price: 780, style: 'dive', depths: [2,3], hooks: [3], baits: ['krill','fishmeal','feed'], col: '#475569', fin: '#94a3b8' },
  { id: 'daewangingeo', bg: 'river', name: '대왕잉어', grade: '전설', min: 58, max: 118, kg: 9.8, price: 740, style: 'lift', depths: [2,3], hooks: [3], baits: ['corn','fishmeal','feed'], col: '#d4a348', fin: '#b45309' },
  // ── 강가 (river) 신규 10종 ──
  { id: 'hwangeo', bg: 'river', name: '황어', grade: '희귀', min: 16, max: 34, kg: 0.45, price: 122, style: 'lift', depths: [0,1], hooks: [2], baits: ['krill','worm','gluten'], col: '#9aa39a', fin: '#d4a94a' },
  { id: 'daehwangeo', bg: 'river', name: '대황어', grade: '전설', min: 28, max: 55, kg: 1.8, price: 505, style: 'dive', depths: [1,2,3], hooks: [2,3], baits: ['krill','worm','gluten','fishmeal'], col: '#7f8a82', fin: '#e07a3a' },
  { id: 'moraejusa', bg: 'river', name: '모래주사', grade: '희귀', min: 6, max: 11, kg: 0.04, price: 105, style: 'dive', depths: [1,2], hooks: [1], baits: ['worm','krill'], col: '#b3a67e', fin: '#5f5538' },
  { id: 'huinsumaja', bg: 'river', name: '흰수마자', grade: '희귀', min: 6, max: 10, kg: 0.03, price: 148, style: 'dive', depths: [1,2], hooks: [1], baits: ['worm'], col: '#c2b48e', fin: '#6b5f42' },
  { id: 'imsilnabjaru', bg: 'river', name: '임실납자루', grade: '희귀', min: 4, max: 7, kg: 0.02, price: 134, style: 'lift', depths: [0,1], hooks: [1], baits: ['gluten','worm'], col: '#d4b45c', fin: '#b13a4a' },
  { id: 'dongsari', bg: 'river', name: '동사리', grade: '일반', min: 9, max: 17, kg: 0.11, price: 38, style: 'dive', depths: [2,3], hooks: [1,2], baits: ['worm','krill'], col: '#7b6a4e', fin: '#3c3222' },
  { id: 'nundongjagae', bg: 'river', name: '눈동자개', grade: '희귀', min: 10, max: 20, kg: 0.14, price: 118, style: 'dive', depths: [2,3], hooks: [1,2], baits: ['worm','krill'], col: '#8a7854', fin: '#3f3524' },
  { id: 'miljagae', bg: 'river', name: '밀자개', grade: '일반', min: 12, max: 22, kg: 0.16, price: 42, style: 'dive', depths: [2,3], hooks: [1,2], baits: ['worm','krill'], col: '#9c8b6a', fin: '#4d422c' },
  { id: 'kkochidongjagae', bg: 'river', name: '꼬치동자개', grade: '희귀', min: 6, max: 10, kg: 0.03, price: 142, style: 'dive', depths: [2,3], hooks: [1], baits: ['worm','krill'], col: '#5c5140', fin: '#211c15' },
  { id: 'euneo', bg: 'river', name: '은어', grade: '일반', min: 12, max: 24, kg: 0.16, price: 46, style: 'lift', depths: [0,1], hooks: [1,2], baits: ['krill','gluten','worm'], col: '#a8b59a', fin: '#e0c25a' }
];

// 저수지 쓰레기 4종
const TRASH = [
  { id: 'bag', name: '찢어진 비닐봉지', penalty: 10, desc: '바닥에 가라앉아 있던 비닐... 수거 완료!' },
  { id: 'can', name: '녹슨 음료수 캔', penalty: 10, desc: '수초에 걸린 빈 캔을 건졌습니다.' },
  { id: 'boot', name: '헌 고무장화', penalty: 15, desc: '묵직해서 대물인 줄 알았건만 장화!' },
  { id: 'tangle', name: '엉킨 낚시줄', penalty: 20, desc: '버려진 원줄 뭉치... 푸느라 진땀 뺐네요!' }
];

function getFishShape(f) {
  const s = `${f.id} ${f.name}`;
  if (/eel|jangeo|loach|mikkuraji|chonggae|gireum|deureong|종개|미꾸|장어|뱀장|드렁허리/.test(s)) return 'eel';
  if (/catfish|megi|dongja|jagasa|tungga|daenong|miyugi|miljagae|메기|동자|자가사|퉁가|대농갱이|미유기|밀자개/.test(s)) return 'catfish';
  if (/sturgeon|철갑|chulgap/.test(s)) return 'sturgeon';
  if (/snakehead|gamul|kkuri|gangjun|ssogari|kkeokjeogi|가물|끄리|강준|쏘가|꺽저기/.test(s)) return 'predator';
  if (/puffer|hwangbok|bluegill|kkeok|dukjung|beodeulbungeo|황복|블루길|꺾지|둑중|버들붕어/.test(s)) return 'round';
  if (/gaksibungeo|nabjulgae|napjiri|imsil|각시붕어|납줄개|납지리|임실납자루/.test(s)) return 'bitterling';
  if (/gudgeon|kkuguri|dolmaja|baegasari|moraejusa|huinsumaja|ganeundolgogi|julmolgae|junggogi|꾸구리|돌마자|배가사리|모래주사|흰수마자|가는돌고기|줄몰개|중고기/.test(s)) return 'gudgeon';
  if (/bass|nuchi|morae|dolgogi|miloe|dongsari|배스|누치|모래|돌고|밀어/.test(s)) return 'bass';
  if (/carp|ingeo|hyang|baeng|daedu|choeo|잉어|향어|백련|대두|초어/.test(s)) return 'carp';
  if (/pirami|galgyeo|beodeul|shiri|mochi|sancheon|yeolmok|bingeo|\bungeo|song|hwangeo|euneo|피라|갈겨|버들|쉬리|모치|산천|열목|빙어|웅어|송어|황어|은어/.test(s)) return 'slim';
  return 'crucian';
}
function pixelFishSvg(f) {
  const shape = getFishShape(f);
  const c = f.col, fin = f.fin;
  let h = 0; for (let i = 0; i < f.id.length; i++) h = (h * 31 + f.id.charCodeAt(i)) >>> 0;
  const pat = h % 3; // 0: 줄무늬, 1: 점박이, 2: 등지느러미/옆줄 강조
  const hi = 'rgba(255,255,255,0.28)', sh = 'rgba(0,0,0,0.22)', patCol = 'rgba(0,0,0,0.20)';

  // 고유 종별 디테일 오버레이 (한국 민물고기 실제 혼인색·파마크·호피·귀점·골판 등)
  const sp = (id => {
    switch (id) {
      case 'pirami': return `<rect x="11" y="8" width="16" height="2" fill="#38bdf8" opacity=".65"/><rect x="12" y="10" width="2" height="3" fill="#f43f5e" opacity=".75"/><rect x="16" y="10" width="2" height="3" fill="#f43f5e" opacity=".75"/><rect x="20" y="10" width="2" height="3" fill="#f43f5e" opacity=".75"/><rect x="24" y="10" width="2" height="2" fill="#f43f5e" opacity=".7"/>`;
      case 'galgyeoni': return `<rect x="7" y="9" width="2" height="2" fill="#ef4444"/><rect x="12" y="8" width="2" height="5" fill="#0f766e" opacity=".55"/><rect x="16" y="8" width="2" height="5" fill="#f472b6" opacity=".6"/><rect x="20" y="8" width="2" height="5" fill="#0f766e" opacity=".55"/><rect x="24" y="8" width="2" height="5" fill="#f472b6" opacity=".55"/>`;
      case 'nabjaru': return `<rect x="12" y="7" width="11" height="2" fill="#2dd4bf" opacity=".7"/><rect x="13" y="9" width="11" height="4" fill="#fb7185" opacity=".58"/><rect x="11" y="7" width="2" height="2" fill="#0f172a" opacity=".7"/>`;
      case 'ssogari':
      case 'hwangssogari': return `<rect x="11" y="7" width="3" height="2" fill="#3f2d14" opacity=".75"/><rect x="16" y="8" width="3" height="3" fill="#3f2d14" opacity=".72"/><rect x="21" y="7" width="3" height="2" fill="#3f2d14" opacity=".72"/><rect x="14" y="11" width="3" height="2" fill="#3f2d14" opacity=".68"/><rect x="20" y="11" width="3" height="2" fill="#3f2d14" opacity=".68"/><rect x="25" y="9" width="3" height="2" fill="#3f2d14" opacity=".68"/>`;
      case 'gamulchi': return `<rect x="10" y="7" width="4" height="3" fill="#111810" opacity=".78"/><rect x="16" y="9" width="4" height="3" fill="#111810" opacity=".75"/><rect x="22" y="7" width="4" height="3" fill="#111810" opacity=".75"/><rect x="12" y="11" width="3" height="2" fill="#111810" opacity=".65"/><rect x="24" y="11" width="3" height="2" fill="#111810" opacity=".65"/>`;
      case 'dongjagae': return `<rect x="10" y="7" width="3" height="7" fill="#1c1917" opacity=".78"/><rect x="16" y="7" width="3" height="7" fill="#1c1917" opacity=".78"/><rect x="22" y="8" width="3" height="6" fill="#1c1917" opacity=".72"/><rect x="8" y="13" width="16" height="2" fill="#facc15" opacity=".7"/>`;
      case 'kkeokji': return `<rect x="10" y="8" width="2" height="2" fill="#0f172a"/><rect x="10" y="8" width="1" height="1" fill="#facc15" opacity=".8"/><rect x="14" y="5" width="2" height="11" fill="#1f1b10" opacity=".55"/><rect x="19" y="5" width="2" height="11" fill="#1f1b10" opacity=".55"/><rect x="24" y="6" width="2" height="9" fill="#1f1b10" opacity=".5"/>`;
      case 'hyangeo': return `<rect x="12" y="8" width="3" height="3" fill="#f59e0b" opacity=".85"/><rect x="17" y="9" width="3" height="3" fill="#fbbf24" opacity=".85"/><rect x="22" y="8" width="3" height="3" fill="#f59e0b" opacity=".8"/><rect x="15" y="12" width="2" height="2" fill="#d97706" opacity=".75"/>`;
      case 'swiri': return `<rect x="10" y="9" width="18" height="1" fill="#7c3aed" opacity=".85"/><rect x="10" y="10" width="18" height="1" fill="#22d3ee" opacity=".9"/><rect x="10" y="11" width="18" height="1" fill="#facc15" opacity=".9"/><rect x="33" y="5" width="3" height="1" fill="#0f172a"/><rect x="33" y="16" width="3" height="1" fill="#0f172a"/>`;
      case 'eoreumchi': return `<rect x="11" y="7" width="1" height="3" fill="#0f172a" opacity=".8"/><rect x="14" y="7" width="1" height="3" fill="#0f172a" opacity=".8"/><rect x="17" y="7" width="1" height="3" fill="#0f172a" opacity=".8"/><rect x="20" y="7" width="1" height="3" fill="#0f172a" opacity=".8"/><rect x="23" y="7" width="1" height="3" fill="#0f172a" opacity=".8"/><rect x="26" y="7" width="1" height="3" fill="#0f172a" opacity=".8"/>`;
      case 'sancheoneo': return `<rect x="12" y="9" width="2" height="3" fill="#1e3a5f" opacity=".78"/><rect x="16" y="9" width="2" height="3" fill="#1e3a5f" opacity=".78"/><rect x="20" y="9" width="2" height="3" fill="#1e3a5f" opacity=".78"/><rect x="24" y="9" width="2" height="3" fill="#1e3a5f" opacity=".78"/><rect x="10" y="7" width="1" height="1" fill="#0f172a"/><rect x="15" y="7" width="1" height="1" fill="#0f172a"/><rect x="22" y="7" width="1" height="1" fill="#0f172a"/>`;
      case 'yeolmok': return `<rect x="11" y="10" width="16" height="1" fill="#fb7185" opacity=".85"/><rect x="12" y="8" width="1" height="1" fill="#0f172a"/><rect x="15" y="7" width="1" height="1" fill="#0f172a"/><rect x="18" y="8" width="1" height="1" fill="#0f172a"/><rect x="21" y="7" width="1" height="1" fill="#0f172a"/><rect x="25" y="8" width="1" height="1" fill="#0f172a"/><rect x="17" y="12" width="1" height="1" fill="#0f172a"/><rect x="23" y="12" width="1" height="1" fill="#0f172a"/>`;
      case 'mujigaesong': return `<rect x="10" y="10" width="19" height="2" fill="#f472b6" opacity=".88"/><rect x="12" y="8" width="1" height="1" fill="#0f172a"/><rect x="16" y="7" width="1" height="1" fill="#0f172a"/><rect x="20" y="8" width="1" height="1" fill="#0f172a"/><rect x="24" y="7" width="1" height="1" fill="#0f172a"/><rect x="28" y="8" width="1" height="1" fill="#0f172a"/>`;
      case 'geumgangsan': return `<rect x="12" y="9" width="2" height="3" fill="#fbbf24" opacity=".9"/><rect x="16" y="9" width="2" height="3" fill="#fbbf24" opacity=".9"/><rect x="20" y="9" width="2" height="3" fill="#fbbf24" opacity=".9"/><rect x="24" y="9" width="2" height="3" fill="#fbbf24" opacity=".9"/>`;
      case 'hongsongeo': return `<rect x="10" y="12" width="18" height="2" fill="#7f1d1d" opacity=".6"/><rect x="13" y="9" width="2" height="2" fill="#fecaca" opacity=".75"/><rect x="19" y="9" width="2" height="2" fill="#fecaca" opacity=".75"/><rect x="25" y="9" width="2" height="2" fill="#fecaca" opacity=".7"/>`;
      case 'bluegill': return `<rect x="10" y="8" width="3" height="3" fill="#0f172a"/><rect x="14" y="5" width="2" height="12" fill="#1e3a5f" opacity=".55"/><rect x="19" y="5" width="2" height="12" fill="#1e3a5f" opacity=".55"/><rect x="24" y="6" width="2" height="10" fill="#1e3a5f" opacity=".5"/>`;
      case 'bass': return `<rect x="9" y="10" width="20" height="2" fill="#0f1f0a" opacity=".82"/><rect x="11" y="13" width="16" height="3" fill="#ecfdf5" opacity=".7"/><rect x="13" y="8" width="2" height="2" fill="#0f1f0a" opacity=".6"/><rect x="19" y="8" width="2" height="2" fill="#0f1f0a" opacity=".6"/><rect x="25" y="8" width="2" height="2" fill="#0f1f0a" opacity=".6"/>`;
      case 'hwangbok': return `<rect x="9" y="13" width="18" height="3" fill="#fef08a" opacity=".92"/><rect x="11" y="5" width="15" height="4" fill="#1f2937" opacity=".72"/><rect x="13" y="7" width="2" height="2" fill="#fff" opacity=".82"/><rect x="18" y="6" width="2" height="2" fill="#fff" opacity=".82"/><rect x="23" y="7" width="2" height="2" fill="#fff" opacity=".78"/>`;
      case 'cheolgap': return `<rect x="9" y="9" width="2" height="2" fill="#e2e8f0"/><rect x="13" y="9" width="2" height="2" fill="#e2e8f0"/><rect x="17" y="9" width="2" height="2" fill="#e2e8f0"/><rect x="21" y="9" width="2" height="2" fill="#e2e8f0"/><rect x="25" y="9" width="2" height="2" fill="#e2e8f0"/><rect x="8" y="13" width="18" height="1" fill="#cbd5e1" opacity=".8"/>`;
      case 'eollukdong': return `<rect x="10" y="6" width="4" height="8" fill="#2b2115" opacity=".72"/><rect x="17" y="6" width="4" height="8" fill="#2b2115" opacity=".72"/><rect x="24" y="7" width="3" height="7" fill="#2b2115" opacity=".65"/><rect x="14" y="8" width="2" height="3" fill="#fef3c7" opacity=".45"/><rect x="21" y="8" width="2" height="3" fill="#fef3c7" opacity=".45"/>`;
      case 'chamjonggae':
      case 'gireumjonggae': return `<rect x="10" y="10" width="2" height="2" fill="#292524" opacity=".78"/><rect x="14" y="10" width="2" height="2" fill="#292524" opacity=".78"/><rect x="18" y="10" width="2" height="2" fill="#292524" opacity=".78"/><rect x="22" y="10" width="2" height="2" fill="#292524" opacity=".78"/><rect x="26" y="10" width="2" height="2" fill="#292524" opacity=".78"/>`;
      case 'dolgogi':
      case 'gamdolgogi': return `<rect x="8" y="10" width="21" height="2" fill="#18181b" opacity=".78"/><rect x="13" y="2" width="6" height="2" fill="#fbbf24" opacity=".85"/>`;
      case 'daewangingeo': return `<rect x="12" y="6" width="5" height="3" fill="#dc2626" opacity=".85"/><rect x="21" y="8" width="4" height="3" fill="#dc2626" opacity=".8"/><rect x="16" y="12" width="5" height="2" fill="#fef3c7" opacity=".78"/>`;
      case 'wolcheok': return `<rect x="11" y="7" width="16" height="2" fill="#fef08a" opacity=".75"/><rect x="15" y="10" width="3" height="2" fill="#b45309" opacity=".65"/><rect x="21" y="10" width="3" height="2" fill="#b45309" opacity=".65"/>`;
      case 'gaksibungeo': return `<rect x="10" y="10" width="13" height="1" fill="#7c3aed" opacity=".72"/><rect x="10" y="11" width="12" height="1" fill="#f472b6" opacity=".75"/><rect x="14" y="8" width="2" height="2" fill="#fb7185" opacity=".8"/><rect x="19" y="8" width="2" height="2" fill="#fb7185" opacity=".8"/><rect x="16" y="13" width="2" height="1" fill="#fb7185" opacity=".7"/>`;
      case 'tteokbungeo': return `<rect x="10" y="5" width="17" height="1" fill="#6b6350" opacity=".55"/><rect x="13" y="9" width="2" height="1" fill="#fff7d6" opacity=".7"/><rect x="18" y="9" width="2" height="1" fill="#fff7d6" opacity=".7"/><rect x="23" y="9" width="2" height="1" fill="#fff7d6" opacity=".7"/><rect x="15" y="12" width="2" height="1" fill="#a89a70" opacity=".8"/><rect x="20" y="12" width="2" height="1" fill="#a89a70" opacity=".8"/><rect x="16" y="14" width="5" height="1" fill="#f8fafc" opacity=".5"/>`;
      case 'huinjulnabjulgae': return `<rect x="14" y="4" width="10" height="1" fill="#ffffff" opacity=".9"/><rect x="15" y="16" width="9" height="1" fill="#ffffff" opacity=".9"/><rect x="9" y="12" width="14" height="2" fill="#fb7185" opacity=".72"/><rect x="22" y="8" width="2" height="2" fill="#38bdf8" opacity=".65"/><rect x="12" y="9" width="2" height="2" fill="#e0f2fe" opacity=".7"/>`;
      case 'gasinapjiri': return `<rect x="9" y="7" width="15" height="2" fill="#2f6f7a" opacity=".6"/><rect x="15" y="16" width="9" height="1" fill="#111827" opacity=".8"/><rect x="8" y="12" width="2" height="3" fill="#f1f5f9" opacity=".7"/><rect x="24" y="8" width="1" height="5" fill="#e2e8f0" opacity=".65"/><rect x="13" y="10" width="1" height="3" fill="#e2e8f0" opacity=".5"/>`;
      case 'keunnapjiri': return `<rect x="15" y="16" width="9" height="1" fill="#ffffff" opacity=".85"/><rect x="18" y="4" width="4" height="2" fill="#1f2937" opacity=".62"/><rect x="9" y="11" width="15" height="1" fill="#64748b" opacity=".6"/><rect x="12" y="8" width="2" height="2" fill="#e2e8f0" opacity=".65"/><rect x="22" y="13" width="2" height="1" fill="#cbd5e1" opacity=".65"/>`;
      case 'julmolgae': return `<rect x="4" y="11" width="27" height="1" fill="#2f3b2f" opacity=".72"/><rect x="11" y="9" width="2" height="1" fill="#f0e6c8" opacity=".65"/><rect x="18" y="12" width="2" height="1" fill="#f0e6c8" opacity=".55"/><rect x="25" y="9" width="2" height="1" fill="#f0e6c8" opacity=".5"/>`;
      case 'junggogi': return `<rect x="10" y="9" width="3" height="2" fill="#2f3524" opacity=".75"/><rect x="15" y="10" width="3" height="2" fill="#2f3524" opacity=".72"/><rect x="21" y="8" width="3" height="2" fill="#2f3524" opacity=".7"/><rect x="25" y="12" width="2" height="1" fill="#2f3524" opacity=".65"/><rect x="12" y="14" width="2" height="1" fill="#2f3524" opacity=".6"/><rect x="14" y="5" width="2" height="2" fill="#e0c25a" opacity=".6"/>`;
      case 'songsari': return `<rect x="11" y="11" width="17" height="1" fill="#8a7a52" opacity=".55"/><rect x="13" y="8" width="1" height="6" fill="#fff7d6" opacity=".35"/><rect x="20" y="8" width="1" height="6" fill="#fff7d6" opacity=".3"/><rect x="26" y="9" width="2" height="1" fill="#38bdf8" opacity=".5"/><rect x="11" y="12" width="6" height="1" fill="#f59e0b" opacity=".4"/>`;
      case 'daenonggaengi': return `<rect x="10" y="8" width="4" height="6" fill="#4a4030" opacity=".55"/><rect x="18" y="8" width="4" height="6" fill="#4a4030" opacity=".5"/><rect x="25" y="9" width="3" height="5" fill="#4a4030" opacity=".48"/><rect x="8" y="13" width="22" height="1" fill="#e8dcc0" opacity=".65"/><rect x="3" y="13" width="3" height="1" fill="#facc15" opacity=".5"/>`;
      case 'deureongheori': return `<rect x="9" y="10" width="2" height="3" fill="#3d3216" opacity=".6"/><rect x="15" y="11" width="2" height="3" fill="#3d3216" opacity=".6"/><rect x="22" y="11" width="2" height="3" fill="#3d3216" opacity=".6"/><rect x="29" y="12" width="2" height="2" fill="#3d3216" opacity=".55"/><rect x="6" y="10" width="20" height="1" fill="#f5e6b8" opacity=".5"/><rect x="3" y="11" width="2" height="1" fill="#facc15" opacity=".6"/>`;
      case 'yeonjunmochi': return `<rect x="10" y="9" width="3" height="2" fill="#3f3520" opacity=".7"/><rect x="16" y="11" width="3" height="2" fill="#3f3520" opacity=".68"/><rect x="22" y="8" width="3" height="2" fill="#3f3520" opacity=".65"/><rect x="26" y="12" width="2" height="1" fill="#3f3520" opacity=".6"/><rect x="12" y="12" width="3" height="1" fill="#d9b45a" opacity=".55"/>`;
      case 'beodeulbungeo': return `<rect x="11" y="7" width="2" height="9" fill="#1e3a5f" opacity=".55"/><rect x="16" y="6" width="2" height="11" fill="#1e3a5f" opacity=".55"/><rect x="21" y="7" width="2" height="9" fill="#1e3a5f" opacity=".55"/><rect x="8" y="15" width="10" height="2" fill="#e87a4a" opacity=".7"/><rect x="24" y="12" width="3" height="3" fill="#f59e0b" opacity=".65"/>`;
      case 'kkuguri': return `<rect x="9" y="8" width="3" height="6" fill="#3f3520" opacity=".7"/><rect x="15" y="9" width="3" height="5" fill="#3f3520" opacity=".68"/><rect x="21" y="9" width="3" height="5" fill="#3f3520" opacity=".65"/><rect x="26" y="10" width="2" height="3" fill="#3f3520" opacity=".6"/><rect x="7" y="8" width="4" height="1" fill="#f5e6c8" opacity=".5"/><rect x="3" y="14" width="3" height="1" fill="#facc15" opacity=".6"/>`;
      case 'dolmaja': return `<rect x="9" y="10" width="3" height="2" fill="#3d3522" opacity=".65"/><rect x="15" y="9" width="2" height="2" fill="#3d3522" opacity=".65"/><rect x="21" y="10" width="3" height="2" fill="#3d3522" opacity=".65"/><rect x="26" y="9" width="2" height="2" fill="#3d3522" opacity=".6"/><rect x="11" y="12" width="14" height="1" fill="#e8dcc0" opacity=".55"/>`;
      case 'ganeundolgogi': return `<rect x="5" y="11" width="26" height="1" fill="#1c1f18" opacity=".75"/><rect x="11" y="8" width="2" height="2" fill="#facc15" opacity=".7"/><rect x="18" y="8" width="2" height="2" fill="#facc15" opacity=".65"/><rect x="25" y="9" width="2" height="1" fill="#facc15" opacity=".6"/>`;
      case 'baegasari': return `<rect x="13" y="5" width="8" height="2" fill="#f59e0b" opacity=".75"/><rect x="10" y="10" width="3" height="2" fill="#3d3522" opacity=".65"/><rect x="17" y="9" width="3" height="2" fill="#3d3522" opacity=".65"/><rect x="24" y="10" width="3" height="2" fill="#3d3522" opacity=".6"/>`;
      case 'miyugi': return `<rect x="12" y="10" width="16" height="1" fill="#1c1812" opacity=".65"/><rect x="9" y="8" width="2" height="5" fill="#1c1812" opacity=".55"/><rect x="16" y="8" width="2" height="5" fill="#1c1812" opacity=".5"/><rect x="23" y="9" width="2" height="4" fill="#1c1812" opacity=".5"/><rect x="6" y="12" width="24" height="1" fill="#cbd5e1" opacity=".45"/><rect x="1" y="9" width="3" height="1" fill="#facc15" opacity=".55"/>`;
      case 'kkeokjeogi': return `<rect x="10" y="7" width="3" height="3" fill="#5a2f1c" opacity=".75"/><rect x="16" y="8" width="3" height="3" fill="#5a2f1c" opacity=".72"/><rect x="22" y="7" width="3" height="3" fill="#5a2f1c" opacity=".7"/><rect x="26" y="10" width="3" height="2" fill="#5a2f1c" opacity=".65"/><rect x="13" y="12" width="12" height="1" fill="#e87a4a" opacity=".6"/><rect x="4" y="5" width="20" height="2" fill="#5a3a1c" opacity=".45"/>`;
      case 'susumikkuri': return `<rect x="10" y="9" width="2" height="5" fill="#2a2110" opacity=".75"/><rect x="16" y="10" width="2" height="4" fill="#2a2110" opacity=".75"/><rect x="23" y="11" width="2" height="3" fill="#2a2110" opacity=".72"/><rect x="30" y="11" width="2" height="2" fill="#2a2110" opacity=".68"/><rect x="12" y="10" width="2" height="3" fill="#facc15" opacity=".6"/><rect x="19" y="11" width="2" height="2" fill="#facc15" opacity=".6"/>`;
      case 'saekomikkuri': return `<rect x="4" y="11" width="4" height="3" fill="#f1f5f9" opacity=".75"/><rect x="12" y="10" width="3" height="3" fill="#4f442c" opacity=".7"/><rect x="19" y="11" width="3" height="3" fill="#4f442c" opacity=".68"/><rect x="27" y="11" width="3" height="2" fill="#4f442c" opacity=".65"/><rect x="14" y="12" width="10" height="1" fill="#e8dcc0" opacity=".55"/>`;
      case 'hwangeo': return `<rect x="9" y="12" width="19" height="1" fill="#d97706" opacity=".72"/><rect x="10" y="10" width="17" height="1" fill="#fbbf24" opacity=".5"/><rect x="16" y="8" width="2" height="6" fill="#1e3a5f" opacity=".4"/><rect x="24" y="8" width="2" height="6" fill="#1e3a5f" opacity=".4"/><rect x="11" y="8" width="1" height="1" fill="#0f172a"/>`;
      case 'daehwangeo': return `<rect x="10" y="12" width="18" height="1" fill="#c2410c" opacity=".72"/><rect x="11" y="8" width="2" height="2" fill="#1f2937" opacity=".7"/><rect x="17" y="9" width="2" height="2" fill="#1f2937" opacity=".65"/><rect x="23" y="8" width="2" height="2" fill="#1f2937" opacity=".65"/><rect x="13" y="10" width="14" height="1" fill="#fbbf24" opacity=".5"/><rect x="32" y="12" width="3" height="1" fill="#e07a3a" opacity=".8"/>`;
      case 'moraejusa': return `<rect x="8" y="9" width="3" height="2" fill="#3d3522" opacity=".68"/><rect x="14" y="8" width="3" height="2" fill="#3d3522" opacity=".68"/><rect x="20" y="9" width="3" height="2" fill="#3d3522" opacity=".68"/><rect x="26" y="8" width="2" height="2" fill="#3d3522" opacity=".62"/><rect x="11" y="12" width="14" height="1" fill="#f5e6c8" opacity=".55"/><rect x="3" y="14" width="4" height="1" fill="#facc15" opacity=".6"/><rect x="16" y="10" width="2" height="1" fill="#e87a4a" opacity=".55"/>`;
      case 'huinsumaja': return `<rect x="9" y="9" width="2" height="2" fill="#5c4a2e" opacity=".85"/><rect x="14" y="10" width="2" height="2" fill="#5c4a2e" opacity=".85"/><rect x="19" y="9" width="2" height="2" fill="#5c4a2e" opacity=".85"/><rect x="24" y="10" width="2" height="2" fill="#5c4a2e" opacity=".85"/><rect x="28" y="9" width="2" height="2" fill="#5c4a2e" opacity=".8"/><rect x="3" y="14" width="5" height="1" fill="#f8fafc" opacity=".85"/><rect x="1" y="15" width="2" height="2" fill="#f8fafc" opacity=".8"/><rect x="1" y="12" width="2" height="2" fill="#f8fafc" opacity=".7"/>`;
      case 'imsilnabjaru': return `<rect x="10" y="7" width="14" height="2" fill="#eab308" opacity=".55"/><rect x="10" y="11" width="15" height="1" fill="#0f766e" opacity=".7"/><rect x="11" y="12" width="14" height="2" fill="#fb7185" opacity=".5"/><rect x="15" y="5" width="8" height="1" fill="#fff7d6" opacity=".7"/><rect x="16" y="16" width="7" height="1" fill="#fb7185" opacity=".65"/>`;
      case 'dongsari': return `<rect x="9" y="8" width="4" height="7" fill="#2b2115" opacity=".72"/><rect x="16" y="7" width="4" height="8" fill="#2b2115" opacity=".68"/><rect x="23" y="8" width="3" height="6" fill="#2b2115" opacity=".65"/><rect x="12" y="9" width="2" height="2" fill="#fef3c7" opacity=".55"/><rect x="20" y="10" width="2" height="2" fill="#fef3c7" opacity=".5"/><rect x="5" y="7" width="3" height="6" fill="#3d3020" opacity=".55"/>`;
      case 'nundongjagae': return `<rect x="8" y="13" width="22" height="2" fill="#f5e6c8" opacity=".72"/><rect x="8" y="8" width="12" height="2" fill="#3f3524" opacity=".65"/><rect x="7" y="9" width="2" height="2" fill="#0f172a"/><rect x="7" y="9" width="1" height="1" fill="#facc15"/><rect x="12" y="10" width="2" height="2" fill="#fef3c7" opacity=".6"/><rect x="18" y="11" width="2" height="2" fill="#fef3c7" opacity=".55"/>`;
      case 'miljagae': return `<rect x="10" y="7" width="3" height="8" fill="#3d3426" opacity=".62"/><rect x="16" y="7" width="3" height="8" fill="#3d3426" opacity=".6"/><rect x="23" y="8" width="3" height="6" fill="#3d3426" opacity=".58"/><rect x="9" y="14" width="18" height="1" fill="#facc15" opacity=".55"/><rect x="12" y="10" width="2" height="1" fill="#e8dcc0" opacity=".55"/>`;
      case 'kkochidongjagae': return `<rect x="9" y="7" width="4" height="8" fill="#e8dcc0" opacity=".72"/><rect x="16" y="8" width="4" height="7" fill="#e8dcc0" opacity=".68"/><rect x="23" y="9" width="3" height="5" fill="#e8dcc0" opacity=".65"/><rect x="13" y="8" width="3" height="6" fill="#211c15" opacity=".65"/><rect x="20" y="9" width="3" height="5" fill="#211c15" opacity=".62"/><rect x="6" y="15" width="18" height="1" fill="#211c15" opacity=".7"/>`;
      case 'euneo': return `<rect x="10" y="9" width="17" height="1" fill="#f59e0b" opacity=".62"/><rect x="12" y="8" width="2" height="2" fill="#f97316" opacity=".75"/><rect x="18" y="10" width="2" height="2" fill="#f97316" opacity=".7"/><rect x="24" y="8" width="2" height="2" fill="#f97316" opacity=".7"/><rect x="11" y="12" width="16" height="1" fill="#fbbf24" opacity=".55"/>`;
      default: return '';
    }
  })(f.id);
  const wrapSp = svg => sp ? svg.replace('</svg>', sp + '</svg>') : svg;

  if (shape === 'eel') {
    return wrapSp(`<svg viewBox="0 0 40 22" width="160" height="88" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="26" height="2" fill="${fin}" opacity=".85"/>
      <rect x="14" y="13" width="21" height="2" fill="${fin}" opacity=".8"/>
      <rect x="3" y="10" width="9" height="4" fill="${c}"/>
      <rect x="11" y="9" width="8" height="4" fill="${c}"/>
      <rect x="18" y="10" width="9" height="4" fill="${c}"/>
      <rect x="26" y="11" width="9" height="3" fill="${c}"/>
      <rect x="34" y="11" width="4" height="2" fill="${fin}"/>
      <rect x="4" y="10" width="20" height="1" fill="${hi}"/>
      <rect x="10" y="13" width="18" height="1" fill="${sh}"/>
      ${pat === 1 ? `<rect x="12" y="11" width="2" height="1" fill="${patCol}"/><rect x="19" y="11" width="2" height="1" fill="${patCol}"/><rect x="27" y="12" width="2" height="1" fill="${patCol}"/>` : `<rect x="13" y="9" width="2" height="4" fill="${patCol}"/><rect x="22" y="10" width="2" height="4" fill="${patCol}"/>`}
      <rect x="5" y="11" width="2" height="2" fill="#061317"/><rect x="5" y="11" width="1" height="1" fill="#fff"/>
      <rect x="2" y="13" width="2" height="1" fill="${fin}"/>
    </svg>`);
  }
  if (shape === 'catfish') {
    return wrapSp(`<svg viewBox="0 0 40 22" width="160" height="88" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="12" width="4" height="1" fill="${fin}"/><rect x="2" y="14" width="3" height="1" fill="${fin}"/>
      <rect x="1" y="10" width="3" height="1" fill="${fin}"/>
      <rect x="16" y="15" width="14" height="3" fill="${fin}"/>
      <rect x="12" y="4" width="5" height="3" fill="${fin}"/>
      <rect x="31" y="8" width="5" height="6" fill="${fin}"/><rect x="36" y="7" width="2" height="8" fill="${fin}"/>
      <rect x="4" y="7" width="20" height="8" fill="${c}"/>
      <rect x="22" y="9" width="10" height="5" fill="${c}"/>
      <rect x="6" y="7" width="16" height="2" fill="${hi}"/>
      <rect x="6" y="14" width="18" height="2" fill="${sh}"/>
      ${pat !== 2 ? `<rect x="14" y="9" width="2" height="2" fill="${patCol}"/><rect x="20" y="10" width="2" height="2" fill="${patCol}"/><rect x="26" y="10" width="1" height="2" fill="${patCol}"/>` : `<rect x="12" y="8" width="14" height="1" fill="${patCol}"/>`}
      <rect x="7" y="9" width="2" height="2" fill="#061317"/><rect x="7" y="9" width="1" height="1" fill="#fff"/>
      <rect x="4" y="11" width="3" height="1" fill="#061317"/>
    </svg>`);
  }
  if (shape === 'sturgeon') {
    return wrapSp(`<svg viewBox="0 0 40 22" width="160" height="88" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="32" y="6" width="3" height="5" fill="${fin}"/><rect x="35" y="3" width="3" height="6" fill="${fin}"/><rect x="33" y="12" width="3" height="4" fill="${fin}"/>
      <rect x="14" y="4" width="3" height="3" fill="${fin}"/><rect x="20" y="5" width="3" height="2" fill="${fin}"/><rect x="26" y="6" width="3" height="2" fill="${fin}"/>
      <rect x="1" y="11" width="7" height="3" fill="${c}"/>
      <rect x="7" y="8" width="20" height="7" fill="${c}"/>
      <rect x="26" y="9" width="7" height="5" fill="${c}"/>
      <rect x="10" y="10" width="2" height="2" fill="${hi}"/><rect x="15" y="10" width="2" height="2" fill="${hi}"/><rect x="20" y="10" width="2" height="2" fill="${hi}"/><rect x="25" y="10" width="2" height="2" fill="${hi}"/>
      <rect x="8" y="14" width="18" height="2" fill="${sh}"/>
      <rect x="11" y="15" width="6" height="2" fill="${fin}"/><rect x="21" y="14" width="5" height="2" fill="${fin}"/>
      <rect x="8" y="10" width="2" height="2" fill="#061317"/><rect x="8" y="10" width="1" height="1" fill="#fff"/>
    </svg>`);
  }
  if (shape === 'predator') {
    return wrapSp(`<svg viewBox="0 0 40 22" width="160" height="88" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="31" y="7" width="3" height="8" fill="${fin}"/><rect x="34" y="5" width="3" height="5" fill="${fin}"/><rect x="34" y="12" width="3" height="5" fill="${fin}"/>
      <rect x="12" y="3" width="4" height="3" fill="${fin}"/><rect x="17" y="2" width="3" height="4" fill="${fin}"/><rect x="21" y="3" width="6" height="3" fill="${fin}"/>
      <rect x="18" y="15" width="7" height="3" fill="${fin}"/><rect x="10" y="15" width="5" height="2" fill="${fin}"/>
      <rect x="2" y="10" width="6" height="4" fill="${c}"/>
      <rect x="7" y="6" width="24" height="9" fill="${c}"/>
      <rect x="9" y="6" width="18" height="2" fill="${hi}"/>
      <rect x="9" y="14" width="18" height="2" fill="${sh}"/>
      ${pat === 0 ? `<rect x="12" y="7" width="2" height="7" fill="${patCol}"/><rect x="17" y="7" width="2" height="7" fill="${patCol}"/><rect x="22" y="7" width="2" height="7" fill="${patCol}"/><rect x="27" y="8" width="1" height="6" fill="${patCol}"/>` : `<rect x="13" y="8" width="2" height="2" fill="${patCol}"/><rect x="18" y="10" width="2" height="2" fill="${patCol}"/><rect x="23" y="8" width="2" height="2" fill="${patCol}"/><rect x="27" y="11" width="2" height="1" fill="${patCol}"/>`}
      <rect x="6" y="8" width="3" height="3" fill="#061317"/><rect x="6" y="8" width="1" height="1" fill="#fff"/>
      <rect x="2" y="12" width="4" height="1" fill="#061317"/>
    </svg>`);
  }
  if (shape === 'round') {
    return wrapSp(`<svg viewBox="0 0 40 22" width="160" height="88" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="29" y="8" width="4" height="6" fill="${fin}"/><rect x="33" y="6" width="3" height="10" fill="${fin}"/>
      <rect x="11" y="1" width="13" height="3" fill="${fin}"/><rect x="13" y="17" width="10" height="3" fill="${fin}"/>
      <rect x="7" y="5" width="22" height="12" fill="${c}"/>
      <rect x="10" y="3" width="16" height="16" fill="${c}"/>
      <rect x="4" y="8" width="4" height="6" fill="${c}"/>
      <rect x="10" y="4" width="15" height="2" fill="${hi}"/>
      <rect x="10" y="16" width="15" height="2" fill="${sh}"/>
      ${pat === 0 ? `<rect x="13" y="5" width="2" height="11" fill="${patCol}"/><rect x="18" y="5" width="2" height="11" fill="${patCol}"/><rect x="23" y="6" width="2" height="9" fill="${patCol}"/>` : `<rect x="14" y="7" width="2" height="2" fill="${patCol}"/><rect x="20" y="9" width="2" height="2" fill="${patCol}"/><rect x="16" y="13" width="2" height="2" fill="${patCol}"/>`}
      <rect x="8" y="8" width="3" height="3" fill="#061317"/><rect x="8" y="8" width="1" height="1" fill="#fff"/>
      <rect x="4" y="11" width="2" height="1" fill="#061317"/>
    </svg>`);
  }
  if (shape === 'slim') {
    return wrapSp(`<svg viewBox="0 0 40 22" width="160" height="88" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="30" y="8" width="3" height="6" fill="${fin}"/><rect x="33" y="5" width="3" height="4" fill="${fin}"/><rect x="33" y="13" width="3" height="4" fill="${fin}"/><rect x="36" y="4" width="2" height="3" fill="${fin}"/><rect x="36" y="15" width="2" height="3" fill="${fin}"/>
      <rect x="15" y="4" width="6" height="3" fill="${fin}"/><rect x="20" y="14" width="5" height="3" fill="${fin}"/>
      <rect x="3" y="10" width="4" height="3" fill="${c}"/>
      <rect x="6" y="7" width="25" height="7" fill="${c}"/>
      <rect x="8" y="7" width="20" height="2" fill="${hi}"/>
      <rect x="8" y="12" width="20" height="2" fill="rgba(255,255,255,0.34)"/>
      ${pat === 1 ? `<rect x="13" y="9" width="2" height="2" fill="${patCol}"/><rect x="17" y="9" width="2" height="2" fill="${patCol}"/><rect x="21" y="9" width="2" height="2" fill="${patCol}"/><rect x="25" y="9" width="2" height="2" fill="${patCol}"/>` : `<rect x="11" y="10" width="17" height="1" fill="${fin}"/>`}
      <rect x="7" y="9" width="2" height="2" fill="#061317"/><rect x="7" y="9" width="1" height="1" fill="#fff"/>
      <rect x="3" y="11" width="2" height="1" fill="#061317"/>
    </svg>`);
  }
  if (shape === 'carp') {
    return wrapSp(`<svg viewBox="0 0 40 22" width="160" height="88" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="30" y="6" width="3" height="10" fill="${fin}"/><rect x="33" y="4" width="3" height="5" fill="${fin}"/><rect x="33" y="13" width="3" height="5" fill="${fin}"/><rect x="36" y="3" width="2" height="3" fill="${fin}"/><rect x="36" y="16" width="2" height="3" fill="${fin}"/>
      <rect x="12" y="1" width="15" height="4" fill="${fin}"/>
      <rect x="18" y="17" width="8" height="3" fill="${fin}"/><rect x="11" y="16" width="5" height="3" fill="${fin}"/>
      <rect x="6" y="6" width="24" height="11" fill="${c}"/>
      <rect x="9" y="4" width="18" height="14" fill="${c}"/>
      <rect x="3" y="9" width="4" height="5" fill="${c}"/>
      <rect x="2" y="13" width="2" height="2" fill="${fin}"/>
      <rect x="9" y="5" width="17" height="2" fill="${hi}"/>
      <rect x="9" y="16" width="17" height="2" fill="${sh}"/>
      <rect x="13" y="8" width="2" height="1" fill="${patCol}"/><rect x="17" y="8" width="2" height="1" fill="${patCol}"/><rect x="21" y="8" width="2" height="1" fill="${patCol}"/><rect x="15" y="11" width="2" height="1" fill="${patCol}"/><rect x="19" y="11" width="2" height="1" fill="${patCol}"/><rect x="23" y="11" width="2" height="1" fill="${patCol}"/>
      <rect x="7" y="8" width="3" height="3" fill="#061317"/><rect x="7" y="8" width="1" height="1" fill="#fff"/>
      <rect x="3" y="11" width="2" height="1" fill="#061317"/>
    </svg>`);
  }
  if (shape === 'bass') {
    return wrapSp(`<svg viewBox="0 0 40 22" width="160" height="88" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="30" y="7" width="3" height="8" fill="${fin}"/><rect x="33" y="5" width="3" height="12" fill="${fin}"/>
      <rect x="12" y="2" width="7" height="3" fill="${fin}"/><rect x="20" y="3" width="6" height="3" fill="${fin}"/>
      <rect x="18" y="16" width="7" height="3" fill="${fin}"/><rect x="11" y="16" width="5" height="2" fill="${fin}"/>
      <rect x="3" y="8" width="5" height="6" fill="${c}"/>
      <rect x="7" y="5" width="23" height="11" fill="${c}"/>
      <rect x="9" y="5" width="18" height="2" fill="${hi}"/>
      <rect x="9" y="14" width="18" height="2" fill="${sh}"/>
      <rect x="11" y="10" width="17" height="2" fill="${patCol}"/>
      <rect x="14" y="8" width="1" height="5" fill="${patCol}"/><rect x="19" y="8" width="1" height="5" fill="${patCol}"/><rect x="24" y="8" width="1" height="5" fill="${patCol}"/>
      <rect x="7" y="7" width="3" height="3" fill="#061317"/><rect x="7" y="7" width="1" height="1" fill="#fff"/>
      <rect x="2" y="11" width="4" height="1" fill="#061317"/>
    </svg>`);
  }
  if (shape === 'bitterling') {
    return wrapSp(`<svg viewBox="0 0 40 22" width="160" height="88" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="29" y="7" width="3" height="8" fill="${fin}"/><rect x="32" y="5" width="3" height="5" fill="${fin}"/><rect x="32" y="12" width="3" height="5" fill="${fin}"/><rect x="35" y="4" width="2" height="3" fill="${fin}"/><rect x="35" y="15" width="2" height="3" fill="${fin}"/>
      <rect x="13" y="4" width="11" height="3" fill="${fin}"/><rect x="16" y="3" width="6" height="1" fill="${fin}"/>
      <rect x="15" y="16" width="9" height="3" fill="${fin}"/><rect x="13" y="15" width="3" height="2" fill="${fin}"/>
      <rect x="7" y="8" width="21" height="7" fill="${c}"/>
      <rect x="10" y="6" width="15" height="11" fill="${c}"/>
      <rect x="3" y="9" width="5" height="5" fill="${c}"/>
      <rect x="11" y="7" width="13" height="2" fill="${hi}"/>
      <rect x="12" y="14" width="12" height="2" fill="${sh}"/>
      ${pat === 0 ? `<rect x="14" y="9" width="2" height="5" fill="${patCol}"/><rect x="19" y="9" width="2" height="5" fill="${patCol}"/><rect x="23" y="9" width="1" height="4" fill="${patCol}"/>` : `<rect x="14" y="9" width="1" height="1" fill="${patCol}"/><rect x="18" y="11" width="1" height="1" fill="${patCol}"/><rect x="22" y="9" width="1" height="1" fill="${patCol}"/>`}
      <rect x="7" y="9" width="3" height="3" fill="#061317"/><rect x="7" y="9" width="1" height="1" fill="#fff"/>
      <rect x="3" y="11" width="2" height="1" fill="#061317"/>
    </svg>`);
  }
  if (shape === 'gudgeon') {
    return wrapSp(`<svg viewBox="0 0 40 22" width="160" height="88" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="30" y="8" width="3" height="6" fill="${fin}"/><rect x="33" y="6" width="3" height="4" fill="${fin}"/><rect x="33" y="13" width="3" height="3" fill="${fin}"/>
      <rect x="13" y="5" width="7" height="3" fill="${fin}"/><rect x="20" y="14" width="6" height="3" fill="${fin}"/>
      <rect x="3" y="12" width="5" height="3" fill="${c}"/>
      <rect x="7" y="7" width="13" height="8" fill="${c}"/>
      <rect x="19" y="8" width="13" height="6" fill="${c}"/>
      <rect x="9" y="7" width="11" height="2" fill="${hi}"/>
      <rect x="9" y="13" width="18" height="2" fill="${sh}"/>
      ${pat === 0 ? `<rect x="11" y="9" width="2" height="2" fill="${patCol}"/><rect x="16" y="10" width="2" height="2" fill="${patCol}"/><rect x="21" y="9" width="2" height="2" fill="${patCol}"/><rect x="26" y="10" width="2" height="1" fill="${patCol}"/>` : `<rect x="10" y="10" width="16" height="1" fill="${patCol}"/>`}
      <rect x="8" y="8" width="3" height="3" fill="#061317"/><rect x="8" y="8" width="1" height="1" fill="#fff"/>
      <rect x="3" y="14" width="3" height="1" fill="#061317"/>
    </svg>`);
  }
  // crucian (토종붕어 · 월척 · 떡붕어)
  return wrapSp(`<svg viewBox="0 0 40 22" width="160" height="88" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
    <rect x="30" y="7" width="3" height="8" fill="${fin}"/>
    <rect x="33" y="5" width="3" height="5" fill="${fin}"/>
    <rect x="33" y="12" width="3" height="5" fill="${fin}"/>
    <rect x="36" y="4" width="2" height="3" fill="${fin}"/>
    <rect x="36" y="15" width="2" height="3" fill="${fin}"/>
    <rect x="13" y="2" width="11" height="3" fill="${fin}"/>
    <rect x="15" y="1" width="7" height="2" fill="${fin}"/>
    <rect x="18" y="17" width="7" height="3" fill="${fin}"/>
    <rect x="11" y="16" width="5" height="2" fill="${fin}"/>
    <rect x="7" y="6" width="22" height="10" fill="${c}"/>
    <rect x="10" y="4" width="15" height="14" fill="${c}"/>
    <rect x="4" y="8" width="4" height="6" fill="${c}"/>
    <rect x="2" y="10" width="2" height="3" fill="${c}"/>
    <rect x="10" y="5" width="14" height="2" fill="${hi}"/>
    <rect x="10" y="15" width="14" height="2" fill="${sh}"/>
    <rect x="12" y="6" width="2" height="10" fill="${patCol}"/>
    ${pat === 0 ? `<rect x="16" y="6" width="1" height="9" fill="${patCol}"/><rect x="21" y="7" width="1" height="8" fill="${patCol}"/>` : `<rect x="15" y="8" width="1" height="1" fill="${patCol}"/><rect x="19" y="9" width="1" height="1" fill="${patCol}"/><rect x="23" y="8" width="1" height="1" fill="${patCol}"/><rect x="21" y="12" width="1" height="1" fill="${patCol}"/>`}
    <rect x="7" y="8" width="3" height="3" fill="#061317"/>
    <rect x="7" y="8" width="1" height="1" fill="#ffffff"/>
    <rect x="3" y="11" width="2" height="1" fill="#061317"/>
  </svg>`);
}
function pixelTrashSvg(tr) {
  const c = tr.id === 'boot' ? '#3f524c' : (tr.id === 'can' ? '#a44a3f' : (tr.id === 'tangle' ? '#7fd6b8' : '#8da8a5'));
  const hi = 'rgba(255,255,255,0.24)';
  if (tr.id === 'tangle') {
    return `<svg viewBox="0 0 28 24" width="112" height="96" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="7" width="10" height="2" fill="${c}"/>
      <rect x="14" y="5" width="8" height="2" fill="${c}"/>
      <rect x="5" y="9" width="2" height="7" fill="${c}"/>
      <rect x="9" y="10" width="11" height="2" fill="#e6f2ec"/>
      <rect x="18" y="8" width="2" height="8" fill="${c}"/>
      <rect x="7" y="15" width="14" height="2" fill="#5eb09b"/>
      <rect x="11" y="7" width="2" height="9" fill="${hi}"/>
      <rect x="19" y="15" width="3" height="2" fill="#ff6b6b"/>
    </svg>`;
  }
  if (tr.id === 'boot') {
    return `<svg viewBox="0 0 28 24" width="112" height="96" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="9" y="3" width="9" height="14" fill="${c}"/>
      <rect x="9" y="3" width="9" height="2" fill="${hi}"/>
      <rect x="7" y="15" width="16" height="6" fill="${c}"/>
      <rect x="7" y="20" width="16" height="2" fill="#232e2a"/>
      <rect x="11" y="6" width="2" height="8" fill="${hi}"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 28 24" width="112" height="96" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
    <rect x="7" y="5" width="14" height="14" fill="${c}"/>
    <rect x="9" y="3" width="10" height="3" fill="${hi}"/>
    <rect x="9" y="10" width="10" height="3" fill="rgba(0,0,0,0.25)"/>
    <rect x="7" y="18" width="14" height="2" fill="rgba(0,0,0,0.35)"/>
    <rect x="8" y="6" width="2" height="10" fill="${hi}"/>
  </svg>`;
}
