"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { MotionProps } from "framer-motion";
import { site } from "@/lib/siteData";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay: number): MotionProps =>
    reduce
      ? {}
      : {
        initial: { y: "110%" },
        animate: { y: 0 },
        transition: { duration: 0.9, delay, ease: EASE },
      };

  const fade = (delay: number): MotionProps =>
    reduce
      ? {}
      : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { duration: 0.8, delay, ease: EASE },
      };

  const reveal = (delay: number): MotionProps =>
    reduce
      ? {}
      : {
        initial: { clipPath: "inset(100% 0 0 0)" },
        animate: { clipPath: "inset(0% 0 0 0)" },
        transition: { duration: 1.1, delay, ease: EASE },
      };

  const bar = (delay: number): MotionProps =>
    reduce
      ? {}
      : {
        initial: { scaleY: 0 },
        animate: { scaleY: 1 },
        transition: { duration: 0.9, delay, ease: EASE },
      };

  return (
    <section id="top" className="hero on-dark">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <motion.p className="hero-tag" {...fade(0.05)}>
            Building businesses. Thinking long term.
          </motion.p>

          <h1 className="hero-title">
            <span className="line">
              <motion.span className="line-inner" {...rise(0.15)}>
                A clear vision.
              </motion.span>
            </span>
            <span className="line line-gold">
              <motion.span className="line-inner" {...rise(0.3)}>
                A lasting impact.
              </motion.span>
            </span>
          </h1>

          <motion.p className="hero-intro" {...fade(0.6)}>
            I&apos;m {site.person}, entrepreneur, business leader and strategic
            advisor. I build with conviction and believe the best decisions are
            made with clarity, discipline and a long-term view.
          </motion.p>

          <motion.div className="hero-actions" {...fade(0.75)}>
            <a className="btn btn-gold" href="#ventures">
              Explore my work
            </a>
            <a className="link-light" href="#contact">
              Start a conversation
            </a>
          </motion.div>
        </div>

        <figure className="portrait-wrap">
          <div className="portrait-card">
            <motion.span
              className="portrait-block"
              aria-hidden="true"
              {...fade(0.9)}
            />

            <div className="bars" aria-hidden="true">
              <motion.span className="bar bar-1" {...bar(0.8)} />
              <motion.span className="bar bar-2" {...bar(0.95)} />
              <motion.span className="bar bar-3" {...bar(1.1)} />
            </div>

            <motion.div className="portrait-frame" {...reveal(0.45)}>
              {site.photo ? (
                <Image
                  src={site.photo}
                  alt={`${site.person} in his office`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 440px"
                  className="portrait-img"
                />
              ) : (
                <span className="monogram" aria-hidden="true">
                  RJ
                </span>
              )}
            </motion.div>
          </div>

          <motion.figcaption className="portrait-meta" {...fade(1.0)}>
            <span className="flex items-start gap-3">
              <Image
                src="/hdfc-life-logo.jpg"
                alt="HDFC Life"
                width={180}
                height={60}
                className="h-12 w-auto max-w-[150px] object-contain"
              />

              <span className="flex flex-col">
                <strong>{site.person}</strong>
                <small>Financial &amp; Wealth Advisor</small>
            <em className="mt-2">Driven by purpose</em>
              </span>
            </span>

          </motion.figcaption>
        </figure>
      </div>
    </section>
  );
}