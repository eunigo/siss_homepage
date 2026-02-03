"use client";

import { useEffect, useRef } from "react";
import "./about.css";

export default function AboutPage() {
  const trackRef = useRef(null);
  const pauseRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // ✅ 속도 (작을수록 천천히)
    const speed = 0.6; // 0.2~0.5 추천
    let rafId = null;

    // ✅ 반복 렌더링(2배) 기준: 절반이 "원본 길이"
    const getLoopWidth = () => track.scrollWidth / 2;

    // ✅ 오른쪽(→)으로 흐르는 효과:
    // 화면 밖 왼쪽에서 시작해서 오른쪽으로 이동시키기 위해
    // x를 -loopWidth에서 시작하게 함
    let x = -getLoopWidth();

    const animate = () => {
      if (!pauseRef.current) {
        x += speed;

        // 0에 도달하면 다시 왼쪽 밖(-loopWidth)으로 순간 이동 → 무한 루프
        if (x >= 0) {
          x = -getLoopWidth();
        }

        track.style.transform = `translateX(${x}px)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    // ✅ 리사이즈 시 loopWidth가 달라질 수 있어서 x 재보정
    const onResize = () => {
      x = -getLoopWidth();
    };
    window.addEventListener("resize", onResize);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // ✅ 원본 이미지 목록
  const images = [1, 2, 3, 4, 5, 6];

  // ✅ 무한 루프 위해 2배로 렌더링
  const loopImages = [...images, ...images];

  return (
    <>
      {/* ---------------- ABOUT SECTION ---------------- */}
      <section className="section section-about">
        <div className="inner">
          <div className="about-header">
            <div className="about-title">ABOUT SISS</div>
          </div>

          <div className="about-content">
            <div className="content-card">
              <div className="content-icon">💡</div>
              <h3># 숙명여대 SISS</h3>
              <p>
                SISS는 숙명여자대학교 정보보안 학회로 시스템 해킹, 웹 해킹, 네트워크,
                <br />
                리버싱과 암호학 등 다양한 정보보안 분야를 함께 학습합니다.
              </p>
            </div>

            <div className="content-card">
              <div className="content-icon">🌱</div>
              <h3># 함께 성장하는 학회</h3>
              <p>
                기초부터 심화까지 단계적인 학습을 통해 보안을 처음 접하는 사람부터
                실력을 키우고 싶은 사람까지 모두가 함께 성장할 수 있는 학회를 지향합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- WHAT WE DO SECTION ---------------- */}
      <section className="section section-whatwedo">
        <div className="inner">
          <div className="whatwedo-header">
            <div className="whatwedo-title">What We Do</div>
            <p className="whatwedo-sub">
              SISS는 실전 중심의 보안 학습을 통해 전문가를 양성합니다
            </p>
          </div>

          <div className="whatwedo-grid">
            <div className="whatwedo-card">
              <div className="whatwedo-card-title">시스템 해킹</div>
              <div className="whatwedo-card-desc">
                리눅스, 윈도우 시스템의
                <br />
                취약점 분석과 익스플로잇
                <br />
                기법을 학습합니다
              </div>
            </div>

            <div className="whatwedo-card">
              <div className="whatwedo-card-title">웹 해킹</div>
              <div className="whatwedo-card-desc">
                SQL Injection, XSS 등
                <br />
                웹 애플리케이션 보안
                <br />
                취약점을 연구합니다
              </div>
            </div>

            <div className="whatwedo-card">
              <div className="whatwedo-card-title">CTF</div>
              <div className="whatwedo-card-desc">
                국내외 CTF 대회 참가를 통해
                <br />
                실전 문제 해결 능력을
                <br />
                키워나갑니다
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- TIMELINE SECTION ---------------- */}
      <section className="section section-timeline">
        <div className="inner">
          <div className="timeline-title">연간 활동</div>

          <div className="timeline-wrapper">
            <svg className="snake-line" viewBox="0 0 1200 420" preserveAspectRatio="none">
              <path
                d="
                  M100,80
                  H600
                  C720,80 720,240 600,240
                  H200
                  C80,240 80,400 200,400
                  H1100
                "
                fill="none"
                stroke="#46C6FF"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <circle cx="100" cy="80" r="8" className="svg-dot" />
              <circle cx="600" cy="240" r="8" className="svg-dot" />
              <circle cx="200" cy="400" r="8" className="svg-dot" />
              <circle cx="700" cy="400" r="8" className="svg-dot" />
              <circle cx="1100" cy="400" r="8" className="svg-dot" />
            </svg>

            {[
              { month: "3월", title: "신입 기수 모집", desc: "SISS 신규 기수 리크루팅" },
              { month: "5월", title: "팀 빌딩", desc: "SISS인의 밤 프로젝트 팀 구성" },
              { month: "7월", title: "Incognito", desc: "보안 컨퍼런스 및 교류 행사" },
              { month: "8-9월", title: "SISS인의 밤 & MT", desc: "프로젝트 발표 및 네트워킹" },
              { month: "10-12월", title: "SISS CTF & 교수님과의 간담회", desc: "학회 자체 CTF 대회" },
            ].map((item, idx) => (
              <div key={idx} className={`event e${idx + 1}`}>
                <div className="card">
                  <div className="month">{item.month}</div>
                  <div className="title">{item.title}</div>
                  <div className="desc">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- GALLERY SECTION (AUTO → LOOP) ---------------- */}
      <section className="section section-gallery">
        <div className="inner">
          <div className="gallery-title">활동 사진</div>

          <div
            className="gallery-marquee"
            onMouseEnter={() => (pauseRef.current = true)}
            onMouseLeave={() => (pauseRef.current = false)}
          >
            <div className="gallery-track" ref={trackRef}>
              {loopImages.map((i, idx) => (
                <div key={idx} className="gallery-card">
                  <img src={`/images/siss${(i % 2) + 1}.jpg`} alt="SISS 활동" />
                  <div className="gallery-caption">SISS Activity</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}




