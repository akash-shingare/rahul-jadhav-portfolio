"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Phone } from "lucide-react";
import { site } from "@/lib/siteData";

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "success" }
  | { state: "error"; message: string };

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = formRef.current;
    if (!form || status.state === "sending") return;

    const data = new FormData(form);

    // Honeypot: real visitors never fill this hidden field.
    if (String(data.get("company") || "").trim() !== "") {
      form.reset();
      setStatus({ state: "success" });
      return;
    }

    const name = String(data.get("from_name") || "").trim();
    const email = String(data.get("from_email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      setStatus({
        state: "error",
        message: "Please fill in your name, email address and message.",
      });
      return;
    }

    if (!EMAIL_PATTERN.test(email)) {
      setStatus({
        state: "error",
        message: "Enter a valid email address, for example name@example.com.",
      });
      return;
    }

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus({
        state: "error",
        message: `The form is not set up yet. Email ${site.email} directly instead.`,
      });
      return;
    }

    setStatus({ state: "sending" });

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, {
        publicKey: PUBLIC_KEY,
      });

      // Clear the form only after EmailJS confirms the email was sent.
      form.reset();
      setStatus({ state: "success" });
    } catch (error) {
      console.error("EmailJS error:", error);

      if (error && typeof error === "object" && "text" in error) {
        console.error("EmailJS response:", error.text);
      }

      setStatus({
        state: "error",
        message: "Your message could not be sent. Please try again.",
      });
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="wrap contact-grid">
        <div className="contact-intro">
          <h2 className="h2">Good things begin with a conversation.</h2>
          <p className="lead">
            Have a business idea, an advisory question or simply want to
            connect? I&apos;d be glad to hear from you.
          </p>

          <ul className="contact-details">
            <li>
              <span className="detail-label">
                <Mail size={16} aria-hidden="true" /> Email Rahul Jadhav
              </span>
              <a className="detail-value" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <span className="detail-label">
                <Phone size={16} aria-hidden="true" /> Call or WhatsApp
              </span>
              <a className="detail-value" href={site.phoneHref}>
                {site.phone}
              </a>
            </li>
          </ul>

          <p className="contact-note">
            Based in India, working everywhere. Open to meaningful
            conversations.
          </p>
        </div>

        <div className="form-card">
          <h3 className="form-title">Send a message</h3>
          <p className="form-sub">
            I&apos;d love to hear what you&apos;re working on.
          </p>

          <form ref={formRef} onSubmit={onSubmit} noValidate className="form">
            <div className="form-row">
              <div className="field">
                <label htmlFor="from_name">Your name</label>
                <input
                  id="from_name"
                  name="from_name"
                  type="text"
                  autoComplete="name"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="from_email">Email address</label>
                <input
                  id="from_email"
                  name="from_email"
                  type="email"
                  autoComplete="email"
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="How can I help you?"
              />
            </div>

            <div className="field">
              <label htmlFor="message">Your message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell me a little about your idea..."
                required
              />
            </div>

            {/* Honeypot field: hidden from people, visible to bots. */}
            <div className="hp" aria-hidden="true">
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <button
              type="submit"
              className="btn btn-navy form-submit"
              disabled={status.state === "sending"}
            >
              {status.state === "sending" ? "Sending..." : "Send message"}
            </button>

            <div className="form-status" role="status" aria-live="polite">
              {status.state === "success" && (
                <p className="msg msg-ok">
                  Message sent. Thank you, I&apos;ll get back to you soon.
                </p>
              )}
              {status.state === "error" && (
                <p className="msg msg-err">{status.message}</p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}