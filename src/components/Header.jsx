"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="top-bar">
      <div className="container-left">
        <Link href="/">SISS</Link>
      </div>

      <div className="container-right">
        <ul>
          <li><Link href="/about">ABOUT</Link></li>
          <li><Link href="/qna">QnA</Link></li>
          <li><Link href="/recruit">RECRUIT</Link></li>
        </ul>
      </div>
    </header>
  );
}
