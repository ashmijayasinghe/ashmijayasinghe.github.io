import Image from "next/image";
import { Poppins } from "next/font/google";
import { portfolio, portfolioLabels } from "@/data/portfolio";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";
import styles from "./About.module.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
  preload: false,
});

const sentenceSegmenter = new Intl.Segmenter("en", { granularity: "sentence" });

function isKnown(value: string) {
  return value.trim() !== "" && value.trim() !== "TODO";
}

export default function About() {
  const { about, contact, education, focus, lookingFor, name } = portfolio;
  const latestEducation = education[0];
  const labels = portfolioLabels;
  const [firstSentence, ...remainingSentences] = Array.from(
    sentenceSegmenter.segment(about),
    ({ segment }) => segment.trim(),
  );
  const body = remainingSentences.filter(isKnown).join(" ");
  const facts = [
    {
      label: labels.education,
      value: latestEducation
        ? [latestEducation.qualification, latestEducation.institution].filter(isKnown).join(", ")
        : "",
    },
    { label: labels.focus, value: focus.filter(isKnown).join(" / ") },
    { label: labels.lookingFor, value: lookingFor },
  ].filter(({ value }) => isKnown(value));

  return (
    <section id="about" aria-labelledby="about-title" className={`${styles.about} ${poppins.className}`}>
      <div className={styles.layout}>
        <Reveal className={styles.copy}>
          <TextReveal as="h2" id="about-title" className={styles.title}>{labels.aboutHeading}</TextReveal>
          {firstSentence && isKnown(firstSentence) && <TextReveal as="p" className={styles.lead}>{firstSentence}</TextReveal>}
          {body && <p className={styles.body}>{body}</p>}

          {facts.length > 0 && (
            <dl className={styles.facts}>
              {facts.map(({ label, value }) => (
                <div key={label} className={styles.fact}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className={styles.actions}>
            {isKnown(contact.github) && (
              <a
                className={`${styles.button} ${styles.primary}`}
                data-magnetic
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                {labels.viewProfile}
                <span aria-hidden="true">&#8599;</span>
              </a>
            )}
            <a className={`${styles.button} ${styles.secondary}`} href="#projects" data-magnetic>
              {labels.viewPortfolio}
              <span aria-hidden="true">&#8594;</span>
            </a>
          </div>
        </Reveal>

        <Reveal className={styles.portrait} delay={0.09}>
          <Image
            src="/me.webp"
            alt={isKnown(name) ? name : ""}
            width={864}
            height={1152}
            sizes="(min-width: 52rem) 45vw, 90vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
