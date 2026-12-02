
import { ArrowUpRight, MoveDown, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-label">
          <Sparkles size={15} />
          INDEPENDENT CREATIVE DIGITAL STUDIO
        </div>

        <h1>
          We create
          <br />
          <span>digital</span> experiences
          <br />
          that matter<span className="hero-dot">.</span>
        </h1>

        <p className="hero-description">
          We blend strategy, design and technology to
          build meaningful digital experiences that
          help ambitious brands move forward.
        </p>

        <div className="hero-actions">
          <a href="#portfolio" className="hero-primary">
            Explore Our Work
            <ArrowUpRight size={19} />
          </a>

          <a href="#services" className="hero-secondary">
            What We Do
          </a>
        </div>

        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <MoveDown size={17} />
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-orbit orbit-one"></div>
        <div className="visual-orbit orbit-two"></div>

        <div className="visual-center">
          <span>N</span>
          <div>CREATIVE</div>
          <div>WITHOUT</div>
          <div>LIMITS.</div>
        </div>

        <div className="visual-tag tag-top">
          DESIGN × TECHNOLOGY
        </div>

        <div className="visual-tag tag-bottom">
          EST. 2025 — CREATIVE STUDIO
        </div>

        <div className="visual-star">✳</div>
      </div>

      <div className="hero-index">
        <span>01</span>
        <span className="index-line"></span>
        <span>04</span>
      </div>
    </section>
  );
}
