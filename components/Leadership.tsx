import Image from "next/image";
import { Poppins } from "next/font/google";
import { LuUsers } from "react-icons/lu";
import { portfolioLabels, visibleLeadership } from "@/data/portfolio";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";
import styles from "./Leadership.module.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
  preload: false,
});

function known(value?: string) {
  const text = value?.trim();
  return text && text !== "TODO" ? text : undefined;
}

export default function Leadership() {
  if (visibleLeadership.length === 0) return null;

  return (
    <section
      id="leadership"
      aria-labelledby="leadership-title"
      className={`${styles.section} ${poppins.className}`}
    >
      <div className={styles.container}>
        <TextReveal as="h2" id="leadership-title" className={styles.heading}>
          {portfolioLabels.leadershipHeading}
        </TextReveal>

        <ul className={styles.cards}>
          {visibleLeadership.map((entry, index) => {
            const organization = known(entry.organization);
            const period = known(entry.period);
            const description = known(entry.description);
            const photo = known(entry.photo);
            const skills = entry.skills?.map(known).filter((skill) => skill !== undefined) ?? [];

            return (
              <Reveal
                as="li"
                key={`${entry.role}-${organization ?? ""}`}
                className={styles.card}
                delay={(index % 3) * 0.065}
                lift
              >
                <div className={styles.media}>
                  {photo ? (
                    <Image
                      src={photo}
                      alt={known(entry.photoAlt) ?? ""}
                      fill
                      sizes="(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw"
                      className={styles.photo}
                    />
                  ) : (
                    <LuUsers className={styles.icon} aria-hidden="true" />
                  )}
                </div>
                <div className={styles.content}>
                  <h3>{entry.role}</h3>
                  {organization && <p className={styles.organization}>{organization}</p>}
                  {period && <p className={styles.period}>{period}</p>}
                  {description && <p className={styles.description}>{description}</p>}
                  {skills.length > 0 && (
                    <ul className={styles.tags}>
                      {skills.map((skill) => <li key={skill}>{skill}</li>)}
                    </ul>
                  )}
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
