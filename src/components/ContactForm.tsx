"use client";

import { useState, type FormEvent } from "react";

type FormStatus = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          subject: formData.get("subject"),
          message: formData.get("message"),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.error ?? "Failed to send message.");
        setStatus("error");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setErrorMessage("Failed to send message. Please try again or email us directly.");
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 md:p-8 rounded-3xl bg-warm-white border-2 border-cream-dark shadow-sm"
    >
      <h3 className="font-display text-xl font-bold text-forest mb-6">
        Send Us a Message
      </h3>

      {status === "success" ? (
        <div className="rounded-2xl bg-sage-light/50 border border-sage/40 p-6 text-center">
          <p className="font-display text-lg font-bold text-forest mb-2">
            Message sent!
          </p>
          <p className="text-earth-light text-sm mb-4">
            Thank you for getting in touch. We&apos;ll reply to your email as soon as we can.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="text-honey-dark font-semibold text-sm hover:text-honey transition-colors"
          >
            Send another message
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-forest mb-1.5">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                disabled={status === "sending"}
                className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-cream/50 text-earth focus:outline-none focus:ring-2 focus:ring-honey/50 focus:border-honey transition-colors disabled:opacity-60"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-forest mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                disabled={status === "sending"}
                className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-cream/50 text-earth focus:outline-none focus:ring-2 focus:ring-honey/50 focus:border-honey transition-colors disabled:opacity-60"
                placeholder="you@example.com"
              />
            </div>
          </div>
          <div>
            <label htmlFor="subject" className="block text-sm font-semibold text-forest mb-1.5">
              I&apos;m interested in...
            </label>
            <select
              id="subject"
              name="subject"
              disabled={status === "sending"}
              className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-cream/50 text-earth focus:outline-none focus:ring-2 focus:ring-honey/50 focus:border-honey transition-colors disabled:opacity-60"
            >
              <option value="family-day">SEN Family Day</option>
              <option value="sports-club">After-School Sports Club</option>
              <option value="birthday">SEN Birthday Party</option>
              <option value="other-event">Other SEN Event</option>
              <option value="partnership">Partnership Enquiry</option>
              <option value="general">General Enquiry</option>
            </select>
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-forest mb-1.5">
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              disabled={status === "sending"}
              className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-cream/50 text-earth focus:outline-none focus:ring-2 focus:ring-honey/50 focus:border-honey transition-colors resize-none disabled:opacity-60"
              placeholder="Tell us about your event or enquiry..."
            />
          </div>

          {status === "error" && (
            <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
              {errorMessage}{" "}
              <a
                href="mailto:contact@ambitiousbees.co.uk"
                className="font-semibold underline hover:text-red-900"
              >
                Email us directly
              </a>
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full py-4 rounded-xl bg-honey text-forest font-display font-bold text-lg hover:bg-honey-dark hover:text-warm-white transition-colors shadow-md shadow-honey/20 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>
          <p className="text-xs text-earth-light/70 text-center">
            Messages are sent to contact@ambitiousbees.co.uk. We&apos;ll get back to you
            within 48 hours.
          </p>
        </div>
      )}
    </form>
  );
}
