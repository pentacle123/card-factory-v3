import "./globals.css";

export const metadata = {
  title: "Card Factory — SNS 카드뉴스 자동화",
  description:
    "이벤트 & 뉴스레터를 AI 카드뉴스로 변환. KB증권 비주얼 아이덴티티 반영 나노바나나 프롬프트 자동 생성.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
