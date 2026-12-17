"use client";

import Image from "next/image";
import { useId, useRef } from "react";
import { LuExpand, LuX } from "react-icons/lu";
import { portfolioLabels } from "@/data/portfolio";
import styles from "./Certifications.module.css";

export default function CertificateImage({ src, name }: { src: string; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={`${styles.media} ${styles.imageButton}`}
        aria-label={`${portfolioLabels.enlargeCertificate}: ${name}`}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <Image src={src} alt="" fill unoptimized className={styles.thumbnail} />
        <span className={styles.expand} aria-hidden="true"><LuExpand /></span>
      </button>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby={titleId}
        onClose={() => trigger.current?.focus({ preventScroll: true })}
      >
        <header className={styles.dialogHeader}>
          <h3 id={titleId}>{name}</h3>
          <form method="dialog">
            <button type="submit" className={styles.close} aria-label={portfolioLabels.closeCertificate}>
              <LuX aria-hidden="true" />
            </button>
          </form>
        </header>
        <div className={styles.preview}>
          <Image src={src} alt={name} fill unoptimized className={styles.previewImage} />
        </div>
      </dialog>
    </>
  );
}
