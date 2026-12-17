"use client";

import { useState } from "react";

import { site } from "@/content/site";

type SubmissionState = { kind: "idle" } | { kind: "ready" };

function emailHref(formData: FormData): string {
  const department = String(formData.get("department") ?? "General");
  const subject = encodeURIComponent(`Seljan inquiry — ${department}`);
  const body = encodeURIComponent(
    [
      `Name: ${String(formData.get("name") ?? "").trim()}`,
      `Company: ${String(formData.get("company") ?? "").trim()}`,
      `Email: ${String(formData.get("email") ?? "").trim()}`,
      `Phone: ${String(formData.get("phone") ?? "").trim()}`,
      `Department: ${department}`,
      "",
      String(formData.get("message") ?? "").trim()
    ].join("\n")
  );
  return `mailto:${site.contact.email}?subject=${subject}&body=${body}`;
}

export function ContactForm() {
  const [submission, setSubmission] = useState<SubmissionState>({ kind: "idle" });

  return (
    <form
      className="contact-form"
      id="contact-form"
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        if (!form.reportValidity()) return;
        window.location.href = emailHref(new FormData(form));
        setSubmission({ kind: "ready" });
      }}
    >
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" autoComplete="name" maxLength={100} required />
        </div>
        <div className="form-field">
          <label htmlFor="company">Company</label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={150}
          />
        </div>
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
        </div>
        <div className="form-field full">
          <label htmlFor="department">Department</label>
          <select id="department" name="department">
            <option value="Metals">Metals manufacturing</option>
            <option value="Plastics">Plastics manufacturing</option>
            <option value="Tooling">Tool &amp; die</option>
            <option value="General">General inquiry</option>
          </select>
        </div>
        <div className="form-field full">
          <label htmlFor="message">Project details</label>
          <textarea
            id="message"
            name="message"
            placeholder="Part type, materials, volume, drawings available..."
            maxLength={10_000}
            required
          />
        </div>
      </div>
      <div className="cta-row">
        <button className="btn btn-primary" type="submit">
          Send inquiry
        </button>
      </div>
      <p className="form-note" aria-live="polite">
        {submission.kind === "ready"
          ? `Your email app should open with a message to ${site.contact.email}.`
          : `This opens an email to ${site.contact.email}. Or call ${site.contact.phone}.`}
      </p>
    </form>
  );
}
