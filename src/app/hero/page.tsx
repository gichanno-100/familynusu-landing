import type { Metadata } from "next";
import "../fl.css";
import SiteHeader from "@/components/fl/SiteHeader";
import HeroSection from "@/components/fl/HeroSection";
import IntroSection from "@/components/fl/IntroSection";
import { PHONE, PhoneIcon, TEL } from "@/components/fl/brand";
import styles from "@/components/fl/hero.module.css";

export const metadata: Metadata = {
  title: "히어로 시안 | 패밀리누수",
  robots: { index: false },
};

/** 제안서 미리보기용 히어로 시안 (홈페이지와 같은 컴포넌트 사용) */
export default function HeroDraft() {
  return (
    <div className={`fl ${styles.page}`}>
      <SiteHeader />
      <main>
        <HeroSection />
        <IntroSection />
      </main>
      <a className={styles.mobileCall} href={TEL}>
        <PhoneIcon />
        <span>전화 상담 {PHONE}</span>
      </a>
    </div>
  );
}
