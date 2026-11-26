/* eslint-disable @next/next/no-img-element -- 정적 배포(GitHub Pages)라 일반 img 사용 */
import { ArrowIcon, PhoneIcon, TEL } from "./brand";
import { SERVICE_BAR } from "./data";
import { withBase } from "@/lib/withBase";
import styles from "./hero.module.css";

/** 첫 화면: 블로그 현장 사진 + 네이버 오버레이 + 브론즈 엘보 도형 + 하단 서비스 띠 */
export default function HeroSection() {
  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      <div className={styles.photo} aria-hidden="true">
        {/* 패밀리누수 블로그의 실제 누수 현장 사진 (원본 고화질 파일로 교체 예정) */}
        <img src={withBase("/real/leak-burst.jpg")} alt="" width={823} height={463} fetchPriority="high" />
      </div>
      <div className={styles.overlay} aria-hidden="true" />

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
  );
}
