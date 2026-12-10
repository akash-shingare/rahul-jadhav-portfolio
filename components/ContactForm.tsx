
"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  Send,
  Loader2,
  CheckCircle2,
} from "lucide-react";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const reduceMotion = useReducedMotion();

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!formRef.current) return;

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      await emailjs.sendForm(
        serviceId,
        templateId,
        formRef.current,
        { publicKey }
      );

      formRef.current.reset();
      setStatus("success");
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    }
  };

  return (
    <motion.div
      className="contact-form-wrap"
      initial={reduceMotion ? false : { opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduceMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="contact-form-heading">
        <span className="contact-form-icon">
          <Mail size={18} />
        </span>

        <div>
          <h3>Send a message</h3>
          <p>I'd love to hear what you're working on.</p>
        </div>
      </div>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="contact-form"
      >
        <div className="contact-form-grid">
          <div className="form-group">
            <label htmlFor="from_name">Your name</label>
            <input
              id="from_name"
              name="from_name"
              type="text"
              placeholder="John Doe"
              autoComplete="name"
              minLength={2}
              maxLength={100}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="from_email">Email address</label>
            <input
              id="from_email"
              name="from_email"
              type="email"
              placeholder="john@example.com"
              autoComplete="email"
              maxLength={254}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            name="subject"
            type="text"
            placeholder="How can I help you?"
            maxLength={150}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Your message</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Tell me a little about your idea..."
            minLength={10}
            maxLength={5000}
            required
          />
        </div>

        <motion.button
          type="submit"
          className="contact-submit"
          disabled={status === "loading"}
          whileHover={
            reduceMotion || status === "loading"
              ? {}
              : { y: -3 }
          }
          whileTap={
            reduceMotion || status === "loading"
              ? {}
              : { scale: 0.98 }
          }
        >
          {status === "loading" ? (
            <>
              <Loader2 size={16} className="spin-icon" />
              Sending...
            </>
          ) : (
            <>
              Send Message
              <Send size={15} />
            </>
          )}
        </motion.button>

        <div className="contact-form-feedback" aria-live="polite">
          {status === "success" && (
            <motion.p
              className="form-success"
              role="status"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <CheckCircle2 size={18} />
              Your message has been sent successfully!
            </motion.p>
          )}

          {status === "error" && (
            <motion.p
              className="form-error"
              role="alert"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Something went wrong. Please try again.
            </motion.p>
          )}
        </div>
      </form>
    </motion.div>
  );
}
