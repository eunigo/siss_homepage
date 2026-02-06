"use client";

import Link from "next/link";
import "./recruit.css";

export default function RecruitPage() {
  // 모집 시작일 (수정 가능)
  const startDate = new Date("2026-06-05");
  const today = new Date();

  const diff = Math.ceil((startDate - today) / (1000 * 60 * 60 * 24));
  const isOpen = diff <= 0;

  return (
    <div className="recruit-wrapper">

      {/* ---------------- Hero (D-Day) ---------------- */}
      <section className="hero-section">
        <div className="hero-content">

          {!isOpen && (
            <div className="closed-label">
              지금은 모집 기간이 아닙니다
            </div>
          )}

          <div className="hero-title">
            00 : 00 : 00 : 00
          </div>

          <div className="recruitment-period">
            <span className="period-label">RECRUITMENT PERIOD</span>
            <span className="period-date">
              2026.06.05 - 2026.06.11 
            </span>
          </div>
        </div>
      </section>

      {/* ---------------- Timeline ---------------- */}
      <section className="timeline-section">
        <h2 className="section-title">
          <div className="title-number">27TH</div>
          <div className="title-text">모집 일정</div>
        </h2>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-date">2.27 ~ 3.5</div>
            <div className="timeline-dot"></div>
            <div className="timeline-label">서류 접수</div>
          </div>

          <div className="timeline-item">
            <div className="timeline-date">3.10</div>
            <div className="timeline-dot"></div>
            <div className="timeline-label">서류 발표</div>
          </div>

          <div className="timeline-item">
            <div className="timeline-date">3.10 ~ 3.12</div>
            <div className="timeline-dot"></div>
            <div className="timeline-label">면접</div>
          </div>

          <div className="timeline-item">
            <div className="timeline-date">3.21</div>
            <div className="timeline-dot"></div>
            <div className="timeline-label">최종 발표</div>
          </div>

          <div className="timeline-item">
            <div className="timeline-date">3.27</div>
            <div className="timeline-dot"></div>
            <div className="timeline-label">OT</div>
          </div>
        </div>
      </section>

      {/* ---------------- Target Section ---------------- */}
      <section className="target-section">
        <div className="target-content">
          <h2 className="target-title">모집 대상</h2>
          <p className="target-subtitle">
            보안에 관심있는 숙명인을 환영합니다
          </p>

   <div className="target-cards">
  <div className="target-card">
    <div className="target-icon"></div>
    <h3 className="target-card-title">지원 가능 전공</h3>
    <p className="target-card-desc">
      소프트웨어학과 본전공/복수전공<br/>
      인공지능학부 본전공 재학생
    </p>
  </div>

  <div className="target-card">
    <div className="target-icon"></div>
    <h3 className="target-card-title">2년 활동</h3>
    <p className="target-card-desc">
      SISS는 2년 커리큘럼으로 운영되며<br/>
      수료를 위해 최소 2년 활동이 필요합니다
    </p>
  </div>

  <div className="target-card">
    <div className="target-icon"></div>
    <h3 className="target-card-title">오프라인 회의 참여</h3>
    <p className="target-card-desc">
      매주 월요일 6시 회의 진행<br/>
      매 분기마다 투표로 회의 일정 조정 
    </p>
  </div>
</div>


        </div>
      </section>

      {/* ---------------- Bottom CTA ---------------- */}
      <section className="bottom-cta-section">
        <div className="cta-box">
          <div className="cta-title">Ready to join SISS?</div>
          <div className="cta-description">
            여러분의 도전을 기다립니다
          </div>

          {isOpen && (
            <Link href="/apply" className="final-cta-button">
              지원하기
              <span className="button-glow"></span>
            </Link>
          )}
        </div>
      </section>

    </div>
  );
}