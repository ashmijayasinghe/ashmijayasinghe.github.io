import { Poppins } from "next/font/google";
import { portfolio, portfolioLabels, type PortfolioSkillGroup } from "@/data/portfolio";
import styles from "./Skills.module.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
  preload: false,
});

const iconPaths: Record<PortfolioSkillGroup["id"], string> = {
  analysis: "M9 5H6a2 2 0 0 0-2 2v13h12v-3M9 3h5v4H9zM8 11h4M8 15h3m2-1a4 4 0 1 0 8 0 4 4 0 1 0-8 0m7 3 2 2",
  modelling: "M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4m-6 4v-4h12v4",
  programming: "m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18",
  web: "M3 5h18v14H3zM3 9h18m-14 4h4v3H7zM14 13h3m-3 3h3",
  "soft-skills": "M3 4h14v10H9l-4 3v-3H3zM20 8h2v11h-2v3l-4-3h-5v-2M7 8h6m-6 3h4",
  learning: "M12 6c-3-3-7-3-9-2v14c3-1 6 0 9 2 3-2 6-3 9-2V4c-2-1-6-1-9 2zm0 0v14M6 8l3 1m-3 3 3 1m6-4 3-1m-3 5 3-1",
};

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className={`${styles.section} ${poppins.className}`}
    >
      <svg
        className={styles.waves}
        viewBox="0 0 1400 420"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path d="M-20 142C220 36 370 236 626 161S1067 41 1420 151" />
        <path d="M-20 202C238 101 413 269 640 213S1092 108 1420 194" />
        <path d="M-20 317C236 316 384 175 665 241S1119 338 1420 233" />
      </svg>

      <div className={styles.container}>
        <h2 id="skills-title" className={styles.heading}>{portfolioLabels.skillsHeading}</h2>

        <ul className={styles.grid}>
          {portfolio.skills.map(({ id, title, description, tags }) => (
            <li key={id} className={styles.card}>
              <svg
                className={styles.icon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={iconPaths[id]} />
              </svg>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul className={styles.tags}>
                {tags.map((tag) => (
                  typeof tag === "string" ? (
                    <li key={tag}>{tag}</li>
                  ) : (
                    <li key={tag.name} className={styles.learningTag}>
                      {tag.name}{" "}
                      <span className={styles.learningLabel}>{portfolioLabels.skillLearning}</span>
                    </li>
                  )
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
