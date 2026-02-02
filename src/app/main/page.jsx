import AboutPage from "../about/page";

export default function MainPage() {
  return (
    <>
      {/* Hero Section */}
      <div className="container">
        <div className="video-bg-container">
          <video autoPlay muted loop playsInline className="video-element">
            <source src="/videos/background.mp4" type="video/mp4" />
          </video>
          <div className="video-overlay"></div>
        </div>

        <div className="welcome-screen">
          <div className="scroll-indicator">
            <div className="scroll-text">SCROLL DOWN</div>
            <div className="scroll-arrow">↓</div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <AboutPage />
    </>
  );
}
