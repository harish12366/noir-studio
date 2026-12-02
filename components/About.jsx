
import { ArrowUpRight, Lightbulb, Target, Zap } from "lucide-react";

export default function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-container">

        <div className="about-heading">
          <span className="section-label">WHO WE ARE</span>

          <h2>
            We turn bold ideas
            <br />
            into <span>digital reality.</span>
          </h2>
        </div>

        <div className="about-content">
          <p>
            NOIR is a creative digital agency focused on
            building meaningful brands and exceptional
            digital experiences. We combine creativity,
            strategy and technology to help businesses
            stand out in the digital world.
          </p>

          <a href="#contact" className="about-link">
            LET&apos;S WORK TOGETHER
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>

      <div className="about-values">

        <div className="about-card">
          <div className="about-icon">
            <Lightbulb size={25} />
          </div>
          <h3>Creative Thinking</h3>
          <p>
            We transform fresh ideas into meaningful
            and memorable digital experiences.
          </p>
        </div>

        <div className="about-card">
          <div className="about-icon">
            <Target size={25} />
          </div>
          <h3>Purpose Driven</h3>
          <p>
            Every design decision has a purpose.
            We focus on solutions that deliver value.
          </p>
        </div>

        <div className="about-card">
          <div className="about-icon">
            <Zap size={25} />
          </div>
          <h3>Future Focused</h3>
          <p>
            We embrace modern technology to create
            digital experiences ready for tomorrow.
          </p>
        </div>

      </div>

    </section>
  );
}
