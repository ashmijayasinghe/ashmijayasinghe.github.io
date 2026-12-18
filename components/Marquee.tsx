import { Poppins } from "next/font/google";
import { portfolioLabels } from "@/data/portfolio";
import styles from "./Marquee.module.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
  preload: false,
});

export default function Marquee() {
  const text = portfolioLabels.marquee;

  return (
    <div className={`${styles.strip} ${poppins.className}`}>
      <p className={styles.staticText}>{text}</p>
      <div className={styles.track} aria-hidden="true">
        {[0, 1].map((group) => (
          <div key={group} className={styles.group}>
            <span>{text}</span>
            <span>{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
