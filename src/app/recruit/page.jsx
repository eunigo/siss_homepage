import Link from "next/link";
import "./recruit.css";

export default function RecruitPage() {
  return (
    <div className="welcome-screen">
      <div className="balloon-logo">
        <span className="balloon-letter">S</span>
        <span className="balloon-letter">I</span>
        <span className="balloon-letter">S</span>
        <span className="balloon-letter">S</span>
      </div>

      <div className="sub">
        Sookmyung Information Security Study
      </div>

      <div className="apply-area">
        <Link href="/apply" className="apply-button">
          지원하기
        </Link>
      </div>
    </div>
  );
}
