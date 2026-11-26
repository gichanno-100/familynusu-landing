/* eslint-disable @next/next/no-img-element -- 제안서: 레퍼런스와 시안 이미지를 그대로 보여줍니다 */
import type { Metadata } from "next";
import "../fl.css";
import { LogoMark } from "@/components/fl/brand";
import { withBase } from "@/lib/withBase";
import s from "./proposal.module.css";

export const metadata: Metadata = {
  title: "디자인 제안서 | 패밀리누수",
  robots: { index: false },
};

/* ---------------- 01. 레퍼런스 분석 ---------------- */
const REFERENCES = [
  {
    no: "01",
    name: "산업 엔지니어링형",
    img: "/refs/ref01.jpg",
    role: "첫 화면(히어로)의 기준",
    seen: [
      "사진 전체를 덮는 딥 네이비 오버레이, 글자는 왼쪽 40% 안에 모음",
      "브랜드 심벌(N)을 키워 사진 위에 반투명으로 겹침: 사진과 그래픽이 한 장면이 됨",
      "메뉴 3개 + 오른쪽 끝 단일 CTA, 하단에 서비스 3개를 가로 띠로 배치",
      "제목은 굵은 산세리프 3줄, 본문은 짧은 2줄",
    ],
    take: "풀블리드 현장 사진, 네이비 오버레이, 심벌을 키운 기하학 그래픽, 하단 서비스 띠",
    leave: "채도 높은 레드: 브론즈로 바꾸고 면적을 줄입니다. 둥근 알약 버튼은 각진 버튼으로.",
  },
  {
    no: "02",
    name: "모던 배관 서비스형",
    img: "/refs/ref02.jpg",
    role: "서비스 소개와 고객 안내의 정보 구조",
    seen: [
      "흰 배경, 왼쪽 글자 / 오른쪽 사진의 6:6 분할",
      "주 버튼(채움) + 보조 버튼(외곽선)의 명확한 위계",
      "주소·이메일·전화를 아이콘과 함께 한 줄 카드로 정리",
      "작업자 인물 사진으로 친근함을 만듦",
    ],
    take: "읽기 쉬운 분할 구성, 버튼 위계, 연락처 정보 카드의 명료함 (서비스·FAQ·연락처 영역)",
    leave: "웃는 작업자 스톡 사진과 둥근 카드 남발: 템플릿처럼 보이는 가장 큰 원인이라 쓰지 않습니다.",
  },
  {
    no: "03",
    name: "프리미엄 건설형",
    img: "/refs/ref03.jpg",
    role: "전체 완성도와 레이아웃의 중심",
    seen: [
      "블랙 섹션과 화이트 섹션이 번갈아 나오며 리듬을 만듦",
      "대문자 대형 제목 + 노란 포인트는 단어 하나와 작은 블록에만",
      "사진 모서리에 노란 블록을 겹쳐 비대칭을 만듦",
      "프로젝트는 큰 사진 1 + 작은 사진 2의 비대칭 갤러리, 사진 위에 분류와 이름",
      "서비스는 얇은 선으로 나눈 3열 격자, 아이콘은 작게",
    ],
    take: "다크/라이트 교차, 비대칭 그리드, 사진에 겹치는 포인트 블록, 대·소 혼합 포트폴리오, 선으로 나눈 격자",
    leave: "'35+ YEARS', '480+ PROJECTS' 같은 수치 배지: 업체에서 확인된 숫자가 없으므로 만들지 않습니다.",
  },
];

/* ---------------- 02. 디자인 시스템 ---------------- */
const COLORS = [
  { name: "주색 · 딥 네이비", hex: "#101B29", role: "다크 섹션 배경, 제목", ratio: "45%", ink: "light", note: "아이보리 글자 대비 15.9:1" },
  { name: "배경 · 아이보리", hex: "#F5F5F2", role: "라이트 섹션 배경", ratio: "33%", ink: "dark", note: "그래파이트 글자 대비 13.1:1" },
  { name: "보조색 · 그래파이트", hex: "#252B32", role: "본문, 서비스 띠, 보조 면", ratio: "14%", ink: "light", note: "밝은 배경 본문색" },
  { name: "화이트", hex: "#FFFFFF", role: "다크 위 대형 제목, 카드", ratio: "5%", ink: "dark", note: "" },
  { name: "포인트 · 브론즈", hex: "#D99A32", role: "CTA, 선, 기하학 도형", ratio: "3%", ink: "dark", note: "네이비 위 7.1:1 · 아이보리 위 2.2:1(글자 금지)" },
  { name: "진한 브론즈", hex: "#8A5A12", role: "밝은 배경 위 강조 글자", ratio: "보조", ink: "light", note: "아이보리 위 5.4:1 (추가 제안)" },
];

const TYPE_SCALE = [
  { token: "대제목", spec: "Pretendard 800 · 92 / 1.14 · -3.5%", sample: "원인부터 정확하게.", cls: "tDisplay" },
  { token: "섹션 제목", spec: "Pretendard 800 · 60 / 1.2 · -3.5%", sample: "새는 곳은 찾아내고, 막힌 곳은 끝까지 뚫습니다.", cls: "tH2" },
  { token: "항목 제목", spec: "Pretendard 700 · 28 / 1.3 · -2%", sample: "누수 탐지 및 공사", cls: "tH3" },
  { token: "도입 문단", spec: "Pretendard 400 · 21 / 1.7", sample: "계량기 점검, 청음 검사, 압력 테스트로 문제 구간을 먼저 좁힙니다.", cls: "tLead" },
  { token: "본문", spec: "Pretendard 400 · 17 / 1.7", sample: "넓게 뜯기보다 원인이 된 부위만 정확하게 작업합니다.", cls: "tBody" },
  { token: "소제목 라벨", spec: "Pretendard 700 · 13 · +2% · 브론즈", sample: "누수 탐지 · 하수구 막힘 전문", cls: "tLabel" },
];

/* ---------------- 03. 와이어프레임 ---------------- */
type Wire = { no: string; name: string; tone: "dark" | "light" | "mid"; ref: string; layout: string; mobile: string; kind: string };
const WIRES: Wire[] = [
  { no: "01", name: "헤더", tone: "dark", ref: "참고 01", layout: "로고 / 메뉴 4개 / 전화 상담 버튼. 투명에서 스크롤 시 네이비", mobile: "로고 + 햄버거, 전체 화면 메뉴", kind: "header" },
  { no: "02", name: "히어로", tone: "dark", ref: "참고 01", layout: "풀블리드 블로그 현장 사진 + 네이비 오버레이, 제목에 누수·하수구 막힘 직접 표기, 오른쪽 브론즈 엘보 도형, 하단 서비스 띠(대표 2칸 크게 + 2칸 작게)", mobile: "제목 하단 정렬, 서비스 2×2, 하단 고정 전화", kind: "hero" },
  { no: "03", name: "회사 소개", tone: "light", ref: "참고 03", layout: "제목 8칸 / 본문 5칸 + 큰 사진 6칸(세로) / 작은 사진 + 브론즈 블록", mobile: "제목 → 큰 사진 → 본문 → 작은 사진", kind: "intro" },
  { no: "04", name: "서비스", tone: "light", ref: "참고 02+03", layout: "대표 서비스 큰 카드 2(누수 탐지·공사, 하수구·싱크대 막힘: 사진·증상·작업 방식) + 작은 카드 4(방수, 배관, 수전, 변기)", mobile: "큰 카드 1열, 작은 카드 2열", kind: "services" },
  { no: "05", name: "패밀리누수를 선택하는 이유", tone: "dark", ref: "참고 03", layout: "왼쪽 대형 문장 / 오른쪽 확인된 강점 3~4줄(선 구분). 수치 없음", mobile: "1열", kind: "why" },
  { no: "06", name: "시공 사례", tone: "light", ref: "참고 03", layout: "필터(누수 / 하수구 막힘을 앞에) + 큰 사진 1 / 작은 사진 2 / 가로 사진 1 비대칭, 클릭 시 확대", mobile: "가로 스크롤 필터, 1열 갤러리", kind: "portfolio" },
  { no: "07", name: "작업 과정", tone: "mid", ref: "참고 03", layout: "01 상담 → 02 현장 확인 → 03 작업 및 시공 → 04 마무리, 가로 타임라인 + 진행 선", mobile: "세로 타임라인", kind: "process" },
  { no: "08", name: "서비스 지역", tone: "light", ref: "참고 02", layout: "진주시·사천시 두 칸 대형 표기 + 단순화한 지역 도형(선), 출동 안내", mobile: "두 칸 세로", kind: "area" },
  { no: "09", name: "자주 묻는 질문", tone: "light", ref: "참고 02", layout: "왼쪽 제목 4칸 / 오른쪽 아코디언 8칸, 선 구분", mobile: "1열 아코디언", kind: "faq" },
  { no: "10", name: "문의하기", tone: "dark", ref: "참고 01+03", layout: "'설비 문제가 생기셨나요?' 초대형 + 전화번호 대형 + 전화 버튼", mobile: "전화 버튼 전체 폭", kind: "contact" },
  { no: "11", name: "푸터", tone: "dark", ref: "참고 03", layout: "로고 / 서비스 / 영업 지역 / 연락처 / 블로그, 4열 + 하단 사업자 정보", mobile: "2열 → 1열", kind: "footer" },
];

/* ---------------- 04. 콘셉트 비교 ---------------- */
const CONCEPTS = [
  {
    id: "A",
    name: "야간 산업 현장",
    ko: "어둡고 강한 첫인상",
    base: "참고 01 중심",
    mood: "네이비 풀블리드 사진 · 브론즈 기하학 · 강한 첫인상",
    pros: ["첫 화면 임팩트가 가장 큼", "실제 사진 화질이 낮아도 오버레이로 톤을 통일"],
    cons: ["전 페이지를 어둡게 하면 정보 영역이 무거워짐"],
  },
  {
    id: "B",
    name: "대비형 에디토리얼",
    ko: "건축 기업 브랜드 사이트",
    base: "참고 03 중심",
    mood: "네이비/아이보리 교차 · 초대형 타이포 · 비대칭 사진",
    pros: ["해외 건축·엔지니어링 기업 느낌이 가장 강함", "포트폴리오와 서비스에 최적"],
    cons: ["첫 화면만으로는 설비업이라는 정보가 늦게 전달됨"],
  },
  {
    id: "C",
    name: "밝은 안내형",
    ko: "친근하고 명료한 정보",
    base: "참고 02 중심",
    mood: "아이보리 배경 · 좌우 분할 · 명료한 안내",
    pros: ["정보 전달이 가장 빠르고 친근함", "제작·운영이 쉬움"],
    cons: ["일반 설비업체 템플릿과 차별화가 약함(브리프 목표와 거리)"],
  },
];

/* ---------------- 06. 전체 방향 ---------------- */
const MOTION = [
  { what: "히어로 제목", how: "줄 단위 마스크에서 아래 → 위 등장, 900ms, 두 번째 줄 90ms 지연", why: "첫 진입 1회. 읽는 순서를 안내" },
  { what: "브론즈 도형", how: "아래에서 위로 닦아내듯(clip-path) 1.1s", why: "사진과 그래픽의 관계를 보여줌" },
  { what: "헤더", how: "스크롤 24px 이후 배경 투명도만 240ms 전환", why: "높이 변화 없이 레이아웃 흔들림 방지" },
  { what: "메뉴·서비스 띠 호버", how: "브론즈 선이 왼쪽에서 그려짐(scaleX), 240ms", why: "마우스 기기에서만 동작" },
  { what: "사진 호버", how: "프레임 안에서 3% 확대, 700ms", why: "포트폴리오 탐색 신호" },
  { what: "버튼", how: "누를 때 scale(0.97), 160ms", why: "눌렸다는 즉각 피드백" },
  { what: "움직임 줄이기 설정", how: "이동 제거, 투명도 전환만 유지", why: "접근성(prefers-reduced-motion)" },
];

const CHECKLIST = [
  "로고 원본(AI/SVG): 현재 심벌은 시안용입니다.",
  "현장 사진 원본: 히어로에 쓴 블로그 사진은 가로 823px에 워터마크가 있습니다. 같은 사진의 원본 파일이나 새 촬영본이 필요합니다.",
  "방수·수전 교체·변기 교체 실제 시공 사진: 블로그 카테고리에 해당 글이 없어 포트폴리오를 채울 사진이 없습니다.",
  "WHY 섹션에 쓸 확인된 강점: 블로그 소개의 'A/S 책임시공'을 써도 되는지, 보유 장비 목록(청음기·내시경·플렉스샤프트 등).",
  "영업시간, 야간·주말 출동 여부, 사업자 정보.",
  "FAQ에 넣을 실제 자주 받는 질문(출장비, 견적 방식 등).",
];

function MiniHero({ id }: { id: string }) {
  if (id === "A")
    return (
      <div className={`${s.mini} ${s.miniA}`} aria-hidden="true">
        <div className={s.miniAPhoto} />
        <div className={s.miniAGeo} />
        <div className={s.miniText}>
          <i className={s.miniEyebrow} />
          <b>누수와 하수구 막힘,<br />원인부터 정확하게.</b>
          <span className={s.miniBtns}><em /><em /></span>
        </div>
        <div className={s.miniBar}><i /><i /><i /><i /></div>
      </div>
    );
  if (id === "B")
    return (
      <div className={`${s.mini} ${s.miniB}`} aria-hidden="true">
        <div className={s.miniBText}>
          <i className={s.miniEyebrow} />
          <b>누수와<br />하수구 막힘,<br />원인부터 정확하게.</b>
        </div>
        <div className={s.miniBPhotos}>
          <div className={s.miniBPhotoBig} />
          <div className={s.miniBPhotoSmall} />
          <div className={s.miniBBlock} />
        </div>
      </div>
    );
  return (
    <div className={`${s.mini} ${s.miniC}`} aria-hidden="true">
      <div className={s.miniCText}>
        <i className={s.miniEyebrow} />
        <b>누수와 하수구 막힘,<br />원인부터 정확하게.</b>
        <span className={s.miniBtns}><em /><em /></span>
      </div>
      <div className={s.miniCPhoto} />
      <div className={s.miniCCards}><i /><i /><i /></div>
    </div>
  );
}

/** 와이어프레임 도식의 블록 한 칸 */
function B({ c = "" }: { c?: string }) {
  return <i className={`${s.wb} ${c}`} />;
}

function WireBody({ kind }: { kind: string }) {
  /* 각 섹션의 배치를 회색 블록으로 단순화한 도식 */
  switch (kind) {
    case "header":
      return <div className={s.wHeader}><B c={s.wbLogo} /><span className={s.wNav}><B /><B /><B /><B /></span><B c={s.wbCta} /></div>;
    case "hero":
      return <div className={s.wHero}><div className={s.wHeroText}><B c={s.wbLine} /><B c={s.wbTitle} /><B c={s.wbTitle} /><B c={s.wbLine} /><span className={s.wRow}><B c={s.wbCta} /><B c={s.wbBtn} /></span></div><B c={s.wbGeo} /><div className={s.wHeroBar}><B /><B /><B /><B /></div></div>;
    case "intro":
      return <div className={s.wIntro}><B c={s.wbTitleWide} /><div className={s.wIntroText}><B c={s.wbLine} /><B c={s.wbLine} /><B c={s.wbLine} /></div><B c={s.wbPhotoTall} /><B c={s.wbPhotoSmall} /></div>;
    case "services":
      return <div className={s.wServices}><B c={s.wbPhotoCard} /><B c={s.wbPhotoCard} /><B /><B /><B /><B /></div>;
    case "why":
      return <div className={s.wWhy}><B c={s.wbTitleBlock} /><div className={s.wList}><B c={s.wbLine} /><B c={s.wbLine} /><B c={s.wbLine} /><B c={s.wbLine} /></div></div>;
    case "portfolio":
      return <div className={s.wPortfolio}><span className={s.wChips}><B /><B /><B /><B /><B /><B /></span><div className={s.wGallery}><B c={s.wgBig} /><B /><B /><B c={s.wgWide} /></div></div>;
    case "process":
      return <div className={s.wProcess}><B /><B /><B /><B /></div>;
    case "area":
      return <div className={s.wArea}><B c={s.wbAreaCell} /><B c={s.wbAreaCell} /></div>;
    case "faq":
      return <div className={s.wFaq}><B c={s.wbTitleBlock} /><div className={s.wList}><B c={s.wbLine} /><B c={s.wbLine} /><B c={s.wbLine} /><B c={s.wbLine} /></div></div>;
    case "contact":
      return <div className={s.wContact}><B c={s.wbTitleWide} /><span className={s.wRow}><B c={s.wbPhone} /><B c={s.wbCta} /></span></div>;
    default:
      return <div className={s.wFooter}><B /><B /><B /><B /></div>;
  }
}

export default function Proposal() {
  return (
    <div className={`fl ${s.doc}`}>
      {/* 표지 */}
      <header className={s.cover}>
        <div className="fl-container">
          <div className={s.coverTop}>
            <span className={s.brand}>
              <LogoMark className={s.mark} />
              <span>패밀리누수</span>
            </span>
            <span className="fl-label">디자인 제안서 · 1차 · 2026년 11월</span>
          </div>
          <h1 className={s.coverTitle}>
            프리미엄 엔지니어링
            <br />
            웹사이트 디자인 제안
          </h1>
          <p className={s.coverLead}>
            레퍼런스 3종 분석부터 디자인 시스템, 와이어프레임, 콘셉트 비교, 히어로 실제 시안까지.
            승인 후 전체 개발을 시작합니다.
          </p>
          <div className={s.coverActions}>
            <a className="fl-btn fl-btn--bronze" href={withBase("/hero/")}>히어로 실제 시안 열기</a>
            <a className="fl-btn fl-btn--ghost" href="#concepts">콘셉트 비교로 이동</a>
          </div>
          <ol className={s.toc}>
            <li><a href="#refs"><span className="fl-label">01</span>레퍼런스 분석</a></li>
            <li><a href="#system"><span className="fl-label">02</span>디자인 시스템</a></li>
            <li><a href="#wire"><span className="fl-label">03</span>와이어프레임</a></li>
            <li><a href="#concepts"><span className="fl-label">04</span>콘셉트 비교</a></li>
            <li><a href="#hero"><span className="fl-label">05</span>히어로 시안</a></li>
            <li><a href="#direction"><span className="fl-label">06</span>전체 방향</a></li>
          </ol>
        </div>
      </header>

      {/* 01 레퍼런스 분석 */}
      <section className={s.section} id="refs" aria-labelledby="refs-t">
        <div className="fl-container">
          <div className={s.secHead}>
            <span className="fl-label">01 · 레퍼런스 분석</span>
            <h2 id="refs-t">세 레퍼런스에서 가져올 것과 버릴 것</h2>
          </div>
          <div className={s.refs}>
            {REFERENCES.map((r) => (
              <article key={r.no} className={s.ref}>
                <figure className={s.refImg}>
                  <img src={withBase(r.img)} alt={`레퍼런스 ${r.no} ${r.name} 화면`} loading="lazy" />
                </figure>
                <div className={s.refBody}>
                  <p className="fl-label">레퍼런스 {r.no}</p>
                  <h3>{r.name}</h3>
                  <p className={s.refRole}>{r.role}</p>
                  <ul className={s.refSeen}>
                    {r.seen.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                  <dl className={s.refTake}>
                    <div><dt>가져올 것</dt><dd>{r.take}</dd></div>
                    <div><dt>버릴 것</dt><dd>{r.leave}</dd></div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 02 디자인 시스템 */}
      <section className={`${s.section} ${s.dark}`} id="system" aria-labelledby="system-t">
        <div className="fl-container">
          <div className={s.secHead}>
            <span className="fl-label">02 · 디자인 시스템</span>
            <h2 id="system-t">패밀리누수 전용 디자인 시스템</h2>
          </div>

          <h3 className={s.subHead}>색상과 사용 비율</h3>
          <div className={s.ratio} aria-label="색상 사용 비율">
            <span style={{ flexBasis: "45%" }} className={s.rNavy}>네이비 45%</span>
            <span style={{ flexBasis: "33%" }} className={s.rIvory}>아이보리 33%</span>
            <span style={{ flexBasis: "14%" }} className={s.rGraphite}>그래파이트 14%</span>
            <span style={{ flexBasis: "5%" }} className={s.rWhite} />
            <span style={{ flexBasis: "3%" }} className={s.rBronze} />
          </div>
          <ul className={s.swatches}>
            {COLORS.map((c) => (
              <li key={c.hex}>
                <span className={s.chip} style={{ background: c.hex }} data-ink={c.ink}>{c.ratio}</span>
                <b>{c.name}</b>
                <code>{c.hex}</code>
                <span>{c.role}</span>
                {c.note ? <small>{c.note}</small> : null}
              </li>
            ))}
          </ul>

          <h3 className={s.subHead}>서체 · 한글 Pretendard, 숫자 Inter</h3>
          <ul className={s.types}>
            {TYPE_SCALE.map((t) => (
              <li key={t.token}>
                <div className={s.typeMeta}><b>{t.token}</b><span>{t.spec}</span></div>
                <p className={`${s[t.cls]} ${t.cls === "tLabel" ? "fl-label" : ""}`}>{t.sample}</p>
              </li>
            ))}
          </ul>

          <div className={s.sysGrid}>
            <div>
              <h3 className={s.subHead}>격자</h3>
              <div className={s.cols} aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div>
              <p className={s.sysNote}>최대 폭 1440px · 12열 · 열 간격 32px · 바깥 여백 80px(모바일 20px). 섹션 간격 176px, 다크·라이트 섹션 교차.</p>
            </div>
            <div>
              <h3 className={s.subHead}>버튼</h3>
              <div className={s.btnRow}>
                <span className="fl-btn fl-btn--bronze">전화 상담하기</span>
                <span className="fl-btn fl-btn--ghost">시공 사례 보기</span>
              </div>
              <p className={s.sysNote}>모서리 2px의 각진 버튼. 주 버튼은 브론즈 한 종류만, 화면당 1개. 높이 56px(모바일 하단 고정 64px).</p>
            </div>
            <div>
              <h3 className={s.subHead}>사진 원칙</h3>
              <div className={s.badges}>
                <span className={s.badgeReal}>실제 시공</span>
                <span className={s.badgeRef}>업체 사진 자리</span>
              </div>
              <p className={s.sysNote}>업체 블로그와 업체가 준 원본 사진만 씁니다. 출처가 확인되지 않은 사진은 넣지 않고, 점선 칸으로 자리만 표시합니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 03 와이어프레임 */}
      <section className={s.section} id="wire" aria-labelledby="wire-t">
        <div className="fl-container">
          <div className={s.secHead}>
            <span className="fl-label">03 · 와이어프레임</span>
            <h2 id="wire-t">전체 홈페이지 와이어프레임 (11개 섹션)</h2>
            <p className={s.secLead}>배경색은 실제 섹션 톤을 따릅니다. 어두운 섹션과 밝은 섹션이 번갈아 나오도록 배치했습니다.</p>
          </div>
          <ol className={s.wires}>
            {WIRES.map((w) => (
              <li key={w.no} className={s.wire}>
                <div className={s.wireMeta}>
                  <span className="fl-label">{w.no} · {w.ref}</span>
                  <h3>{w.name}</h3>
                </div>
                <div className={s.wireBox} data-tone={w.tone}>
                  <WireBody kind={w.kind} />
                </div>
                <div className={s.wireNote}>
                  <p>{w.layout}</p>
                  <p className={s.wireMobile}><span>모바일</span>{w.mobile}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 04 콘셉트 비교 */}
      <section className={`${s.section} ${s.mid}`} id="concepts" aria-labelledby="concepts-t">
        <div className="fl-container">
          <div className={s.secHead}>
            <span className="fl-label">04 · 콘셉트 비교</span>
            <h2 id="concepts-t">세 가지 디자인 콘셉트</h2>
          </div>
          <div className={s.concepts}>
            {CONCEPTS.map((c) => (
              <article key={c.id} className={s.concept} data-pick={c.id === "A" || c.id === "B"}>
                <MiniHero id={c.id} />
                <div className={s.conceptBody}>
                  <p className="fl-label">콘셉트 {c.id} · {c.base}</p>
                  <h3>{c.name}</h3>
                  <p className={s.conceptKo}>{c.ko} · {c.mood}</p>
                  <ul className={s.pros}>{c.pros.map((p) => <li key={p}>{p}</li>)}</ul>
                  <ul className={s.cons}>{c.cons.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
          <div className={s.recommend}>
            <span className="fl-label">추천안</span>
            <p>
              <b>A × B 하이브리드를 추천합니다.</b> 첫 화면과 연락처는 A(네이비 풀블리드, 브론즈 도형)로 강하게 열고,
              소개·서비스·포트폴리오는 B(아이보리/네이비 교차, 비대칭 에디토리얼)로 전개합니다. 브리프의
              &ldquo;히어로는 참고 01, 전체 완성도는 참고 03&rdquo; 기준과 일치하고, C의 명료한 정보 구조는 FAQ·서비스 지역에 부분 적용합니다.
            </p>
          </div>
        </div>
      </section>

      {/* 05 히어로 시안 */}
      <section className={`${s.section} ${s.dark}`} id="hero" aria-labelledby="hero-t">
        <div className="fl-container">
          <div className={s.secHead}>
            <span className="fl-label">05 · 히어로 시안</span>
            <h2 id="hero-t">메인 히어로 실제 시안</h2>
            <p className={s.secLead}>실제 브라우저에서 동작하는 시안입니다. 스크롤, 메뉴 호버, 등장 모션, 모바일 화면을 직접 확인하실 수 있습니다.</p>
          </div>
          <div className={s.frameWrap}>
            <iframe className={s.frame} src={withBase("/hero/")} title="히어로 시안 미리보기" loading="lazy" />
          </div>
          <div className={s.coverActions}>
            <a className="fl-btn fl-btn--bronze" href={withBase("/hero/")}>새 화면에서 크게 보기</a>
          </div>
        </div>
      </section>

      {/* 06 전체 방향 */}
      <section className={s.section} id="direction" aria-labelledby="dir-t">
        <div className="fl-container">
          <div className={s.secHead}>
            <span className="fl-label">06 · 전체 방향</span>
            <h2 id="dir-t">전체 페이지 디자인 방향</h2>
          </div>
          <div className={s.dirGrid}>
            <div>
              <h3 className={s.subHead}>원칙</h3>
              <ol className={s.principles}>
                <li><b>사진은 업체 것만.</b> 블로그·원본 사진만 쓰고, 없으면 자리만 비워 둡니다. 아이콘·일러스트로 채우지 않습니다.</li>
                <li><b>브론즈는 3%.</b> CTA, 선, 도형에만. 글자색으로는 다크 배경에서만 씁니다.</li>
                <li><b>지어내지 않기.</b> 경력, 시공 건수, 자격증, 보증 기간은 업체 확인 전까지 넣지 않습니다.</li>
                <li><b>대표 서비스는 누수와 하수구 막힘.</b> 히어로 제목, 서비스 띠, 서비스 카드, 사례 필터에서 항상 이 둘을 먼저, 크게 보여 줍니다.</li>
                <li><b>모든 문구는 한국어.</b> 메뉴와 소제목까지 한국어로 씁니다.</li>
                <li><b>전화가 끝점.</b> 헤더·히어로·연락처·모바일 하단 고정, 네 곳에서 같은 전화 버튼.</li>
                <li><b>같은 카드 반복 금지.</b> 서비스와 포트폴리오는 크기가 다른 비대칭 격자.</li>
              </ol>
            </div>
            <div>
              <h3 className={s.subHead}>모션 원칙</h3>
              <table className={s.motion}>
                <thead><tr><th scope="col">대상</th><th scope="col">방식</th><th scope="col">이유</th></tr></thead>
                <tbody>
                  {MOTION.map((m) => (
                    <tr key={m.what}><th scope="row">{m.what}</th><td>{m.how}</td><td>{m.why}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className={s.check}>
            <h3 className={s.subHead}>승인 전 업체 확인이 필요한 항목</h3>
            <ul>
              {CHECKLIST.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <footer className={s.foot}>
        <div className="fl-container">
          <p>사진 출처: 패밀리누수 네이버 블로그(히어로 배경). 레퍼런스 3종은 분석용 자료입니다.</p>
        </div>
      </footer>
    </div>
  );
}
