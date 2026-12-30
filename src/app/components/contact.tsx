
"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { useForm, ValidationError } from "@formspree/react";
import { profile } from "../data";

const topics = [
  "Job opportunity",
  "Internship",
  "Freelance project",
];

const field =
  "mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-normal text-foreground transition placeholder:text-secondary/70 hover:border-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

const fieldError =
  "mt-1 block text-xs font-medium text-red-600 dark:text-red-400";

const row =
  "group flex items-center justify-between gap-3 border-t border-on-primary/25 py-3 text-sm font-semibold";

const arrow =
  "transition-transform group-hover:-translate-y-1 group-hover:translate-x-1";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(topics[0]);
  const [state, handleSubmit] = useForm("xljndzaw");
  const formRef = useRef<HTMLFormElement>(null);
  const [emailUser, emailDomain] = profile.email.split("@");

  const sent = state.succeeded && !state.submitting && !state.errors;

  useEffect(() => {
    if (sent) formRef.current?.reset();
  }, [sent]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.open(`mailto:${profile.email}`, "_self");
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="overflow-x-clip border-t border-border"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            05 — Contact
          </p>

          <h2
            id="contact-title"
            className="mt-4 font-display text-5xl font-extrabold tracking-tight sm:text-7xl"
          >
            Let&apos;s work <span className="text-primary">together.</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-secondary sm:text-base">
            I&apos;m open to Junior Software Engineer opportunities, especially
            in backend and full-stack development. Have a project or opportunity in mind?
            Let&apos;s talk.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-[3fr_7fr]">
          <div
            data-reveal="left"
            className="flex min-w-0 flex-col rounded-2xl bg-primary p-5 text-on-primary sm:p-6"
          >
            <p className="inline-flex items-center gap-2 self-start rounded-full border border-on-primary/30 px-3 py-1.5 text-xs font-semibold">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Open to work
            </p>

            <div className="mt-5">
              <p className="text-xs opacity-80">Email me at</p>

              <a
                href={`mailto:${profile.email}`}
                className="mt-1 block break-all font-display text-base font-extrabold hover:underline sm:text-lg"
              >
                {emailUser}
                <wbr />@{emailDomain}
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-on-primary px-4 py-2 text-sm font-semibold text-primary transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span aria-live="polite">
                  {copied ? "Copied!" : "Copy email"}
                </span>
              </button>
            </div>

            <div className="mt-6">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className={row}
              >
                <span className="flex items-center gap-2">
                  <FaLinkedin size={17} />
                  LinkedIn
                </span>
                <ArrowUpRight size={16} className={arrow} />
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className={row}
              >
                <span className="flex items-center gap-2">
                  <FaGithub size={17} />
                  GitHub
                </span>
                <ArrowUpRight size={16} className={arrow} />
              </a>

              <a
                href={profile.cv}
                download="Carol-Ayman-Kamel-CV.pdf"
                className={row}
              >
                <span className="flex items-center gap-2">
                  <Download size={17} />
                  Download CV
                </span>
                <ArrowUpRight size={16} className={arrow} />
              </a>

              <div className={row}>
                <span className="flex items-center gap-2">
                  <MapPin size={17} />
                  Giza, Egypt
                </span>
              </div>
            </div>
          </div>

          <form
            ref={formRef}
            data-reveal="right"
            onSubmit={handleSubmit}
            className="min-w-0 rounded-2xl border border-border bg-background/80 p-5 backdrop-blur-md sm:p-6"
          >
            <p className="flex items-center gap-2 font-display text-xl font-bold">
              <Mail size={19} className="text-primary" />
              Send a message
            </p>

            <fieldset className="mt-4">
              <legend className="text-xs font-semibold">
                What&apos;s it about?
              </legend>

              <input type="hidden" name="topic" value={topic} />

              <div className="mt-2 flex flex-wrap gap-2">
                {topics.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTopic(item)}
                    aria-pressed={topic === item}
                    className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      topic === item
                        ? "border-primary bg-primary text-on-primary"
                        : "border-border hover:border-primary hover:text-primary"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="mt-4 block text-xs font-semibold">
              Your name
              <input
                name="name"
                required
                autoComplete="name"
                placeholder="Your name or company"
                className={field}
              />
            </label>

            <label className="mt-3 block text-xs font-semibold">
              Your email
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className={field}
              />
              <ValidationError
                prefix="Email"
                field="email"
                errors={state.errors}
                className={fieldError}
              />
            </label>

            <label className="mt-3 block text-xs font-semibold">
              Message
              <textarea
                name="message"
                required
                rows={3}
                placeholder="Hi Carol, we'd like to talk about..."
                className={`${field} resize-y`}
              />
              <ValidationError
                prefix="Message"
                field="message"
                errors={state.errors}
                className={fieldError}
              />
            </label>

            <button
              type="submit"
              disabled={state.submitting}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-on-primary transition hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-lg hover:shadow-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {state.submitting ? "Sending..." : "Send Message"}
              {!state.submitting && <Send size={16} />}
            </button>

            {sent && (
              <div
                role="status"
                className="mt-3 rounded-xl border border-green-500/30 bg-green-500/10 p-3 text-xs font-medium text-green-700 dark:text-green-400"
              >
                Thank you! Your message has been sent successfully. I&apos;ll
                get back to you soon.
              </div>
            )}

            {state.errors && !state.submitting && (
              <div
                role="alert"
                className="mt-3 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-400"
              >
                Something went wrong. Please try again or contact me directly
                by email.
              </div>
            )}

            <p className="mt-2 text-center text-xs text-secondary">
              Your message will be sent directly to my inbox.
            </p>
          </form>
        </div>

        <footer className="mt-10 flex flex-wrap justify-between gap-3 border-t border-border pt-5 text-xs text-secondary">
          <p>
            © 2026 Carol Ayman. Built with Next.js, TypeScript and Tailwind CSS.
          </p>

          <a
            href="#home"
            className="inline-flex min-h-11 items-center hover:text-primary"
          >
            Back to top  ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
