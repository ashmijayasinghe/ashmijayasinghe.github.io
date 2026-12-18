import { Poppins } from "next/font/google";
import { LuAward } from "react-icons/lu";
import { portfolioLabels, visibleCertifications } from "@/data/portfolio";
import CertificateImage from "./CertificateImage";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";
import styles from "./Certifications.module.css";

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

export default function Certifications() {
  if (visibleCertifications.length === 0) return null;

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className={`${styles.section} ${poppins.className}`}
    >
      <div className={styles.container}>
        <TextReveal as="h2" id="certifications-title" className={styles.heading}>
          {portfolioLabels.certifications}
        </TextReveal>

        <ul className={styles.grid}>
          {visibleCertifications.map((certificate, index) => {
            const { name } = certificate;
            const issuer = known(certificate.issuer);
            const date = known(certificate.date);
            const link = known(certificate.link);
            const image = known(certificate.image);

            return (
              <Reveal as="li" key={`${name}-${issuer}-${date}`} className={styles.card} delay={(index % 3) * 0.065} lift tilt>
                {image ? (
                  <CertificateImage src={image} name={name} />
                ) : (
                  <div className={`${styles.media} ${styles.placeholder}`} aria-hidden="true">
                    <LuAward />
                  </div>
                )}
                <div className={styles.details}>
                  <h3>{name}</h3>
                  {issuer && <p>{issuer}</p>}
                  {date && <p>{date}</p>}
                  {link && (
                    <a className={styles.link} href={link} target="_blank" rel="noopener noreferrer">
                      {portfolioLabels.viewCertificate} <span aria-hidden="true">&#8599;</span>
                    </a>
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
