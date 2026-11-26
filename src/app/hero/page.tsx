/* eslint-disable @next/next/no-img-element -- 시안 단계: 교체될 사진이라 일반 img 사용 */
import type { Metadata } from "next";
import "../fl.css";
import SiteHeader from "@/components/fl/SiteHeader";
import { ArrowIcon, BLOG, PHONE, PhoneIcon, TEL } from "@/components/fl/brand";
import { withBase } from "@/lib/withBase";
import styles from "./hero.module.css";

export const metadata: Metadata = {
  title: "히어로 시안 | 패밀리누수",
  robots: { index: false },
};

/* 첫 화면 하단 서비스 띠: 대표 서비스(누수, 하수구 막힘) 2칸은 크게, 나머지는 작게 */
const SERVICE_BAR = [
  { no: "01", ko: "누수 탐지 · 누수 공사", desc: "수도요금 급증 · 천장 물자국 · 배관 파손", featured: true },
  { no: "02", ko: "하수구 · 싱크대 막힘", desc: "변기 · 욕실 · 정화조 배관 · 기름때 역류", featured: true },
  { no: "03", ko: "방수 공사", desc: "욕실 · 베란다", featured: false },
  { no: "04", ko: "배관 · 수전 · 변기", desc: "교체 · 설비 공사", featured: false },
];

/* 대표 서비스 2개를 맨 앞에 */
const SCOPE = [
  { name: "누수 탐지 및 공사", main: true },
  { name: "하수구 · 싱크대 막힘", main: true },
  { name: "방수 공사", main: false },
  { name: "배관 및 설비", main: false },
  { name: "수전 교체", main: false },
  { name: "변기 교체", main: false },
];

export default function HeroDraft() {
  return (
    <div className={`fl ${styles.page}`}>
      <SiteHeader />

      <main>
        {/* SECTION 02 — HERO (레퍼런스 01 중심) */}
        <section className={styles.hero} id="top" aria-labelledby="hero-title">
          <div className={styles.photo} aria-hidden="true">
            {/* 패밀리누수 블로그의 실제 현장 사진 (원본 고화질 파일로 교체 예정) */}
            <img
              src={withBase("/real/leak-burst.jpg")}
              alt=""
              width={823}
              height={463}
              fetchPriority="high"
            />
          </div>
          <div className={styles.overlay} aria-hidden="true" />

          {/* 사진 위에 겹치는 기하학 그래픽: 꺾이는 배관(엘보)의 단면을 단순화 */}
          <svg className={styles.geo} viewBox="0 0 600 720" aria-hidden="true" focusable="false">
            <path className={styles.geoFill} d="M180 0h170v390h250v170H180z" />
            <path className={styles.geoLine} d="M80 120h170v390h250v170H80z" />
            <line className={styles.geoTick} x1="0" y1="640" x2="80" y2="640" />
          </svg>

          <div className={`fl-container ${styles.heroInner}`}>
            <p className={`fl-label ${styles.eyebrow}`}>
              <span className={styles.rule} aria-hidden="true" />
              누수 탐지 · 하수구 막힘 전문
            </p>
            <h1 id="hero-title" className={styles.title}>
              <span className={styles.line}><span>누수와 하수구 막힘,</span></span>
              <span className={styles.line}><span>원인부터 정확하게.</span></span>
            </h1>
            <p className={styles.sub}>
              새는 곳은 장비로 찾고, 막힌 곳은 끝까지 뚫습니다.{" "}
              <br />
              방수·배관·생활 설비까지, 진주·사천 패밀리누수가 함께합니다.
            </p>
            <div className={styles.actions}>
              <a className="fl-btn fl-btn--bronze" href={TEL}>
                <PhoneIcon /> 전화 상담하기
              </a>
              <a className="fl-btn fl-btn--ghost" href="#projects">
                시공 사례 보기 <ArrowIcon />
              </a>
            </div>
          </div>

          <div className={styles.meta} aria-hidden="true">
            <span className="fl-label">경상남도 진주시 · 사천시</span>
            <span className="fl-label">출동 가능 지역</span>
          </div>

          {/* 화면 하단 주요 서비스 */}
          <nav className={styles.servicebar} aria-label="주요 서비스">
            <ul className="fl-container">
              {SERVICE_BAR.map((s) => (
                <li key={s.no} className={s.featured ? styles.sbFeatured : undefined}>
                  <a href="#services">
                    <span className={`fl-label ${styles.sbNo}`}>{s.no}</span>
                    <span className={styles.sbKo}>{s.ko}</span>
                    <span className={`fl-label ${styles.sbEn}`}>{s.desc}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        {/* SECTION 03 — INTRODUCTION 미리보기 (레퍼런스 03: 밝은 배경 + 비대칭 그리드) */}
        <section className={styles.intro} id="about" aria-labelledby="intro-title">
          <div className={`fl-container ${styles.introGrid}`}>
            <div className={styles.introHead}>
              <p className="fl-label">패밀리누수 소개</p>
              <h2 id="intro-title">
                새는 곳은 찾아내고,
                <br />
                막힌 곳은 끝까지 뚫습니다.
              </h2>
            </div>

            <figure className={styles.introBig} data-slot="intro-main">
              <div className={styles.slot}>
                <span>업체 현장 사진 자리</span>
                <small>세로형 · 작업 중인 현장 · 원본 고화질</small>
              </div>
            </figure>

            <div className={styles.introText}>
              <p>
                누수는 계량기 점검, 청음 검사, 압력 테스트로 새는 지점을 먼저 좁혀 필요한
                곳만 엽니다. 하수구와 싱크대 막힘은 배관 내시경으로 원인을 보고 스프링,
                플렉스샤프트, 고압세척으로 배관 안쪽까지 뚫습니다. 마지막에는 물을 다시
                흘려 확인합니다.
              </p>
              <ul className={styles.scope}>
                {SCOPE.map((s, i) => (
                  <li key={s.name} className={s.main ? styles.scopeMain : undefined}>
                    <span className="fl-label">{String(i + 1).padStart(2, "0")}</span>
                    {s.name}
                    {s.main ? <em className={styles.scopeTag}>대표 서비스</em> : null}
                  </li>
                ))}
              </ul>
            </div>

            <figure className={styles.introSmall} data-slot="intro-sub">
              <div className={styles.slot}>
                <span>업체 장비 사진 자리</span>
                <small>가로형 · 청음기 · 내시경 등 실제 장비</small>
              </div>
            </figure>
          </div>
        </section>

        <div className={styles.draftNote} role="note">
          <p>
            시안 안내: 히어로 배경은{" "}
            <a href={BLOG} target="_blank" rel="noopener">패밀리누수 블로그</a>의 현장 사진입니다(가로 823px이라 원본 고화질 파일로 교체가 필요합니다). 점선 칸은 업체 사진이 들어갈 자리이며, 로고는 시안용입니다.
          </p>
        </div>
      </main>

      {/* 모바일 하단 고정 전화 상담 */}
      <a className={styles.mobileCall} href={TEL}>
        <PhoneIcon />
        <span>전화 상담 {PHONE}</span>
      </a>
    </div>
  );
}
