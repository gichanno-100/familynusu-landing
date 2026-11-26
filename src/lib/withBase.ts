/**
 * GitHub Pages처럼 하위 경로(/familynusu-landing)에 배포될 때
 * public 폴더의 이미지와 내부 링크 주소 앞에 그 경로를 붙여 줍니다.
 * 로컬 개발 환경에서는 빈 문자열이라 주소가 그대로 유지됩니다.
 */
export function withBase(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
