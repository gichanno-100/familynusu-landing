/* eslint-disable @next/next/no-img-element -- 정적 배포라 일반 img 사용 */
"use client";

import { useRef, useState } from "react";
import { ArrowIcon } from "./brand";
import { CASES, CASE_FILTERS, type CaseItem } from "./data";
import { withBase } from "@/lib/withBase";
import s from "./home.module.css";

const CATEGORY_LABEL = { leak: "누수 탐지 · 공사", drain: "하수구 · 싱크대 막힘" } as const;

/** 시공 사례: 분류 필터 + 크기가 다른 비대칭 격자. 사진이 있는 사례는 눌러서 크게 볼 수 있습니다. */
export default function Portfolio() {
  const [filter, setFilter] = useState<(typeof CASE_FILTERS)[number]["key"]>("all");
  const [zoom, setZoom] = useState<CaseItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const list = filter === "all" ? CASES : CASES.filter((c) => c.category === filter);

  const open = (c: CaseItem) => {
    setZoom(c);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <div className={s.filters} role="group" aria-label="시공 사례 분류">
        {CASE_FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            className={s.filter}
            aria-pressed={filter === f.key}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ol className={s.cases} key={filter}>
        {list.map((c, i) => (
          <li key={c.id} className={s.case} data-size={i === 0 ? "lead" : i < 3 ? "mid" : "small"} style={{ animationDelay: `${Math.min(i, 6) * 45}ms` }}>
            {c.image ? (
              <button type="button" className={s.caseImg} onClick={() => open(c)} aria-label={`${c.title} 사진 크게 보기`}>
                <img src={withBase(c.image)} alt="" loading="lazy" />
              </button>
            ) : null}
            <div className={s.caseMeta}>
              <span className="fl-label">{CATEGORY_LABEL[c.category]}</span>
              <time dateTime={c.date}>{c.label}</time>
            </div>
            <h3 className={s.caseTitle}>{c.title}</h3>
            <p className={s.casePlace}>{c.place}</p>
            <a className={s.caseLink} href={c.href} target="_blank" rel="noopener">
              현장 기록 보기 <ArrowIcon />
              <span className={s.srOnly}> (네이버 블로그, 새 창)</span>
            </a>
          </li>
        ))}
      </ol>

      <dialog ref={dialogRef} className={s.lightbox} onClose={() => setZoom(null)} aria-label={zoom?.title ?? "사진 크게 보기"}>
        {zoom?.image ? <img src={withBase(zoom.image)} alt={zoom.title} /> : null}
        <form method="dialog">
          <button type="submit" className={s.lightboxClose}>닫기</button>
        </form>
      </dialog>
    </>
  );
}
