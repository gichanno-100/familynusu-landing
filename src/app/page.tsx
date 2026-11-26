import type { Metadata } from "next";
import "./fl.css";
import SiteHeader from "@/components/fl/SiteHeader";
import HeroSection from "@/components/fl/HeroSection";
import IntroSection from "@/components/fl/IntroSection";
import Portfolio from "@/components/fl/Portfolio";
import RevealRoot from "@/components/fl/RevealRoot";
import { ArrowIcon, BLOG, LogoMark, PHONE, PhoneIcon, TEL } from "@/components/fl/brand";
import { AREAS, BUILDINGS, FAQ, FEATURED_SERVICES, OTHER_SERVICES, PROCESS, STRENGTHS } from "@/components/fl/data";
import hero from "@/components/fl/hero.module.css";
import s from "@/components/fl/home.module.css";

const ADDRESS = "경상남도 진주시 모덕로 140-1 202동 에이04호";

export const metadata: Metadata = {
  title: "패밀리누수 | 진주·사천 누수 탐지, 하수구 막힘 전문",
  description:
    "진주시·사천시 누수 탐지와 누수 공사, 하수구·싱크대 막힘, 방수, 배관 설비, 수전·변기 교체. 청음 검사와 압력 테스트, 배관 내시경으로 원인부터 정확하게. 전화 010-2854-1313",
  robots: { index: false },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  name: "패밀리누수",
  telephone: "+82-10-2854-1313",
  sameAs: [BLOG],
  address: {
    "@type": "PostalAddress",
    streetAddress: "모덕로 140-1 202동 에이04호",
    addressLocality: "진주시",
    addressRegion: "경상남도",
    addressCountry: "KR",
  },
  areaServed: ["진주시", "사천시"],
};

export default function Home() {
  return (
    <div className={`fl ${hero.page}`}>
      <SiteHeader />
      <RevealRoot />

      <main>
        <HeroSection />
        <IntroSection />

        {/* SECTION 04 — 서비스 */}
        <section className={s.services} id="services" aria-labelledby="services-title">
          <div className="fl-container">
            <div className={s.head} data-reveal>
              <div>
                <p className="fl-label">서비스</p>
                <h2 id="services-title">누수와 막힘, 두 가지를 깊게 다룹니다.</h2>
              </div>
              <p className={s.headLead}>방수, 배관, 수전과 변기 교체까지 생활 설비 전반을 함께 맡습니다.</p>
            </div>

            <div className={s.featured}>
              {FEATURED_SERVICES.map((f) => (
                <article key={f.no} className={s.feature} data-reveal>
                  <span className={s.featureNo} aria-hidden="true">{f.no}</span>
                  <p className="fl-label">대표 서비스</p>
                  <h3>{f.title}</h3>
                  <p className={s.featureLead}>{f.lead}</p>
                  <p className={s.featureSub}>이럴 때 연락 주세요</p>
                  <ul className={s.signs}>
                    {f.signs.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                  <p className={s.how}>{f.how}</p>
                  <a className="fl-btn fl-btn--bronze" href={TEL}>
                    <PhoneIcon /> 전화로 증상 말하기
                  </a>
                </article>
              ))}
            </div>

            <ul className={s.others}>
              {OTHER_SERVICES.map((o) => (
                <li key={o.no} data-reveal>
                  <span className="fl-label">{o.no}</span>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SECTION 05 — 선택하는 이유 */}
        <section className={s.why} aria-labelledby="why-title">
          <div className={`fl-container ${s.whyGrid}`}>
            <div className={s.whyHead} data-reveal>
              <p className="fl-label">패밀리누수를 선택하는 이유</p>
              <h2 id="why-title">
                한 업체가 찾고,
                <br />
                뚫고, 확인까지.
              </h2>
              <p className={s.whyQuote}>
                한 번에 원인이 잡히지 않은 현장은 다시 찾아가 끝까지 확인했습니다. 블로그에 그 과정을 그대로 기록하고 있습니다.
              </p>
            </div>
            <ol className={s.strengths}>
              {STRENGTHS.map((x, i) => (
                <li key={x.title} data-reveal>
                  <span className={s.strengthNo}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{x.title}</h3>
                    <p>{x.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* SECTION 06 — 시공 사례 */}
        <section className={s.projects} id="projects" aria-labelledby="projects-title">
          <div className="fl-container">
            <div className={s.head} data-reveal>
              <div>
                <p className="fl-label">시공 사례</p>
                <h2 id="projects-title">진주와 사천, 실제 현장 기록</h2>
              </div>
              <p className={s.headLead}>
                네이버 블로그에 남긴 작업 기록입니다. 각 사례를 누르면 현장 사진과 작업 과정을 보실 수 있습니다.
              </p>
            </div>
            <Portfolio />
            <p className={s.more}>
              <a href={BLOG} target="_blank" rel="noopener">
                블로그에서 사례 더 보기 <ArrowIcon />
              </a>
            </p>
          </div>
        </section>

        {/* SECTION 07 — 작업 과정 */}
        <section className={s.process} aria-labelledby="process-title">
          <div className="fl-container">
            <div className={s.head} data-reveal>
              <div>
                <p className="fl-label">작업 과정</p>
                <h2 id="process-title">뜯는 건 마지막입니다.</h2>
              </div>
              <p className={s.headLead}>물자국이 보이는 곳과 실제로 새는 곳은 다를 때가 많습니다.</p>
            </div>
            <ol className={s.steps}>
              {PROCESS.map((p) => (
                <li key={p.no} data-reveal>
                  <span className={s.stepNo}>{p.no}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* SECTION 08 — 서비스 지역 */}
        <section className={s.area} aria-labelledby="area-title">
          <div className="fl-container">
            <div className={s.head} data-reveal>
              <div>
                <p className="fl-label">서비스 지역</p>
                <h2 id="area-title">경상남도 진주시 · 사천시</h2>
              </div>
              <p className={s.headLead}>그 외 인근 지역은 전화로 출동 가능 여부를 확인해 주세요.</p>
            </div>
            <div className={s.areaGrid}>
              {AREAS.map((a) => (
                <div key={a.city} className={s.areaCell} data-reveal>
                  <p className={s.areaCity}>{a.city}</p>
                  <p className={s.areaNote}>{a.note}</p>
                </div>
              ))}
              <div className={s.areaBuildings} data-reveal>
                <p className="fl-label">작업 현장</p>
                <ul>
                  {BUILDINGS.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 09 — 자주 묻는 질문 */}
        <section className={s.faq} aria-labelledby="faq-title">
          <div className={`fl-container ${s.faqGrid}`}>
            <div className={s.faqHead} data-reveal>
              <p className="fl-label">자주 묻는 질문</p>
              <h2 id="faq-title">전화하기 전에 궁금한 점</h2>
            </div>
            <div className={s.faqList}>
              {FAQ.map((f, i) => (
                <details key={f.q} className={s.faqItem} name="faq" open={i === 0}>
                  <summary>
                    <span>{f.q}</span>
                    <span className={s.faqIcon} aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 10 — 문의 */}
        <section className={s.contact} id="contact" aria-labelledby="contact-title">
          <svg className={s.contactGeo} viewBox="0 0 600 720" aria-hidden="true" focusable="false">
            <path d="M180 0h170v390h250v170H180z" />
          </svg>
          <div className={`fl-container ${s.contactInner}`}>
            <p className="fl-label">문의하기</p>
            <h2 id="contact-title">설비 문제가 생기셨나요?</h2>
            <a className={s.contactPhone} href={TEL}>{PHONE}</a>
            <p className={s.contactLead}>증상을 말씀해 주시면 상담 후 방문 일정을 안내드립니다.</p>
            <div className={s.contactActions}>
              <a className="fl-btn fl-btn--bronze" href={TEL}>
                <PhoneIcon /> 지금 전화 상담하기
              </a>
              <a className="fl-btn fl-btn--ghost" href={BLOG} target="_blank" rel="noopener">
                네이버 블로그 보기 <ArrowIcon />
              </a>
            </div>
            <dl className={s.contactFacts}>
              <div><dt>주소</dt><dd>{ADDRESS}</dd></div>
              <div><dt>출동 지역</dt><dd>진주시, 사천시</dd></div>
            </dl>
          </div>
        </section>
      </main>

      {/* SECTION 11 — 푸터 */}
      <footer className={s.footer}>
        <div className={`fl-container ${s.footerGrid}`}>
          <div className={s.footerBrand}>
            <span className={s.footerMark}>
              <LogoMark className={s.footerLogo} />
              패밀리누수
            </span>
            <p>진주·사천 누수 탐지, 하수구 막힘, 방수, 배관 설비</p>
          </div>
          <div>
            <p className={s.footerHead}>서비스</p>
            <ul>
              <li>누수 탐지 · 누수 공사</li>
              <li>하수구 · 싱크대 막힘</li>
              <li>방수 공사</li>
              <li>배관 및 설비</li>
              <li>수전 · 변기 교체</li>
            </ul>
          </div>
          <div>
            <p className={s.footerHead}>영업 지역</p>
            <ul>
              <li>경상남도 진주시</li>
              <li>경상남도 사천시</li>
            </ul>
          </div>
          <div>
            <p className={s.footerHead}>연락처</p>
            <ul>
              <li><a href={TEL}>{PHONE}</a></li>
              <li>{ADDRESS}</li>
              <li><a href={BLOG} target="_blank" rel="noopener">네이버 블로그</a></li>
            </ul>
          </div>
        </div>
        <div className={`fl-container ${s.footerBase}`}>
          <p>© 2026 패밀리누수</p>
          <p>히어로 사진: 패밀리누수 블로그 현장 사진</p>
        </div>
      </footer>

      <a className={hero.mobileCall} href={TEL}>
        <PhoneIcon />
        <span>전화 상담 {PHONE}</span>
      </a>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
