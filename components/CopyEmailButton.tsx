"use client";

import { useEffect, useRef, useState } from "react";
import { LuCheck, LuCopy } from "react-icons/lu";
import styles from "./Contact.module.css";

type CopyEmailButtonProps = {
  email: string;
  label: string;
  copiedLabel: string;
  failureLabel: string;
};

export default function CopyEmailButton({ email, label, copiedLabel, failureLabel }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(reset.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      clearTimeout(reset.current);
      setStatus("copied");
      reset.current = setTimeout(() => setStatus("idle"), 2000);
    } catch {
      clearTimeout(reset.current);
      setStatus("failed");
    }
  }

  return (
    <>
      <button type="button" className={styles.copyButton} aria-label={label} onClick={copyEmail}>
        {status === "copied" ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}
      </button>
      <span role="status" className={status === "failed" ? styles.copyError : "sr-only"}>
        {status === "copied" ? copiedLabel : status === "failed" ? failureLabel : ""}
      </span>
    </>
  );
}
