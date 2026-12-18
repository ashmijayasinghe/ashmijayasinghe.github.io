import Image from "next/image";
import { Poppins } from "next/font/google";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { LuMail } from "react-icons/lu";
import { portfolio, portfolioLabels as labels } from "@/data/portfolio";
import ColomboClock from "./ColomboClock";
import ContactForm from "./ContactForm";
import CopyEmailButton from "./CopyEmailButton";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";
import styles from "./Contact.module.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
  preload: false,
});

export default function Contact() {
  const { email, github, linkedin, resumeUrl, web3formsKey } = portfolio.contact;
  const resume = resumeUrl.trim();
  const accessKey = web3formsKey.trim();

  return (
    <section id="contact" aria-labelledby="contact-title" className={`${styles.section} ${poppins.className}`}>
      <div className={styles.container}>
        <div className={styles.content}>
          <TextReveal as="h2" id="contact-title" className={styles.heading}>{labels.contactHeading}</TextReveal>
          <Reveal as="p" className={styles.intro} delay={0.05}>{labels.contactIntro}</Reveal>

          <ul className={styles.links}>
            <Reveal as="li" className={styles.email} delay={0.08} lift>
              <div className={styles.addressRow}>
                <a className={styles.link} href={`mailto:${email}`} aria-label={`${labels.contactEmail}: ${email}`}>
                  <LuMail aria-hidden="true" />
                  <span>{email}</span>
                </a>
                <CopyEmailButton
                  email={email}
                  label={labels.copyEmail}
                  copiedLabel={labels.emailCopied}
                  failureLabel={labels.copyEmailFailed}
                />
              </div>
            </Reveal>
            <Reveal as="li" delay={0.13} lift>
              <a className={styles.link} href={linkedin} target="_blank" rel="noopener noreferrer" data-magnetic>
                <FaLinkedinIn aria-hidden="true" />
                {labels.contactLinkedIn}
              </a>
            </Reveal>
            <Reveal as="li" delay={0.18} lift>
              <a className={styles.link} href={github} target="_blank" rel="noopener noreferrer" data-magnetic>
                <FaGithub aria-hidden="true" />
                {labels.contactGitHub}
              </a>
            </Reveal>
          </ul>

          {resume && resume !== "TODO" && (
            <Reveal className={styles.actions} delay={0.12}>
              <a className={styles.button} href={resume} target="_blank" rel="noopener noreferrer" data-magnetic>
                {labels.viewResume}
              </a>
              <a className={styles.button} href={resume} download data-magnetic>
                {labels.downloadResume}
              </a>
            </Reveal>
          )}

          {accessKey && accessKey !== "TODO" && (
            <Reveal delay={0.12}>
              <ContactForm accessKey={accessKey} />
            </Reveal>
          )}
        </div>

        <Reveal className={styles.photo} delay={0.08}>
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet="/contact-still.png" />
            <Image src="/contact.gif" alt="" width={480} height={360} className="rounded-xl" unoptimized />
          </picture>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactFooter() {
  return (
    <footer className={`${styles.footer} ${poppins.className}`}>
      <p>&copy; {new Date().getUTCFullYear()} {portfolio.name}</p>
      <p className={styles.location}>{labels.footerLocation}<ColomboClock /></p>
    </footer>
  );
}
