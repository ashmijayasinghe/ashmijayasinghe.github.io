"use client";

import Image from "next/image";
import { Poppins } from "next/font/google";
import { useEffect, useId, useRef, useState } from "react";
import { portfolio, portfolioLabels, type PortfolioProject } from "@/data/portfolio";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";
import styles from "./Projects.module.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
  preload: false,
});

const labels = portfolioLabels;

function hasContent(value: string) {
  const text = value.trim();
  return text !== "" && text !== "TODO";
}

function getScrollEdges(list: HTMLUListElement) {
  const maxScroll = list.scrollWidth - list.clientWidth;
  return {
    overflows: maxScroll > 1,
    start: list.scrollLeft < 2,
    end: maxScroll - list.scrollLeft < 2,
  };
}

function ProjectCard({ project, delay }: { project: PortfolioProject; delay: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const hasScreenshot = hasContent(project.screenshotFilename);
  const widePreview = hasScreenshot && project.screenshotLayout === "landscape";
  const hasRepository = hasContent(project.repoUrl);
  const status = hasContent(project.status) && <span className={styles.badge}>{project.status}</span>;
  const banner = hasScreenshot && (
    <Image
      src={project.screenshotFilename}
      alt={hasRepository ? "" : project.name}
      className={styles.bannerImage}
      fill
      sizes={widePreview ? "(max-width: 64rem) 90vw, 60rem" : "(max-width: 40rem) 90vw, 32rem"}
    />
  );
  const tools = project.tools.filter(hasContent);
  const details = [
    { label: labels.projectRole, value: project.role },
    { label: labels.projectChallenge, value: project.keyChallenge },
    { label: labels.projectLessons, value: project.lessonsLearned },
  ].filter(({ value }) => hasContent(value));
  const links = [
    { label: labels.projectRepo, href: project.repoUrl },
    { label: labels.projectDemo, href: project.demoUrl },
  ].filter(({ href }) => hasContent(href));

  return (
    <Reveal as="li" className={styles.slide} delay={delay} lift>
      <article className={styles.card} data-pointer-card>
        {hasScreenshot ? (
          <Image
            src={project.screenshotFilename}
            alt=""
            className={styles.screenshot}
            fill
            sizes="(max-width: 361px) 72vw, (max-width: 639px) 260px, 280px"
          />
        ) : (
          <span className={styles.coverTitle} aria-hidden="true">
            {project.name}
          </span>
        )}
        {status}

        <div className={styles.overlay}>
          {hasRepository && project.linkCardToRepo && (
            <a
              className={styles.cardLink}
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${labels.projectRepo}: ${project.name}`}
            />
          )}
          <div className={styles.summary}>
            <h3>{project.name}</h3>
            {hasContent(project.problem) && <p>{project.problem}</p>}
          </div>
          <div className={styles.cardFooter}>
            {tools.length > 0 && (
              <ul className={styles.tags}>
                {tools.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            )}
            <button
              ref={trigger}
              type="button"
              className={styles.detailsButton}
              aria-label={`${labels.viewProjectDetails}: ${project.name}`}
              aria-haspopup="dialog"
              onClick={() => dialog.current?.showModal()}
            >
              <span className={styles.arrow} aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>

      <dialog
        ref={dialog}
        className={widePreview ? `${styles.dialog} ${styles.landscapeDialog}` : styles.dialog}
        aria-labelledby={titleId}
        onClose={() => trigger.current?.focus({ preventScroll: true })}
      >
        <form method="dialog">
          <button type="submit" className={styles.close} aria-label={labels.closeProjectDetails}>
            <span aria-hidden="true">&#215;</span>
          </button>
        </form>
        <h3 id={titleId}>{project.name}</h3>
        {hasContent(project.status) && <p className={styles.dialogStatus}>{project.status}</p>}
        {hasScreenshot && (hasRepository ? (
          <a
            className={styles.banner}
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={labels.projectRepo}
          >
            {banner}
          </a>
        ) : (
          <div className={styles.banner}>{banner}</div>
        ))}
        {details.length > 0 && (
          <dl className={styles.details}>
            {details.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {links.length > 0 && (
          <ul className={styles.links}>
            {links.map(({ label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
              </li>
            ))}
          </ul>
        )}
      </dialog>
    </Reveal>
  );
}

export default function Projects() {
  const track = useRef<HTMLUListElement>(null);
  const projects = portfolio.projects.filter(({ name }) => hasContent(name));
  const multiple = projects.length > 1;
  const [edges, setEdges] = useState({ overflows: false, start: true, end: false });

  useEffect(() => {
    const list = track.current;
    if (!list || !multiple) return;

    const observer = new ResizeObserver(() => setEdges(getScrollEdges(list)));
    observer.observe(list);
    return () => observer.disconnect();
  }, [multiple]);

  function move(direction: -1 | 1) {
    const list = track.current;
    if (!list || (direction === -1 ? edges.start : edges.end)) return;

    const first = list.children[0].getBoundingClientRect();
    const second = list.children[1].getBoundingClientRect();
    list.scrollBy({ left: direction * (second.left - first.left) });
  }

  if (projects.length === 0) return null;

  return (
    <section id="projects" aria-labelledby="projects-title" className={`${styles.projects} ${poppins.className}`}>
      <div className={styles.header}>
        {edges.overflows && (
          <button
            type="button"
            className={`${styles.step} ${styles.previous}`}
            aria-label={labels.previousProject}
            aria-controls="project-track"
            aria-disabled={edges.start}
            onClick={() => move(-1)}
          >
            <span className={styles.arrow} aria-hidden="true" />
          </button>
        )}
        <TextReveal as="h2" id="projects-title" className={styles.heading}>{labels.worksHeading}</TextReveal>
        <Reveal as="p" className={styles.subtitle} delay={0.05}>{labels.worksSubtitle}</Reveal>
        {edges.overflows && (
          <button
            type="button"
            className={`${styles.step} ${styles.next}`}
            aria-label={labels.nextProject}
            aria-controls="project-track"
            aria-disabled={edges.end}
            onClick={() => move(1)}
          >
            <span className={styles.arrow} aria-hidden="true" />
          </button>
        )}
      </div>

      <ul
        ref={track}
        id="project-track"
        className={styles.track}
        onScroll={(event) => setEdges(getScrollEdges(event.currentTarget))}
      >
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} delay={(index % 3) * 0.07} />
        ))}
      </ul>
    </section>
  );
}
