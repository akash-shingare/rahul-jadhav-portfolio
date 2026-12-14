"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { advisory } from "@/lib/siteData";

export default function Advisory() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const select = (index: number, focus = false) => {
    const next = (index + advisory.length) % advisory.length;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      select(index + 1, true);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      select(index - 1, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      select(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      select(advisory.length - 1, true);
    }
  };

  const current = advisory[active];

  return (
    <section id="advisory" className="section advisory on-dark">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2">Make decisions with perspective.</h2>
          <p className="lead">
            A considered approach to wealth, markets and property, grounded in
            goals, context and clear thinking.
          </p>
        </div>

        <div className="advisory-layout">
          <div
            className="tab-list"
            role="tablist"
            aria-label="Areas of advisory"
            aria-orientation="vertical"
          >
            {advisory.map((item, i) => (
              <button
                key={item.title}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`advisory-tab-${i}`}
                aria-selected={active === i}
                aria-controls="advisory-panel"
                tabIndex={active === i ? 0 : -1}
                className="tab"
                onClick={() => select(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div
            id="advisory-panel"
            className="tab-panel"
            role="tabpanel"
            aria-labelledby={`advisory-tab-${active}`}
            tabIndex={0}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="panel-body"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                <h3 className="panel-title">{current.title}</h3>
                <p className="panel-text">{current.text}</p>
                <p className="panel-tag">{current.tag}</p>
                <a className="link-light" href="#contact">
                  Discuss this with me
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <p className="fineprint fineprint-dark">
          Advisory services are subject to applicable registrations,
          regulations and suitability requirements. Investment in securities
          markets is subject to market risks. Please read all related documents
          carefully.
        </p>
      </div>
    </section>
  );
}
