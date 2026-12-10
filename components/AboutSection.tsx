
import { ArrowUpRight, Check, Compass, Lightbulb, TrendingUp } from "lucide-react";
import { principles } from "@/lib/siteData";
import Reveal from "@/components/Reveal";

const principleIcons = [Compass, Lightbulb, TrendingUp];

export default function AboutSection() {
  return (
    <section className="about-section section-pad" id="about">
      <div className="container">

        <Reveal className="about-topline">
          <p className="section-kicker">
            01 — THE PERSON BEHIND THE WORK
          </p>
          <span className="about-edition">A PERSONAL PERSPECTIVE / 2026</span>
        </Reveal>

        <div className="about-layout">

          {/* Left: Main introduction */}
          <Reveal className="about-intro">
            <span className="about-label">BEYOND BUSINESS</span>

            <h2>
              Building with
              <br />
              <em>purpose.</em>
              <br />
              Growing with
              <br />
              intention.
            </h2>

            <div className="about-description">
              <span className="about-description-line" />
              <p>
                My work sits at the intersection of entrepreneurship,
                business building and financial thinking. Across different
                ventures, I have learned that meaningful progress comes
                from asking better questions, understanding the fundamentals
                and making decisions with the future in mind.
              </p>
            </div>

            <a href="#ventures" className="about-link">
              EXPLORE MY WORK
              <ArrowUpRight size={16} />
            </a>
          </Reveal>

          {/* Right: Philosophy panel */}
          <Reveal delay={0.15} className="about-philosophy">
            <div className="about-philosophy-header">
              <div>
                <span className="about-label">THE WAY I THINK</span>
                <h3>Principles that<br />shape my approach.</h3>
              </div>
              <span className="about-mark">R.</span>
            </div>

            <div className="about-principles">
              {principles.map((item, i) => {
                const Icon = principleIcons[i % principleIcons.length];

                return (
                  <div className="about-principle" key={`${item}-${i}`}>
                    <span className="about-principle-number">
                      0{i + 1}
                    </span>

                    <div className="about-principle-content">
                      <p>{item}</p>
                    </div>

                    <span className="about-principle-icon">
                      <Icon size={17} strokeWidth={1.6} />
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="about-philosophy-footer">
              <span>THINK CLEARLY. BUILD INTENTIONALLY.</span>
              <Check size={15} />
            </div>
          </Reveal>

        </div>

        <Reveal className="about-bottom">
          <span>ENTREPRENEURSHIP</span>
          <span className="about-bottom-dot" />
          <span>STRATEGIC THINKING</span>
          <span className="about-bottom-dot" />
          <span>LONG-TERM VALUE</span>
        </Reveal>

      </div>
    </section>
  );
}
