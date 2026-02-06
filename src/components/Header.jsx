"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const [show, setShow] = useState(pathname !== "/main");

  useEffect(() => {
    if (pathname !== "/main") return;

    const handleScroll = () => {
      setShow(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  return (
    <header className={`header ${show ? "visible" : "hidden"} ${pathname !== "/main" ? "always-visible" : ""}`}>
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