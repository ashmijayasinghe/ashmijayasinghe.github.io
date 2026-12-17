"use client";

import { useState } from "react";
import styles from "./Contact.module.css";

type CopyEmailButtonProps = {
  email: string;
  label: string;
  copiedLabel: string;
  failureLabel: string;
};

export default function CopyEmailButton({ email, label, copiedLabel, failureLabel }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button type="button" className={`${styles.button} ${styles.primary}`} onClick={copyEmail}>
        {status === "copied" ? copiedLabel : label}
      </button>
      <p role="status" className={status === "failed" ? styles.copyError : "sr-only"}>
        {status === "copied" ? copiedLabel : status === "failed" ? failureLabel : ""}
      </p>
    </>
  );
}
