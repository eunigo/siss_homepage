"use client";

import Link from "next/link";
import "./recruit.css";

export default function RecruitPage() {
  const startDate = new Date("2026-02-23");
  const today = new Date();

  const diff = Math.ceil((startDate - today) / (1000 * 60 * 60 * 24));
  const isOpen = diff <= 0;

  return (
    <div className="recruit-wrapper">

      {/* ---------------- Hero (D-Day) ---------------- */}
      <section className="recruit-hero">
        <div className="recruit-hero-content">

          {!isOpen && (
            <>
              <div className="recruit-closed-label">
                지금은 모집 기간이 아닙니다
              </div>
              <div className="recruit-closed-sub">
                27기 서류 모집까지
              </div>
            </>
          )}

          <div className="recruit-title">
            D-{diff > 0 ? diff : 0}
          </div>

          <div className="recruit-period">
            <span className="recruit-period-date">
              2026.02.23 - 2026.03.07
            </span>
          </div>
        </div>
      </section>

      {/* ---------------- Timeline ---------------- */}
      <section className="recruit-timeline-section">
        <h2 className="recruit-section-title">
          <div className="title-number">27TH</div>
          <div className="title-text">모집 일정</div>
        </h2>

        <div className="recruit-timeline">
          <div className="recruit-timeline-item">
            <div className="recruit-timeline-date">2/23(월)~3/3(토)</div>
            <div className="recruit-timeline-dot"></div>
            <div className="recruit-timeline-label">서류 모집</div>
          </div>

          <div className="recruit-timeline-item">
            <div className="recruit-timeline-date">3/4(수)</div>
            <div className="recruit-timeline-dot"></div>
            <div className="recruit-timeline-label">서류 합격자 발표</div>
          </div>

          <div className="recruit-timeline-item">
            <div className="recruit-timeline-date">3/5(목)~3/7(토)</div>
            <div className="recruit-timeline-dot"></div>
            <div className="recruit-timeline-label">면접</div>
          </div>

          <div className="recruit-timeline-item">
            <div className="recruit-timeline-date">3/8(토)</div>
            <div className="recruit-timeline-dot"></div>
            <div className="recruit-timeline-label">최종 합격자 발표</div>
          </div>
        </div>
      </section>

      {/* ---------------- Target Section ---------------- */}
      <section className="recruit-target-section">
        <h2 className="recruit-section-title">모집 대상</h2>

        <div className="recruit-target-cards">
          <div className="recruit-target-card">
            <div className="target-icon">*</div>
            <h3 className="target-card-title">지원 가능 전공</h3>
            <p className="target-card-desc">
              소프트웨어학과 본전공/복수전공<br/>
              인공지능학부 본전공 재학생
            </p>
          </div>

          <div className="recruit-target-card">
            <div className="target-icon">*</div>
            <h3 className="target-card-title">2년 활동</h3>
            <p className="target-card-desc">
              SISS는 2년 커리큘럼으로 운영되며<br/>
              수료를 위해 최소 2년 활동이 필요합니다
            </p>
          </div>

          <div className="recruit-target-card">
            <div className="target-icon">*</div>
            <h3 className="target-card-title">오프라인 회의 참여</h3>
            <p className="target-card-desc">
              매주 월요일 6시 회의 진행<br/>
              매 분기마다 투표로 회의 일정 조정 
            </p>
          </div>
        </div>
      </section>

      {/* ---------------- Bottom CTA ---------------- */}
      <section className="recruit-cta">
        <div className="cta-box">
          <div className="recruit-cta-title">Ready to join SISS?</div>
          <div className="recruit-cta-desc">
            보안에 관심있는 숙명인을 환영합니다.
          </div>
        </div>
      </section>

    </div>
  );
}