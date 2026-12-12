"use client";

import React, { useId, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  Send,
} from "lucide-react";
import { personalInfo } from "@/data/personal";
import { socialLinks } from "@/data/socialLinks";
import { useWorld } from "@/context/WorldContext";
import { EndEyeSprite, EndermanSprite } from "./MinecraftArt";
import styles from "./ContactSection.module.scss";

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const { discoverEasterEgg, playSound, discoveredIds } = useWorld();
  const enderFound = discoveredIds.includes("end-portal-eye");

  const formHeadingId = useId();
  const formRef = useRef<HTMLFormElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: "idle" | "success" | "unconfigured" | "error";
    text?: string;
  }>({ type: "idle" });

  const [copiedEmail, setCopiedEmail] = useState(false);

  const validateField = (field: keyof FieldErrors, value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === "name") {
      if (trimmed.length < 2) return "Enter your name (at least 2 characters).";
    } else if (field === "email") {
      if (!EMAIL_PATTERN.test(trimmed))
        return "Enter an email address in the format you@example.com.";
    } else if (field === "subject") {
      if (trimmed.length < 2) return "Enter a short subject for your message.";
    } else if (field === "message") {
      if (trimmed.length < 10)
        return "Write a message of at least 10 characters.";
    }
    return undefined;
  };

  const handleBlur = (field: keyof FieldErrors, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleInput = (
    field: keyof FieldErrors,
    value: string,
    setter: (v: string) => void
  ) => {
    setter(value);
    if (touched[field] && errors[field]) {
      const err = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(
      subject.trim() || "Portfolio Inquiry"
    );
    const mailBody = encodeURIComponent(
      `Hi Ashwin,\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`
    );
    return `mailto:${personalInfo.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) return;

    const nextErrors: FieldErrors = {
      name: validateField("name", name),
      email: validateField("email", email),
      subject: validateField("subject", subject),
      message: validateField("message", message),
    };

    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(nextErrors);

    const firstInvalidKey = (
      ["name", "email", "subject", "message"] as (keyof FieldErrors)[]
    ).find((k) => Boolean(nextErrors[k]));

    if (firstInvalidKey) {
      const targetEl = formRef.current?.querySelector<HTMLElement>(
        `[name="${firstInvalidKey}"]`
      );
      targetEl?.focus();
      return;
    }

    playSound("click");
    setSubmitting(true);
    setSubmitState({ type: "idle" });

    const webhookUrl = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL;
    const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

    if (!webhookUrl && !formspreeEndpoint) {
      setSubmitting(false);
      setSubmitState({
        type: "unconfigured",
        text:
          "Email webhook is not configured yet. Use the pre-filled email button below (or set NEXT_PUBLIC_CONTACT_WEBHOOK_URL to your deployed Google Apps Script Web App URL).",
      });
      return;
    }

    try {
      let delivered = false;
      let errorMsg = "";

      if (webhookUrl) {
        // Use text/plain so Google Apps Script Web App avoids CORS preflight OPTIONS
        const res = await fetch(webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain;charset=utf-8",
          },
          body: JSON.stringify({ name, email, subject, message }),
        });

        if (res.ok) {
          const payload = (await res.json().catch(() => ({ ok: true }))) as {
            ok?: boolean;
            error?: string;
          };
          if (payload.ok !== false) {
            delivered = true;
          } else {
            errorMsg = payload.error ?? "";
          }
        }
      } else if (formspreeEndpoint) {
        const res = await fetch(formspreeEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name, email, subject, message }),
        });
        delivered = res.ok;
      }

      if (delivered) {
        playSound("portal");
        setSubmitState({
          type: "success",
          text: "Message sent! Check your inbox for an automated confirmation email.",
        });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        setTouched({});
        setErrors({});
      } else {
        setSubmitState({
          type: "error",
          text:
            errorMsg ||
            "Could not deliver right now. Please use direct email at ashwinjain825@gmail.com.",
        });
      }
    } catch {
      setSubmitState({
        type: "error",
        text: "Network error while sending. You can email ashwinjain825@gmail.com directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      playSound("xp");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Fallback: focus/open mailto
    }
  };

  const handleActivateEndEye = () => {
    playSound("portal");
    discoverEasterEgg(
      "end-portal-eye",
      "Advancement Made! — The End? Or The Beginning.",
      "Activated the Eye of Ender at the Contact Portal.",
      "violet"
    );
  };

  return (
    <section id="contact" className={`section-shell ${styles.contactSection}`}>
      <div className="container">
        <div className={styles.headerRow} data-reveal="">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className={`section-kicker ${styles.endKicker}`}>
              <EndEyeSprite size={15} />
              END PORTAL // FINAL DESTINATION
            </span>
            <h2 className="section-title">Connect & Collaborate</h2>
            <p className="section-subtitle">
              Open to software engineering internships, open-source
              collaboration, competitive programming discussions, and developer
              community events.
            </p>
          </div>

          <button
            type="button"
            className={`${styles.enderBtn} ${enderFound ? styles.activated : ""}`}
            onClick={handleActivateEndEye}
            aria-label="Activate Eye of Ender easter egg"
          >
            <EndEyeSprite size={22} />
            <span className={styles.enderLabel}>
              {enderFound ? "PORTAL LIT" : "EYE OF ENDER"}
            </span>
          </button>
        </div>

        <div className={styles.portalGrid}>
          {/* Left: Direct Channels */}
          <div className={styles.channelsCard} data-reveal="">
            <div className={styles.portalBanner}>
              <div className={styles.bannerText}>
                <span className={styles.portalTag}>DIRECT_UPLINK</span>
                <h3>Reach Out Directly</h3>
              </div>
              <div className={styles.endermanWrap} title="Enderman Guardian">
                <EndermanSprite size={34} />
              </div>
            </div>

            <div className={styles.emailBox}>
              <span className={styles.emailLabel}>PRIMARY EMAIL</span>
              <a
                href={`mailto:${personalInfo.email}`}
                className={styles.emailAddress}
              >
                <Mail size={16} />
                <span>{personalInfo.email}</span>
              </a>
              <div className={styles.emailActions}>
                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedEmail ? "Copied" : "Copy Email"}</span>
                </button>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className={styles.openMailLink}
                >
                  Open Mail App
                </a>
              </div>
            </div>

            <div className={styles.socialGroup}>
              <span className={styles.socialGroupLabel}>
                PROFILES & PLATFORMS
              </span>
              <ul className={styles.socialGrid}>
                {socialLinks
                  .filter((s) => s.id !== "email")
                  .map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-interactive="tile"
                        className={styles.socialTile}
                        onClick={() => playSound("click")}
                      >
                        <div>
                          <span className={styles.socialName}>{item.label}</span>
                          <span className={styles.socialHandle}>
                            {item.handle}
                          </span>
                        </div>
                        <ExternalLink size={14} className={styles.tileIcon} />
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className={styles.formCard} data-reveal="">
            <h3 id={formHeadingId} className={styles.formTitle}>
              Send a Message
            </h3>
            <p className={styles.formIntro}>
              Share details about a project, role, or collaboration. Fields
              marked with * are required.
            </p>

            <form
              ref={formRef}
              aria-labelledby={formHeadingId}
              className={styles.form}
              onSubmit={handleSubmit}
              noValidate
            >
              {/* Accessible honeypot */}
              <div className="visually-hidden" aria-hidden="true">
                <label htmlFor="website-field">Leave blank</label>
                <input
                  id="website-field"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-name">
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  enterKeyHint="next"
                  value={name}
                  onChange={(e) => handleInput("name", e.target.value, setName)}
                  onBlur={(e) => handleBlur("name", e.target.value)}
                  aria-invalid={errors.name ? "true" : "false"}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                />
                {errors.name && (
                  <div id="contact-name-error" className={styles.errorMsg}>
                    <AlertCircle size={14} aria-hidden="true" />
                    <span>{errors.name}</span>
                  </div>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-email">
                  Email Address <span aria-hidden="true">*</span>
                </label>
                <span id="contact-email-hint" className={styles.hint}>
                  Format: you@example.com
                </span>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  value={email}
                  onChange={(e) => handleInput("email", e.target.value, setEmail)}
                  onBlur={(e) => handleBlur("email", e.target.value)}
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={
                    errors.email
                      ? "contact-email-hint contact-email-error"
                      : "contact-email-hint"
                  }
                />
                {errors.email && (
                  <div id="contact-email-error" className={styles.errorMsg}>
                    <AlertCircle size={14} aria-hidden="true" />
                    <span>{errors.email}</span>
                  </div>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-subject">
                  Subject <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  minLength={2}
                  enterKeyHint="next"
                  value={subject}
                  onChange={(e) =>
                    handleInput("subject", e.target.value, setSubject)
                  }
                  onBlur={(e) => handleBlur("subject", e.target.value)}
                  aria-invalid={errors.subject ? "true" : "false"}
                  aria-describedby={
                    errors.subject ? "contact-subject-error" : undefined
                  }
                />
                {errors.subject && (
                  <div id="contact-subject-error" className={styles.errorMsg}>
                    <AlertCircle size={14} aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </div>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-message">
                  Message <span aria-hidden="true">*</span>
                </label>
                <span id="contact-message-hint" className={styles.hint}>
                  Minimum 10 characters.
                </span>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  enterKeyHint="done"
                  value={message}
                  onChange={(e) =>
                    handleInput("message", e.target.value, setMessage)
                  }
                  onBlur={(e) => handleBlur("message", e.target.value)}
                  aria-invalid={errors.message ? "true" : "false"}
                  aria-describedby={
                    errors.message
                      ? "contact-message-hint contact-message-error"
                      : "contact-message-hint"
                  }
                />
                {errors.message && (
                  <div id="contact-message-error" className={styles.errorMsg}>
                    <AlertCircle size={14} aria-hidden="true" />
                    <span>{errors.message}</span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                data-interactive="magnetic"
                className={styles.submitBtn}
                disabled={submitting}
              >
                <Send size={16} />
                <span>{submitting ? "Transmitting..." : "Send Message"}</span>
              </button>

              {submitState.type !== "idle" && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`${styles.feedbackBox} ${styles[submitState.type]}`}
                >
                  <div className={styles.feedbackHead}>
                    {submitState.type === "success" ? (
                      <CheckCircle2 size={16} />
                    ) : (
                      <AlertCircle size={16} />
                    )}
                    <span>{submitState.text}</span>
                  </div>
                  {submitState.type === "unconfigured" && (
                    <a
                      href={buildMailtoHref()}
                      className={styles.mailtoFallback}
                    >
                      <Mail size={15} />
                      <span>Compose Pre-filled Email in Mail Client</span>
                    </a>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
