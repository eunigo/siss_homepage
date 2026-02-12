"use client";

import { useEffect, useRef, useState } from "react";
import "./about.css";

export default function AboutPage() {
  const trackRef = useRef(null);
  const pauseRef = useRef(false);
  const [activeTab, setActiveTab] = useState("hacking");

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const speed = 0.6;
    let rafId = null;
    const getLoopWidth = () => track.scrollWidth / 2;
    let x = -getLoopWidth();

    const animate = () => {
      if (!pauseRef.current) {
        x += speed;
        if (x >= 0) x = -getLoopWidth();
        track.style.transform = `translateX(${x}px)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    const onResize = () => {
      x = -getLoopWidth();
    };
    window.addEventListener("resize", onResize);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const images = [
    { src: 1, title: "SISS 종강" },
    { src: 2, title: "교수님 간담회" },
    { src: 3, title: "SISS인의 밤" },
    { src: 4, title: "SISS인의 밤" },
    { src: 5, title: "2025 해킹 캠프" },
    { src: 6, title: "수료식" },
  ];

  const loopImages = [...images, ...images];

  const curriculumData = {
    study: [
      {
        title: "Linux Study",
        desc: "시스템 해킹의 기초가 되는 리눅스 스터디 진행"
      },
      {
        title: "Web Study",
        desc: "웹 해킹의 기초 이론 및 실습 중심 스터디 진행"
      },
      {
        title: "C Study",
        desc: "C 언어 기초 스터디 후 회의 시간을 활용하여 공유"
      }
    ],
    hacking: [
      {
        title: "System Hacking",
        desc: "어셈블리 기반 디버깅을 통해 프로그램 취약점을 분석하고 exploit 기법 학습"
      },
      {
        title: "Web Hacking",
        desc: "소스코드, 패킷, 웹 페이지 등을 통해서 웹 취약점을 찾고 해킹 문제 풀이"
      },
      {
        title: "Reversing",
        desc: "바이너리 분석 및 리버스 엔지니어링 기법을 통한 프로그램 구조 파악"
      }
    ],
    project: [

      {
        title: "정기회의",
        desc: "주 1회 진행 (개인 일정 고려하여 분기별 조정)"
      },
      {
        title: "SISS인의 밤 프로젝트",
        desc: "한 학기 동안 하나의 보안 주제를 선정하여 팀 단위 프로젝트 진행"
      },
      {
        title: "오픈 소스 오답노트",
        desc: "실제 오픈소스 프로젝트의 보안 취약점(CVE) 분석"
      }
     
    ]
  };

  const tabs = [
    { id: "study", label: "기초 스터디" },
    { id: "hacking", label: "심화 스터디" },
    { id: "project", label: "그 외 활동" }
  ];

  return (
    <>
      {/* ---------------- ABOUT + CURRICULUM COMBINED ---------------- */}
      <section className="section section-combined">
        <div className="combined-wrapper">
          {/* MAIN TITLE - ABOUT SISS */}
          <div className="main-header">
            <div className="main-title">
              ABOUT SISS
            </div>
            <p className="main-subtitle">
              <span className="text-highlight">SISS (Sookmyung Information Security Study)</span>는 2001년에 설립된 숙명여자대학교 정보보안학회입니다.
            </p>
            <p className="main-description">
              웹 해킹, 시스템 해킹, 네트워크 보안, 리버싱, 암호학 등 다양한 보안 분야를 체계적인 커리큘럼으로 학습합니다.
            </p>
          </div>

          {/* CURRICULUM SECTION */}
          <div className="curriculum-section">
            <div className="curriculum-header-combined">
              <div className="curriculum-title">
                <span className="highlight">CURRICULUM</span>
              </div>
            </div>

            {/* Tabs */}
            <div className="curriculum-tabs">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`curriculum-tab ${activeTab === tab.id ? "active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="curriculum-content">
              <div className="curriculum-grid">
                {curriculumData[activeTab].map((item, idx) => (
                  <div key={idx} className="curriculum-card">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- TIMELINE ---------------- */}
      <section className="section section-timeline">
        <div className="inner">
          <div className="timeline-title">
            <span className="highlight">ANNUAL ACTIVITIES</span>
          </div>

          <div className="timeline-container">
            {[
              { month: "3월", title: "신입 기수 모집", desc: "SISS 신규 기수 리크루팅" },
              { month: "5월", title: "SISS인의 밤 빌딩", desc: "프로젝트 팀 구성" },
              { month: "7월", title: "Incognito & 외부세미나", desc: "보안 컨퍼런스 및 교류 행사" },
              { month: "8월~9월", title: "SISS인의 밤 & MT", desc: "프로젝트 발표 및 네트워킹" },
              { month: "10월~12월", title: "SISS CTF", desc: "학회 자체 CTF 대회" },
            ].map((item, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <div className="timeline-month">{item.month}</div>
                  <div className="timeline-card">
                    <h3 className="timeline-card-title">{item.title}</h3>
                    <p className="timeline-card-desc">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- GALLERY ---------------- */}
      <section className="section section-gallery">
        <div className="inner">
          <div className="gallery-title">
            <span className="highlight">GALLERY</span>
          </div>

          <div
            className="gallery-marquee"
            onMouseEnter={() => (pauseRef.current = true)}
            onMouseLeave={() => (pauseRef.current = false)}
          >
            <div className="gallery-track" ref={trackRef}>
      {loopImages.map((item, idx) => (
        <div key={idx} className="gallery-card">
          <img src={`/images/siss${item.src}.jpg`} alt="SISS 활동" />

          <div className="gallery-overlay">
            <div className="overlay-text">{item.title}</div>
          </div>
        </div>
      ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}