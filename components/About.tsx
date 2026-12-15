"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  FiArrowUpRight,
  FiCheck,
  FiHeart,
  FiShield,
} from "react-icons/fi";
import { approach } from "@/lib/siteData";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const missionParagraphs = [
  "Sanchay Finserv is driven by a purpose beyond business—to contribute towards building a financially aware, empowered and self-reliant society.",
  "Our vision is to simplify financial knowledge, promote financial literacy and encourage individuals and families to make informed financial decisions. We believe that disciplined savings, responsible investments and thoughtful financial planning can transform lives and create opportunities for future generations.",
  "Through Sanchay Finserv, we aspire to bridge the gap between financial knowledge and accessibility, helping people from diverse backgrounds achieve financial independence, security and sustainable prosperity.",
  "For us, success is not merely measured by business growth, but by the positive impact we create in society, the trust we earn and the lives we help improve.",
];

const leadershipParagraphs = [
  "I believe that true entrepreneurship goes beyond building businesses—it is about identifying meaningful opportunities, solving real challenges and creating sustainable impact. While industries, markets and business models may differ, the fundamentals of success remain constant: strategic clarity, disciplined execution, adaptability and a commitment to excellence.",
  "My approach is rooted in understanding before acting, making decisions with conviction and balancing ambition with responsibility. I value meaningful relationships, strong teams, continuous innovation and sustainable growth over short-term gains.",
  "For me, leadership is about creating direction, empowering people and transforming vision into measurable outcomes. It is not simply about achieving success today, but building businesses, partnerships and institutions that remain relevant and resilient tomorrow.",
];

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative isolate overflow-hidden bg-[#fffdf7] py-16 text-neutral-950 dark:bg-[#0b0a08] dark:text-neutral-50 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-16 h-80 w-80 rounded-full bg-amber-300/15 blur-[100px] dark:bg-amber-500/[0.06]"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        {/* About Rahul */}
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <motion.div
            variants={stagger}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.p
              variants={fadeUp}
              className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-amber-700 dark:text-amber-400"
            >
              About Rahul
            </motion.p>

            <motion.h2
              id="about-heading"
              variants={fadeUp}
              className="max-w-3xl text-[clamp(2.5rem,5vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.06em]"
            >
              A clearer path to your{" "}
              <span className="font-serif italic text-amber-700 dark:text-amber-400">
                next chapter.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-2xl text-base leading-7 text-stone-600 dark:text-stone-400 sm:text-lg sm:leading-8"
            >
              I&apos;m a Financial and Wealth Adviser with HDFC Life. I help
              individuals and families explore financial protection and
              long-term savings options in the context of their goals.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8">
              <Link
                href="#contact"
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-amber-300 px-6 text-sm font-semibold text-neutral-950 shadow-[0_8px_24px_rgba(190,145,0,0.16)] transition hover:-translate-y-0.5 hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600"
              >
                Start a conversation
                <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Adviser statement */}
          <motion.aside
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease }}
            className="relative overflow-hidden rounded-[28px] border border-stone-200 bg-white/80 p-6 shadow-sm dark:border-white/10 dark:bg-neutral-950 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-amber-200/25 blur-3xl dark:bg-amber-300/[0.06]"
            />

            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
                Financial &amp; Wealth Adviser
              </p>

              <blockquote className="mt-5 text-xl font-medium leading-8 tracking-[-0.025em] text-neutral-900 dark:text-neutral-100 sm:text-2xl sm:leading-9">
                “Clear information. Thoughtful conversations. Decisions that
                are yours to make.”
              </blockquote>

              <div className="mt-8 flex items-center gap-4 border-t border-stone-200 pt-6 dark:border-white/10">
                <div className="flex h-[58px] w-[150px] shrink-0 items-center justify-center rounded-2xl border border-stone-200 bg-white px-3 dark:border-white/10 dark:bg-neutral-900">
                  <Image
                    src="/hdfc-life-logo.jpg"
                    alt="HDFC Life"
                    width={140}
                    height={40}
                    className="h-10 w-auto max-w-full object-contain"
                  />
                </div>

                <div>
                  <p className="font-semibold text-neutral-950 dark:text-white">
                    Rahul Jadhav
                  </p>
                  <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                    Financial &amp; Wealth Adviser
                  </p>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>

        {/* Sanchay Finserv mission */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease }}
          className="relative mt-16 overflow-hidden rounded-[32px] border border-amber-200/70 bg-[#fff8e8] p-6 dark:border-amber-200/15 dark:bg-[#15110b] sm:mt-20 sm:p-9 lg:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-amber-300/20 blur-[90px] dark:bg-amber-400/[0.07]"
          />

          <div className="relative grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
            <div>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-amber-300 text-neutral-950 shadow-sm">
                <FiHeart className="h-5 w-5" />
              </span>

              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-amber-800 dark:text-amber-300">
                Our purpose
              </p>

              <h3 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.05em] text-neutral-950 dark:text-white sm:text-4xl">
                Sanchay Finserv
                <span className="mt-2 block font-serif font-normal italic text-amber-800 dark:text-amber-300">
                  Empowering society through financial awareness
                </span>
              </h3>

              <div className="mt-7 flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-stone-300">
                <FiShield className="h-4 w-4 text-amber-800 dark:text-amber-300" />
                Building trust through informed decisions
              </div>
            </div>

            <div className="space-y-4 text-sm leading-7 text-stone-700 dark:text-stone-300 sm:text-base">
              {missionParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              <p className="border-t border-amber-300/50 pt-5 font-semibold leading-7 text-neutral-950 dark:border-amber-200/15 dark:text-white">
                Empowering individuals. Strengthening families. Building a
                financially resilient society.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Approach */}
        <div className="mt-20 sm:mt-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-700 dark:text-amber-400">
                A considered approach
              </p>
              <h3 className="text-2xl font-semibold tracking-[-0.045em] sm:text-3xl">
                How I approach the conversation
              </h3>
            </div>

            <p className="max-w-md text-sm leading-6 text-stone-600 dark:text-stone-400">
              Good planning begins with understanding. These principles guide
              each conversation.
            </p>
          </div>

          <motion.ol
            variants={stagger}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-8 grid gap-3 md:grid-cols-3"
          >
            {approach.map((step, index) => (
              <motion.li
                key={step.title}
                variants={fadeUp}
                className="group relative flex min-h-[220px] flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-400/70 hover:shadow-[0_18px_40px_rgba(120,80,0,0.08)] dark:border-white/10 dark:bg-neutral-950 dark:hover:border-amber-300/30 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-2 -top-7 select-none text-8xl font-semibold tracking-[-0.08em] text-stone-100 transition-colors group-hover:text-amber-100/70 dark:text-white/[0.035] dark:group-hover:text-amber-300/[0.06]"
                >
                  0{index + 1}
                </span>

                <span className="relative grid h-9 w-9 place-items-center rounded-full bg-amber-100 text-amber-900 dark:bg-amber-300/10 dark:text-amber-300">
                  <FiCheck className="h-4 w-4" />
                </span>

                <h4 className="relative mt-6 text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">
                  {step.title}
                </h4>

                <p className="relative mt-2 text-sm leading-6 text-stone-600 dark:text-stone-400">
                  {step.text}
                </p>
              </motion.li>
            ))}
          </motion.ol>
        </div>

        {/* Leadership philosophy */}
        <div className="mt-16 grid gap-8 border-t border-stone-200 pt-8 dark:border-white/10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 lg:pt-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700 dark:text-amber-400">
              Leadership philosophy
            </p>

            <p className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.04em] sm:text-3xl">
              Build with purpose.
              <br />
              <span className="text-amber-700 dark:text-amber-400">
                Lead with conviction.
              </span>
            </p>
          </div>

          <div className="space-y-4 text-sm leading-7 text-stone-600 dark:text-stone-400 sm:text-base">
            {leadershipParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <p className="font-semibold text-neutral-900 dark:text-neutral-100">
              Build with purpose. Lead with conviction. Execute with discipline.
              Create lasting value.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}