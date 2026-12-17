import { Poppins } from "next/font/google";
import { portfolio, portfolioLabels } from "@/data/portfolio";
import CopyEmailButton from "./CopyEmailButton";
import Reveal from "./Reveal";
import styles from "./Contact.module.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
  preload: false,
});

const contactLinks = [
  {
    label: portfolioLabels.contactEmail,
    href: `mailto:${portfolio.contact.email}`,
    detail: portfolio.contact.email,
    icon: "M3 5h18v14H3zM3 6l9 7 9-7",
  },
  {
    label: portfolioLabels.contactLinkedIn,
    href: portfolio.contact.linkedin,
    external: true,
    icon: "M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm3 7v7m0-10h.01M11 17v-7m0 2a3 3 0 0 1 6 0v5",
  },
  {
    label: portfolioLabels.contactGitHub,
    href: portfolio.contact.github,
    external: true,
    icon: "M9 19c-3 1-3-1-4-1m8 4v-3.2a2.7 2.7 0 0 0-.7-2.1c2.3-.3 4.7-1.1 4.7-5.2a4 4 0 0 0-1.1-2.8 4 4 0 0 0-.1-2.8s-.9-.3-2.9 1.1a10 10 0 0 0-5.2 0C5.7 5.6 4.8 5.9 4.8 5.9a4 4 0 0 0-.1 2.8 4 4 0 0 0-1.1 2.8c0 4.1 2.4 4.9 4.7 5.2a2.7 2.7 0 0 0-.7 2.1V22",
  },
];

export default function Contact() {
  const { email, resumeUrl } = portfolio.contact;
  const resume = resumeUrl.trim();

  return (
    <section id="contact" aria-labelledby="contact-title" className={`${styles.section} ${poppins.className}`}>
      <div className={styles.container}>
        <Reveal as="h2" id="contact-title" className={styles.heading}>{portfolioLabels.contactHeading}</Reveal>
        <Reveal as="p" className={styles.intro} delay={0.05}>{portfolioLabels.contactIntro}</Reveal>

        <ul className={styles.cards}>
          {contactLinks.map(({ label, href, detail, external, icon }, index) => {
            const cardLabel = (
              <>
                <svg
                  className={styles.icon}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.45"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={icon} />
                </svg>
                <span className={styles.label}>{label}</span>
              </>
            );

            return (
              <Reveal as="li" key={label} delay={index * 0.07} lift>
                {detail ? (
                  <div className={styles.card}>
                    {cardLabel}
                    <div className={styles.addressRow}>
                      <a className={`${styles.detail} ${styles.emailLink}`} href={href} aria-label={`${label}: ${detail}`}>
                        {detail}
                      </a>
                      <CopyEmailButton
                        email={email}
                        label={portfolioLabels.copyEmail}
                        copiedLabel={portfolioLabels.emailCopied}
                        failureLabel={portfolioLabels.copyEmailFailed}
                      />
                    </div>
                  </div>
                ) : (
                  <a
                    className={styles.card}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                  >
                    {cardLabel}
                  </a>
                )}
              </Reveal>
            );
          })}
        </ul>

        {resume && resume !== "TODO" && (
          <div className={styles.actions}>
              <a className={styles.button} href={resume} target="_blank" rel="noopener noreferrer">
                {portfolioLabels.viewResume}
              </a>
              <a className={styles.button} href={resume} download>
                {portfolioLabels.downloadResume}
              </a>
          </div>
        )}
      </div>
    </section>
  );
}

export function ContactFooter() {
  return (
    <footer className={`${styles.footer} ${poppins.className}`}>
      <p>&copy; {new Date().getUTCFullYear()} {portfolio.name}</p>
    </footer>
  );
}
