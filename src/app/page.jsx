"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="container">
      {/* ✅ Video Background */}
      <div className="video-bg-container">
        <video autoPlay muted loop playsInline className="video-element">
          <source src="/videos/background.mp4" type="video/mp4" />
        </video>
        <div className="video-overlay"></div>
      </div>

      {/* ✅ XP Window */}
      <div className="xp-window">
        <div className="xp-titlebar">
          <span className="xp-title">SISS.exe</span>
          <div className="xp-buttons">
            <button className="xp-btn minimize">_</button>
            <button className="xp-btn maximize">□</button>
            <button className="xp-btn close">×</button>
          </div>
        </div>

        <div className="xp-content">
          <div className="xp-icon">ℹ️</div>
          <div className="xp-message">
            <p className="xp-text-main">Welcome to SISS</p>
            <p className="xp-text-sub">
              Sookmyung Information Security Study
            </p>
          </div>
        </div>

        <div className="xp-button-area">
          <button
            className="xp-ok-button"
            onClick={() => router.push("/main")}
          >
            CLICK
          </button>
        </div>
      </div>
    </div>

    
  );
}
