import type { NextConfig } from "next";

/*
 * GitHub Pages 배포용 빌드일 때만 정적 내보내기(out 폴더)와 하위 경로를 켭니다.
 * 로컬 개발(npm run dev)에는 영향이 없습니다.
 */
const isGitHubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGitHubPages ? (process.env.PAGES_BASE_PATH ?? "") : "";

const nextConfig: NextConfig = {
  // 정적 내보내기는 부분 사전 렌더링(PPR)을 지원하지 않아 Pages 빌드에서는 끕니다.
  cacheComponents: !isGitHubPages,
  partialPrefetching: !isGitHubPages,
  ...(isGitHubPages && {
    output: "export",
    basePath,
    trailingSlash: true,
  }),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  turbopack: {
    rules: {
      "*.css": {
        // CSS 모듈(*.module.css)은 제외: 포함하면 '*.css'로 이름이 바뀌어 모듈 클래스가 사라집니다.
        condition: { not: { path: "*.module.css" } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
