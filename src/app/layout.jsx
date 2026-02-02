import "./globals.css";
import ScrollHeader from "../components/ScrollHeader";

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <ScrollHeader />   {/* ← 여기 */}
        {children}
      </body>
    </html>
  );
}
