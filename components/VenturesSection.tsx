"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ventures } from "@/lib/siteData";
import Reveal from "@/components/Reveal";

export default function VenturesSection() {
  return (
    <section className="ventures-section section-pad" id="ventures">
      <div className="container">
        <Reveal className="section-heading-row">
          <div>
            <p className="section-kicker">02 — THE BUSINESS PORTFOLIO</p>
            <h2>Built across<br /><em>different worlds.</em></h2>
          </div>
          <p className="section-aside">
            Different industries. One consistent belief: build
            thoughtfully, execute with intent and create value
            that lasts.
          </p>
        </Reveal>

        <div className="venture-list">
          {ventures.map((item, i) => (
            <Reveal key={item.number} delay={i * 0.06}>
              <motion.article
                className="venture-row"
                whileHover={{ x: 8 }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
              >
                <span className="row-number">{item.number}</span>
                <div className="venture-title">
                  <span>{item.category}</span>
                  <h3>{item.name}</h3>
                </div>
                <p>{item.description}</p>
                <ArrowUpRight className="row-arrow" size={21} />
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
