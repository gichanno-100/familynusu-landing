import { EQUIPMENT, SCOPE } from "./data";
import styles from "./hero.module.css";
import home from "./home.module.css";

/** 회사 소개: 비대칭 그리드. 사진 대신 블로그에서 확인된 장비·검사 패널 */
export default function IntroSection() {
  return (
    <section className={styles.intro} id="about" aria-labelledby="intro-title">
      <div className={`fl-container ${styles.introGrid}`}>
        <div className={styles.introHead} data-reveal>
          <p className="fl-label">패밀리누수 소개</p>
          <h2 id="intro-title">
            새는 곳은 찾아내고,
            <br />
            막힌 곳은 끝까지 뚫습니다.
          </h2>
        </div>

        <div className={styles.introText} data-reveal>
          <p>
            누수는 계량기 점검, 청음 검사, 압력 테스트로 새는 지점을 먼저 좁혀 필요한 곳만
            엽니다. 하수구와 싱크대 막힘은 배관 내시경으로 원인을 보고 스프링, 플렉스샤프트,
            고압세척으로 배관 안쪽까지 뚫습니다. 마지막에는 물을 다시 흘려 확인합니다.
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

        <aside className={home.introPanel} aria-label="현장에서 쓰는 검사와 장비" data-reveal>
          <p className="fl-label">현장에서 쓰는 검사와 장비</p>
          {EQUIPMENT.map((g) => (
            <div key={g.group} className={home.equipGroup}>
              <h3>{g.group}</h3>
              <ol>
                {g.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ol>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}
