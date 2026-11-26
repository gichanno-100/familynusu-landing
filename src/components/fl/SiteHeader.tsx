"use client";

import { useEffect, useState } from "react";
import { LogoMark, PHONE, PhoneIcon, TEL } from "./brand";
import styles from "./SiteHeader.module.css";

const MENU = [
  { no: "01", ko: "서비스", href: "#services" },
  { no: "02", ko: "시공 사례", href: "#projects" },
  { no: "03", ko: "회사 소개", href: "#about" },
  { no: "04", ko: "문의하기", href: "#contact" },
];

/**
 * 헤더
 * - 첫 화면 위에서는 투명, 24px 이상 스크롤하면 딥 네이비 배경이 서서히 깔립니다.
 * - 모바일에서는 햄버거 버튼으로 전체 화면 메뉴를 엽니다(Esc로 닫기).
 */
export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={styles.header} data-scrolled={scrolled} data-open={open}>
      <div className={styles.bar}>
        <a className={styles.brand} href="#top" aria-label="패밀리누수 홈">
          <LogoMark className={styles.mark} />
          <span className={styles.wordmark}>
            <span className={styles.ko}>패밀리누수</span>
            <span className={styles.en}>누수 · 설비 전문</span>
          </span>
        </a>

        <nav className={styles.nav} aria-label="주 메뉴">
          <ul>
            {MENU.map((m) => (
              <li key={m.no}>
                <a href={m.href}>{m.ko}</a>
              </li>
            ))}
          </ul>
        </nav>

        <a className={`fl-btn fl-btn--bronze ${styles.call}`} href={TEL}>
          <PhoneIcon />
          <span>
            <span className={styles.callLabel}>전화 상담 </span>
            {PHONE}
          </span>
        </a>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="fl-mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={styles.srOnly}>{open ? "메뉴 닫기" : "메뉴 열기"}</span>
          <span className={styles.burger} aria-hidden="true" />
        </button>
      </div>

      <div id="fl-mobile-menu" className={styles.sheet} hidden={!open}>
        <ul>
          {MENU.map((m) => (
            <li key={m.no}>
              <a href={m.href} onClick={() => setOpen(false)}>
                <span className="fl-label">{m.no}</span>
                <span className={styles.sheetKo}>{m.ko}</span>
              </a>
            </li>
          ))}
        </ul>
        <a className="fl-btn fl-btn--bronze" href={TEL}>
          <PhoneIcon /> 전화 상담 {PHONE}
        </a>
      </div>
    </header>
  );
}
