"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { advisory } from "@/lib/siteData";
import Reveal from "@/components/Reveal";

export default function AdvisorySection() {
  return (
    <section className="advisory-section section-pad" id="advisory">
      <div className="container">
        <Reveal className="advisory-heading">
          <p className="section-kicker">03 — AREAS OF ADVISORY</p>
          <h2>Make decisions<br /><em>with perspective.</em></h2>
          <p className="section-aside">
            A considered approach to wealth, markets and property —
            grounded in goals, context and clear thinking.
          </p>
        </Reveal>

        <div className="advisory-grid">
          {advisory.map((item, i) => (
            <Reveal key={item.number} delay={i * 0.055}>
              <motion.article
                className="advisory-card"
                whileHover={{ y: -7 }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
              >
                <div className="card-top">
                  <span>{item.number}</span>
                  <ArrowUpRight size={21} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="card-foot">
                  <span>{item.tag}</span>
                  <span className="card-line" />
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <p className="disclaimer">
          Advisory services are subject to applicable registrations,
          regulations and suitability requirements. Investment in
          securities markets is subject to market risks. Please read
          all related documents carefully.
        </p>
      </div>
    </section>
  );
}
