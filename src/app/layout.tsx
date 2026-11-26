import type { Metadata, Viewport } from "next";
import { Inter, Manrope, Noto_Serif_KR, Prata } from "next/font/google";
import "./globals.css";

/* 제목: 라틴 문자와 숫자는 Prata, 한글은 Noto Serif KR이 맡습니다. */
const prata = Prata({
  variable: "--font-prata",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const notoSerifKr = Noto_Serif_KR({
  variable: "--font-noto-serif-kr",
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

/* 본문: 라틴 문자는 Manrope, 한글은 Pretendard(아래 link)로 표시합니다. */
const manrope = Manrope({
  variable: "--font-manrope",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

/* 새 디자인(FAMILY LEAK) 영문 서체 */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "진주 사천 누수탐지, 하수구막힘 | 패밀리누수설비",
  description:
    "진주와 사천의 누수탐지, 하수구 막힘, 싱크대 막힘. 청음 검사와 압력 테스트로 원인부터 찾고, 필요한 곳만 작업합니다. 전화 010-2854-1313",
  keywords: [
    "진주누수탐지",
    "사천누수탐지",
    "진주하수구막힘",
    "사천하수구막힘",
    "진주싱크대막힘",
    "사천설비",
    "진주설비",
  ],
  openGraph: {
    title: "패밀리누수설비 | 진주 사천 누수탐지, 하수구막힘",
    description: "새는 곳은 뜯기 전에 찾습니다. 전화 010-2854-1313",
    locale: "ko_KR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f2a1f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${prata.variable} ${notoSerifKr.variable} ${manrope.variable} ${inter.variable}`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
