"use client";

import Image from "next/image";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.45], [0, 100]);

  return (
    <section className="hero" id="top">
      <div className="hero-grain" />
      <div className="hero-orbit orbit-one" />
      <div className="hero-orbit orbit-two" />

      <div className="container hero-layout">
        <motion.div
          className="hero-copy"
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: reduce ? 0 : 0.12 } },
          }}
        >
          <motion.div className="eyebrow" variants={fadeUp}>
            <span className="status-dot" />
            BUILDING BUSINESSES. THINKING LONG TERM.
          </motion.div>

          <motion.h1 variants={fadeUp}>
            A clear vision.
            <br />
            <em>A lasting impact.</em>
          </motion.h1>

          <motion.p className="hero-intro" variants={fadeUp}>
            I&apos;m Rahul Jadhav — entrepreneur, business leader and
            strategic advisor. I build with conviction and believe
            the best decisions are made with clarity, discipline and
            a long-term view.
          </motion.p>

          <motion.div className="hero-actions" variants={fadeUp}>
            <a className="button button-light" href="#about">
              Explore my work <ArrowDownRight size={17} />
            </a>
            <a className="text-link" href="#contact">
              Start a conversation <ArrowUpRight size={16} />
            </a>
          </motion.div>

          <motion.div className="hero-meta" variants={fadeUp}>
            <span>01 / 04</span>
            <span className="meta-line" />
            <span>ENTREPRENEURSHIP &amp; ADVISORY</span>
          </motion.div>
        </motion.div>

        <motion.div className="hero-visual" style={reduce ? {} : { y: heroY }}>
          <div className="portrait-frame">
            <Image
              src="/rahul-office.png"
              alt="Rahul Jadhav in his office"
              fill
              priority
              sizes="(max-width: 900px) 80vw, 42vw"
              className="portrait-image"
            />
            <div className="portrait-shade" />
            <div className="portrait-caption">
              <span>RAHUL JADHAV</span>
              <span>FOUNDER &amp; CEO</span>
            </div>
          </div>

          <motion.div
            className="floating-note note-top"
            animate={reduce ? {} : { y: [0, -9, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkles size={15} />
            <span>Driven by purpose</span>
          </motion.div>

          <motion.div
            className="floating-note note-bottom"
            animate={reduce ? {} : { y: [0, 9, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="note-index">03</span>
            <span>VENTURES<br />AND BEYOND</span>
            <ArrowUpRight size={16} />
          </motion.div>

          <div className="visual-ring" />
        </motion.div>
      </div>

      <a className="scroll-cue" href="#about">
        <span>SCROLL TO DISCOVER</span>
        <ChevronDown size={15} />
      </a>
    </section>
  );
}
