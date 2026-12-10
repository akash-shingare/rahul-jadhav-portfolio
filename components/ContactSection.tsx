
"use client";

import { MoveUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/lib/siteData";
import ContactForm from "@/components/ContactForm";

export default function ContactSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="contact-section"
      id="contact"
    >
      <div className="container">
        <motion.div
          className="contact-panel"
          initial={reduceMotion ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="contact-glow" />

          <p className="section-kicker">
            04 — THE NEXT CONVERSATION
          </p>

          <h2>
            Good things begin
            <br />
            <em>with a conversation.</em>
          </h2>

          <p className="contact-copy">
            Have a business idea, an advisory question or
            simply want to connect? I&apos;d be glad to hear
            from you.
          </p>

          <div className="contact-actions">
            <a
              className="button button-light"
              href={`mailto:${profile.email}`}
            >
              Email Rahul
              <MoveUpRight size={17} />
            </a>

            <a
              className="contact-phone"
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
            >
              {profile.phone}
            </a>
          </div>

          <ContactForm />

          <div className="contact-bottom">
            <span>BASED IN INDIA · WORKING EVERYWHERE</span>
            <span>OPEN TO MEANINGFUL CONVERSATIONS</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
