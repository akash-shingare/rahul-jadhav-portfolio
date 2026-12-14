"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { MotionProps } from "framer-motion";
import { approach } from "@/lib/siteData";
import Image from "next/image";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function About() {
  const reduce = useReducedMotion();

  const rise = (delay: number): MotionProps =>
    reduce
      ? {}
      : {
        initial: { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.1 },
        transition: { duration: 0.7, delay, ease: EASE },
      };

  return (
    <section id="about" className="section about">
      <div className="wrap">
        <div className="about-top">
          <div>
            <h2 className="h2">A clearer path to your next chapter.</h2>
            <p className="lead">
              I&apos;m a Financial and Wealth Adviser with HDFC Life. I help
              individuals and families explore financial protection and
              long-term savings options in the context of their goals.
            </p>
            <a className="btn btn-navy" href="#contact">
              Start a conversation
            </a>
          </div>

          <div className="about-side">
            <blockquote className="pull">
              Clear information. Thoughtful conversations. Decisions that are
              yours to make.
            </blockquote>
            <div className="credential">
              <Image
                className="credential-logo"
                src="/hdfc-life-logo.jpg"
                alt="HDFC Life"
                width={140}
                height={40}
              />
              <div className="credential-text">
                <strong>HDFC Life</strong>
                <span>Financial &amp; Wealth Adviser</span>
              </div>
            </div>
          </div>
        </div>

        <div className="approach">
          <h3 className="h3">
            How I approach the conversation.
            <span> Good planning begins with understanding.</span>
          </h3>

          <ol className="steps">
            {approach.map((step, i) => (
              <motion.li
                key={step.title}
                className={`step step-${i + 1}`}
                {...rise(i * 0.15)}
              >
                <span className="step-num" aria-hidden="true">
                  {i + 1}
                </span>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>

        <p className="closing">
          Plan with purpose.
          <br />
          <span>Move with clarity.</span>
        </p>

        <p className="fineprint">
          Information shared is for general awareness and is not a substitute
          for reviewing product details, terms, and suitability with an
          authorized adviser.
        </p>
      </div>
    </section >
  );
}