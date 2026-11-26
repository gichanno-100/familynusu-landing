/* eslint-disable @next/next/no-img-element -- 사진 슬롯은 업체 사진으로 교체될 원격 이미지라 일반 img를 씁니다. */
import "../landing.css";

const PHONE = "010-2854-1313";
const TEL = "tel:01028541313";
const BLOG = "https://blog.naver.com/familynusu-";
const ADDRESS = "경상남도 진주시 모덕로 140-1 202동 에이04호";

/* 하는 일: 블로그 카테고리(누수 탐지, 하수구 막힘, 싱크대)와 업소 출동 글에서 정리 */
const services = [
  {
    name: "누수 탐지",
    signs: "수도요금 급증, 천장 물자국, 벽지 곰팡이",
    how: "청음 검사와 압력 테스트로 새는 지점을 좁힌 뒤, 그 배관만 교체합니다.",
  },
  {
    name: "하수구 막힘",
    signs: "화장실 육가, 변기, 베란다 오수관, 정화조 배관",
    how: "스프링과 고압세척 장비로 배관 안쪽 깊은 곳까지 뚫습니다.",
  },
  {
    name: "싱크대 막힘",
    signs: "물 고임, 역류, 배관에서 꿀렁이는 소리",
    how: "내시경으로 확인하고 플렉스샤프트로 굳은 기름때를 긁어냅니다.",
  },
  {
    name: "업소 긴급 출동",
    signs: "식당, 카페, 상가, 미용실",
    how: "영업이 멈추지 않도록 긴급 출동이 가능합니다.",
  },
];

const steps = [
  { title: "증상 듣기", text: "언제부터, 어디서, 아래층 피해는 없는지 먼저 여쭙니다." },
  { title: "위치 좁히기", text: "계량기, 청음, 압력, 내시경으로 의심 구간을 나눕니다." },
  { title: "필요한 곳만 작업", text: "넓게 뜯지 않고 원인이 된 부위만 교체하거나 뚫습니다." },
  { title: "다시 확인", text: "물과 수압을 다시 걸어 재발이 없는지 보고 마칩니다." },
];

/* 시공 사례: 네이버 블로그의 실제 글 */
const cases = [
  {
    date: "2026-05-04",
    label: "2026년 5월",
    place: "사천 빌라",
    title: "두 번째 방문 끝에 찾은 변기 급수 밸브 누수",
    note: "1차 청음 검사로 잡히지 않던 간헐적 누수를, 사용 환경을 재현해 찾아냈습니다.",
    href: `${BLOG}/224274383186`,
  },
  {
    date: "2026-06-29",
    label: "2026년 6월",
    place: "사천 가정집",
    title: "기름때와 화장지 덩어리가 엉킨 싱크대 배관",
    href: `${BLOG}/224330812671`,
  },
  {
    date: "2026-05-11",
    label: "2026년 5월",
    place: "진주 아파트",
    title: "배관 4m 지점에서 막힌 싱크대 하수구",
    href: `${BLOG}/224282046788`,
  },
  {
    date: "2026-03-20",
    label: "2026년 3월",
    place: "진주 아파트",
    title: "욕실 천장 물샘, 부식된 배관 연결부 교체",
    href: `${BLOG}/224223868898`,
  },
  {
    date: "2026-02-16",
    label: "2026년 2월",
    place: "진주 원룸",
    title: "4층 화장실 누수가 3층 복도까지 번진 긴급 현장",
    href: `${BLOG}/224185001046`,
  },
  {
    date: "2025-11-24",
    label: "2025년 11월",
    place: "사천 아파트",
    title: "보일러실 온수 배관 갈라짐 긴급 복구",
    href: `${BLOG}/224086519139`,
  },
  {
    date: "2025-09-15",
    label: "2025년 9월",
    place: "진주 카페",
    title: "변기 세 곳이 동시에 막힌 정화조 배관",
    href: `${BLOG}/224008854535`,
  },
];

const checks = [
  "집 안의 수도를 모두 잠급니다. 세탁기, 정수기, 변기 물탱크도 함께요.",
  "그래도 계량기 별침이 돈다면 어딘가에서 물이 새고 있습니다.",
  "얼룩은 사진으로 남겨 두세요. 번지는지 비교하기 쉽습니다.",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  name: "패밀리누수설비",
  telephone: "+82-10-2854-1313",
  url: BLOG,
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
    <>
      <a className="skip" href="#main">
        본문 바로가기
      </a>

      <header className="nav">
        <nav className="nav__pill" aria-label="주 메뉴">
          <a className="nav__mark" href="#top">
            패밀리누수설비
          </a>
          <ul className="nav__links">
            <li><a href="#services">하는 일</a></li>
            <li><a href="#process">작업 순서</a></li>
            <li><a href="#cases">시공 사례</a></li>
            <li><a href="#contact">오시는 길</a></li>
          </ul>
          <a className="btn btn--primary btn--sm" href={TEL}>
            <span className="nav__call-label">전화</span> {PHONE}
          </a>
        </nav>
      </header>

      <main id="main">
        {/* 1. 첫 화면: 사진 위 높은 여백, 제목은 화면 아래쪽에 */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <figure
            className="hero__photo"
            data-slot="hero"
            data-alt="실제 현장 사진: 누수 탐지 장비로 벽이나 바닥을 점검하는 모습, 가로형 2400px 이상"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Bokeh_raindrops_on_a_window_1.jpg/1920px-Bokeh_raindrops_on_a_window_1.jpg"
              srcSet="https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Bokeh_raindrops_on_a_window_1.jpg/960px-Bokeh_raindrops_on_a_window_1.jpg 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Bokeh_raindrops_on_a_window_1.jpg/1280px-Bokeh_raindrops_on_a_window_1.jpg 1280w, https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Bokeh_raindrops_on_a_window_1.jpg/1920px-Bokeh_raindrops_on_a_window_1.jpg 1920w"
              sizes="100vw"
              width={3283}
              height={4385}
              alt="밤 불빛 앞 유리창에 맺힌 빗방울"
              style={{ objectPosition: "50% 45%" }}
              fetchPriority="high"
            />
          </figure>
          <div className="hero__scrim" aria-hidden="true" />
          <div className="container hero__content">
            <h1 id="hero-title">새는 곳은 뜯기 전에 찾습니다</h1>
            <p className="lead hero__lead">
              진주와 사천에서 누수 탐지부터 하수구 막힘까지 직접 해결합니다.
            </p>
            <div className="actions">
              <a className="btn btn--primary" href={TEL}>
                전화 상담 {PHONE}
              </a>
              <a className="btn btn--secondary" href="#cases">
                시공 사례 보기
              </a>
            </div>
          </div>
        </section>

        {/* 2. 인사 편지: 블로그 첫인사 그대로 */}
        <section className="letter" aria-labelledby="letter-title">
          <div className="container letter__grid">
            <div className="letter__text">
              <h2 id="letter-title" className="letter__hello">
                안녕하세요, 패밀리누수설비입니다.
              </h2>
              <p>
                물이 새거나 막혔을 때 저희가 가장 먼저 하는 일은 원인을 좁히는
                것입니다. 계량기를 보고, 청음과 압력 검사로 위치를 찾은 뒤
                필요한 곳만 엽니다.
              </p>
              <p>
                작업이 끝나면 물을 다시 흘려 보고 수압을 다시 걸어 봅니다. 같은
                일로 다시 전화하실 일이 없어야 하니까요.
              </p>
              <p className="letter__sign">누수일인자 드림</p>
            </div>
            <figure
              className="photo letter__photo"
              data-slot="workbench"
              data-alt="실제 사진: 대표님이 쓰는 장비(청음기, 내시경, 플렉스샤프트)를 정리해 둔 모습"
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Railway_workshop_museum_exhibition_in_Ljubljana%2C_Slovenia.jpg/1280px-Railway_workshop_museum_exhibition_in_Ljubljana%2C_Slovenia.jpg"
                srcSet="https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Railway_workshop_museum_exhibition_in_Ljubljana%2C_Slovenia.jpg/960px-Railway_workshop_museum_exhibition_in_Ljubljana%2C_Slovenia.jpg 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Railway_workshop_museum_exhibition_in_Ljubljana%2C_Slovenia.jpg/1280px-Railway_workshop_museum_exhibition_in_Ljubljana%2C_Slovenia.jpg 1280w, https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Railway_workshop_museum_exhibition_in_Ljubljana%2C_Slovenia.jpg/1920px-Railway_workshop_museum_exhibition_in_Ljubljana%2C_Slovenia.jpg 1920w"
                sizes="(min-width: 60rem) 50vw, 100vw"
                width={4317}
                height={3152}
                alt="창가 작업대 위에 놓인 스패너와 공구들"
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        {/* 3. 하는 일: 이름을 크게, 증상과 방법을 한 줄씩 */}
        <section className="services" id="services" aria-labelledby="services-title">
          <div className="container">
            <div className="head">
              <h2 id="services-title">물이 새거나, 막혔을 때</h2>
              <p className="lead">진주와 사천의 가정집, 아파트, 빌라, 업소까지 갑니다.</p>
            </div>
            <ul className="index">
              {services.map((s) => (
                <li key={s.name} className="index__row">
                  <h3 className="index__name">{s.name}</h3>
                  <p className="index__signs">{s.signs}</p>
                  <p className="index__how">{s.how}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. 작업 순서 */}
        <section className="process" id="process" aria-labelledby="process-title">
          <div className="container">
            <div className="head head--split">
              <h2 id="process-title">뜯는 건 마지막입니다</h2>
              <p className="lead">
                물자국이 보이는 곳과 실제로 새는 곳은 다를 때가 많습니다.
              </p>
            </div>
            <ol className="steps">
              {steps.map((s) => (
                <li key={s.title} className="steps__item">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. 시공 사례: 블로그 현장 일지 */}
        <section className="cases" id="cases" aria-labelledby="cases-title">
          <div className="container">
            <div className="head head--split">
              <h2 id="cases-title">현장 일지</h2>
              <p className="lead">
                블로그에 남긴 실제 작업 기록입니다. 한 번에 못 찾은 날도
                그대로 적었습니다.
              </p>
            </div>
            <ol className="log">
              {cases.map((c, i) => (
                <li key={c.href} className={i === 0 ? "log__row log__row--lead" : "log__row"}>
                  <time className="log__date" dateTime={c.date}>{c.label}</time>
                  <span className="log__place">{c.place}</span>
                  <h3 className="log__title">
                    <a href={c.href} target="_blank" rel="noopener">
                      {c.title}
                    </a>
                  </h3>
                  {c.note ? <p className="log__note">{c.note}</p> : null}
                </li>
              ))}
            </ol>
            <p className="cases__more">
              <a href={BLOG} target="_blank" rel="noopener">
                네이버 블로그에서 사례 더 보기
              </a>
            </p>
          </div>
        </section>

        {/* 6. 자가 점검: 크림색 밴드 */}
        <section className="check band--cream" aria-labelledby="check-title">
          <div className="container check__grid">
            <h2 id="check-title" className="display-s">
              전화하시기 전에, 계량기부터 보세요
            </h2>
            <div>
              <ol className="check__list">
                {checks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ol>
              <p className="check__warn">
                벽이나 바닥은 직접 뜯지 마세요. 물자국과 원인이 다른 곳일 때가
                많습니다.
              </p>
            </div>
          </div>
        </section>

        {/* 7. 연락처와 위치 */}
        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="container contact__grid">
            <div>
              <h2 id="contact-title">전화 한 통이면 됩니다</h2>
              <p className="lead">증상을 말씀해 주시면 바로 가능 여부를 알려 드립니다.</p>
            </div>
            <div className="contact__card">
              <a className="contact__phone figure" href={TEL}>
                {PHONE}
              </a>
              <dl className="contact__facts">
                <div>
                  <dt>주소</dt>
                  <dd>{ADDRESS}</dd>
                </div>
                <div>
                  <dt>출동 지역</dt>
                  <dd>진주시, 사천시</dd>
                </div>
                <div>
                  <dt>영업시간</dt>
                  <dd>
                    <span className="fill" data-fill="hours">업체 확인 후 기재</span>
                  </dd>
                </div>
              </dl>
              <a className="btn btn--primary" href={TEL}>
                지금 전화하기
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer__cols">
            <p className="footer__mark">패밀리누수설비</p>
            <div>
              <p className="footer__head">연락처</p>
              <ul>
                <li><a href={TEL}>{PHONE}</a></li>
                <li>{ADDRESS}</li>
              </ul>
            </div>
            <div>
              <p className="footer__head">바로가기</p>
              <ul>
                <li><a href="#services">하는 일</a></li>
                <li><a href="#process">작업 순서</a></li>
                <li><a href="#cases">시공 사례</a></li>
              </ul>
            </div>
            <div>
              <p className="footer__head">블로그</p>
              <ul>
                <li><a href={BLOG} target="_blank" rel="noopener">네이버 블로그</a></li>
              </ul>
            </div>
          </div>
          <div className="footer__base">
            <p>
              사업자 정보 <span className="fill" data-fill="biz">업체 확인 후 기재</span>
            </p>
            <p data-credits>
              Photographs:{" "}
              <a href="https://commons.wikimedia.org/wiki/File:Bokeh_raindrops_on_a_window_1.jpg">W.carter</a>{" "}
              (CC0),{" "}
              <a href="https://commons.wikimedia.org/wiki/File:Railway_workshop_museum_exhibition_in_Ljubljana%2C_Slovenia.jpg">Petar Milošević</a>{" "}
              (CC BY-SA 4.0), Wikimedia Commons
            </p>
          </div>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
