"use client";

import { useState } from "react";
import { site } from "@/content/site";

// Adobe Portfolio handled form submissions for you. A static site needs a
// form service instead. Create a free form at https://formspree.io, then put
//   NEXT_PUBLIC_FORMSPREE_ID=yourFormId
// in a file named .env.local (and in your host's environment settings).
// Until then, submitting opens the visitor's email app, addressed to you.
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    if (!FORMSPREE_ID) {
      const subject = encodeURIComponent(`Message from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") return <p className="form-sent">Thank you!</p>;

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label>
        Name *
        <input type="text" name="name" placeholder="Your Name..." required />
      </label>
      <label>
        Email Address *
        <input type="email" name="email" placeholder="Your Email Address..." required />
      </label>
      <label>
        Message *
        <textarea name="message" placeholder="Your Message..." rows={6} required />
      </label>
      <button className="button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Submit"}
      </button>
      {status === "error" && (
        <p className="form-error">
          Something went wrong. You can email me directly at <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}
    </form>
  );
}
