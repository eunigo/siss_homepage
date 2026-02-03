"use client";

import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

import { usePathname } from "next/navigation";

export default function RootLayout({ children }) {
  const pathname = usePathname();

  return (
    <html lang="ko">
      <body>
        
        {pathname !== "/" && <Header />}

        {children}
      <Footer />

      </body>
    </html>
  );
}
