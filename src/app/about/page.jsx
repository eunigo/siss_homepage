import './about.css';

export default function AboutPage() {
  return (
    <section className="about-section">
      <div className="about-inner">
        <div className="about-header">
          <div className="about-title">ABOUT SISS</div>
        </div>

        <div className="about-content">
          <div className="content-card">
            <div className="content-icon">💡</div>
            <h3># 숙명여대 SISS</h3>
            <p>
              SISS는 숙명여자대학교 정보보안 학회로 시스템 해킹, 웹 해킹, 네트워크, <br />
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

        {/* Timeline */}
        <div className="timeline-section">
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

              {/* 점을 SVG에 직접 */}
              <circle cx="100" cy="80" r="8" className="svg-dot"/>
              <circle cx="600" cy="240" r="8" className="svg-dot"/>
              <circle cx="200" cy="400" r="8" className="svg-dot"/>
              <circle cx="700" cy="400" r="8" className="svg-dot"/>
              <circle cx="1100" cy="400" r="8" className="svg-dot"/>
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

        {/* Gallery */}
        <div className="about-gallery">
          <div className="gallery-title">활동 사진</div>
          <div className="gallery-grid">
            <div className="gallery-item">
              <img src="/images/siss1.jpg" alt="SISS 활동 1" />
              <div className="gallery-overlay">
                <span>SISS</span>
              </div>
            </div>
            <div className="gallery-item">
              <img src="/images/siss2.jpg" alt="SISS 활동 2" />
              <div className="gallery-overlay">
                <span>SISS</span>
              </div>
            </div>
            <div className="gallery-item">
              <img src="/images/siss1.jpg" alt="SISS 활동 1" />
              <div className="gallery-overlay">
                <span>SISS</span>
              </div>
            </div>
            <div className="gallery-item">
              <img src="/images/siss1.jpg" alt="SISS 활동 1" />
              <div className="gallery-overlay">
                <span>SISS</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}