"use client";

import { useEffect } from "react";

/**
 * 스크롤 등장 모션
 * - 화면 밖에 있는 [data-reveal] 요소만 숨겼다가, 화면에 들어오면 한 번 드러냅니다.
 * - 스크립트가 꺼져 있거나 움직임 줄이기 설정이면 처음부터 모두 보입니다.
 */
export default function RevealRoot() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.remove("fl-pending");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    for (const el of els) {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add("fl-pending");
        io.observe(el);
      }
    }
    return () => io.disconnect();
  }, []);
  return null;
}
