import "./globals.css";
import LayoutWrapper from "../components/LayoutWrapper";

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
