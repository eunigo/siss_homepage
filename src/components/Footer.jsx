import Link from "next/link";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-left">
          <div className="footer-logo">SISS</div>
          <div className="footer-desc">
            Sookmyung Information Security Study
          </div>
        </div>

        <div className="footer-center">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/recruit">Recruit</Link>
        </div>

        <div className="footer-right">
          © {new Date().getFullYear()} SISS
        </div>
      </div>
    </footer>
  );
}
