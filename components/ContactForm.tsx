"use client";

import { useState, type FormEvent } from "react";
import { portfolioLabels as labels } from "@/data/portfolio";
import styles from "./Contact.module.css";

const endpoint = "https://api.web3forms.com/submit";

export default function ContactForm({ accessKey }: { accessKey: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const sending = status === "sending";

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    setStatus("sending");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(fields), botcheck: fields.has("botcheck") }),
        signal: AbortSignal.timeout(15000),
      });
      const result: { success?: boolean } = await response.json();

      if (!response.ok || result.success !== true) {
        setStatus("failed");
        return;
      }

      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form className={styles.form} action={endpoint} method="post" onSubmit={sendMessage}>
      <input type="hidden" name="access_key" value={accessKey} />
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />

      <fieldset disabled={sending} className={styles.fields}>
        <div className={styles.nameFields}>
          <label className={styles.field}>
            {labels.contactFirstName}
            <input name="first_name" autoComplete="given-name" required />
          </label>
          <label className={styles.field}>
            {labels.contactLastName}
            <input name="last_name" autoComplete="family-name" required />
          </label>
        </div>
        <label className={styles.field}>
          {labels.contactEmail}
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label className={styles.field}>
          {labels.contactMessage}
          <textarea name="message" rows={4} required />
        </label>
      </fieldset>

      <button type="submit" className={`${styles.button} ${styles.submit}`} disabled={sending} data-magnetic>
        {sending ? labels.contactSending : labels.contactSubmit}
      </button>
      <p role="status" className={styles.formStatus}>
        {status === "sent" ? labels.contactSent : status === "failed" ? labels.contactSendFailed : ""}
      </p>
    </form>
  );
}
