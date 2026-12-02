
export default function Footer() {
  return (
    <footer className="footer-section" id="footer">
      <div className="footer-container">

        <div className="footer-top">

          <div className="footer-brand">
            <a href="#" className="footer-logo">
              Noir<span>.</span>
            </a>
            <p>
              We build digital experiences that inspire,
              connect, and move businesses forward.
            </p>
          </div>

          <div className="footer-links">
            <h4>QUICK LINKS</h4>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
          </div>

          <div className="footer-social">
            <h4>FOLLOW US</h4>
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="#">Behance</a>
            <a href="#">Dribbble</a>
          </div>

          <div className="footer-contact">
            <h4>GET IN TOUCH</h4>
            <p>hello@noirstudio.com</p>
            <p>Chennai, India</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 Noir Studio. All rights reserved.</p>

          <a href="#home" className="back-to-top">
            BACK TO TOP ↑
          </a>
        </div>

      </div>
    </footer>
  );
}