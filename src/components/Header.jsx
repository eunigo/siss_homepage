"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 50); // 50px 이상 스크롤 시 등장
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${show ? "visible" : "hidden"}`}>
      <div className="header-inner">
        <Link href="/" className="logo">SISS</Link>
        <nav className="nav">
          <Link href="/about">ABOUT</Link>
          <Link href="/qna">QNA</Link>
          <Link href="/recruit">RECRUIT</Link>
        </nav>
      </div>
    </header>
  );
}
 