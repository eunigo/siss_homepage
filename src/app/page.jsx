"use client";
import { useState } from "react";
import Link from "next/link";
import AboutPage from "./about/page";


export default function Home() {
  const [verified, setVerified] = useState(false);

  const handleOK = () => {
    setVerified(true);
  };

  return (
    <>
      <div className="container">
        {/* 비디오 배경 섹션 */}
        
        <div className="video-bg-container">
          <video autoPlay muted loop playsInline className="video-element">
            <source src="/videos/background.mp4" type="video/mp4" />
          </video>
          {/* 영상 위 가독성을 위한 오버레이 */}
          <div className="video-overlay"></div>
        </div>

        {!verified ? (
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
              <button className="xp-ok-button" onClick={handleOK}>
                OK
              </button>
            </div>
          </div>
        ) : (
          <div className="welcome-screen">
            
            
            

            <div className="scroll-indicator">
              <div className="scroll-text">SCROLL DOWN</div>
              <div className="scroll-arrow">↓</div>
            </div>
          </div>
        )}
      </div>

      {verified && <AboutPage />}
    </>
  );
}