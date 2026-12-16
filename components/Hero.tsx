import Image from "next/image";
import { Poppins } from "next/font/google";
import { portfolio } from "@/data/portfolio";
import styles from "./Hero.module.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: "800",
  display: "swap",
});

// Positions and type sizes use the reference image's 512 by 302 canvas.
const referenceWidth = 512;
const referenceHeight = 302;
const letterPositions = [
  { x: 112, y: 91, size: 119, rotation: -7 },
  { x: 160, y: 126, size: 85, rotation: -11 },
  { x: 193, y: 86, size: 89, rotation: 36 },
  { x: 260, y: 52, size: 139, rotation: 3, lowercase: true },
  { x: 322, y: 61, size: 76, rotation: 27, lowercase: true },
  { x: 343, y: 116, size: 74, rotation: -10 },
  { x: 392, y: 111, size: 81, rotation: -8 },
  { x: 412, y: 89, size: 85, rotation: 18, lowercase: true },
  { x: 445, y: 116, size: 72, rotation: 7, lowercase: true },
];

export default function Hero() {
  const { heroTitle, name, year } = portfolio;

  return (
    <section
      className={`${styles.hero} ${poppins.className}`}
      aria-labelledby="hero-title"
    >
      <div className={styles.stage}>
        <div className={styles.artwork}>
          <h1 id="hero-title" className={styles.title}>
            <span className="sr-only">{heroTitle}</span>
            <span aria-hidden="true">
              {Array.from(heroTitle, (letter, index) => {
                const position = letterPositions[index];

                return (
                  <span
                    key={`${letter}-${index}`}
                    className={styles.letter}
                    style={{
                      left: `${(position.x / referenceWidth) * 100}%`,
                      top: `${(position.y / referenceHeight) * 100}%`,
                      fontSize: `${(position.size / referenceWidth) * 100}cqw`,
                      rotate: `${position.rotation}deg`,
                    }}
                  >
                    {position.lowercase ? letter.toLowerCase() : letter.toUpperCase()}
                  </span>
                );
              })}
            </span>
          </h1>
          <p className={styles.year}>{year}</p>
          <p className={styles.name}>{name}</p>
        </div>

        <Image
          className={styles.portrait}
          src="/me.png"
          alt={name}
          width={864}
          height={1152}
          preload
        />
      </div>
    </section>
  );
}
