import { FaInstagram, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-left">
          <div className="footer-logo">SISS</div>

          <div className="footer-desc">
            Sookmyung Information Security Study
          </div>

          {/* Contact */}
          <div className="footer-contact">
            Contact us. <span>sissofsookmyung@gmail.com</span>
          </div>

          {/* SNS Links */}
          <div className="footer-sns">
            <a
              href="https://www.instagram.com/siss_sookmyung/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>

            <a
              href="https://github.com/sissofsookmyung"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
            </a>
          </div>
        </div>

        <div className="footer-right">
          <div>© 2026 SISS. All Rights Reserved.</div>
        </div>
      </div>
    </footer>
  );
}

