import { useState, useCallback } from "react";
import "./Projects.css";
import projectImage from "../assets/images/cisco.png";

const projects = [
  {
    title: "The Birrels Boracay",
    description:
      "A polished hospitality experience with a refined booking flow and responsive UI.",
    stack: ["React", "Node", "Firebase"],
    featured: false,
    image: projectImage,
    link: "#",
  },
  {
    title: "Linya",
    description:
      "A mobile app that classifies abaca fiber quality from photos to speed up grading.",
    stack: ["React", "Node", "Capacitor", "TensorFlow Lite", "SQLite"],
    featured: true,
    funded: true,
    image: projectImage,
    link: "#",
  },
  {
    title: "Portfolio Redesign",
    description:
      "A modern portfolio with subtle motion, responsive layout, and polished presentation.",
    stack: ["React", "Vite", "CSS"],
    featured: false,
    image: projectImage,
    link: "#",
  },
];

export default function Projects({ onViewAllProjects, onViewFullHistory }) {
  const [cards, setCards] = useState(projects);
  const [isLocked, setIsLocked] = useState(false);

  const handleCycle = useCallback((clickedIndex) => {
    if (clickedIndex === 1 || isLocked) return;

    setIsLocked(true);

    if (clickedIndex === 0) {
      setCards(([left, center, right]) => [center, left, right]);
    } else {
      setCards(([left, center, right]) => [left, right, center]);
    }

    setTimeout(() => {
      setIsLocked(false);
    }, 600);
  }, [isLocked]);

  return (
    <section className="projects" id="projects">
      <div className="section-heading">
        <p className="section-number">01— projects</p>
        <button type="button" className="section-copy" onClick={onViewAllProjects}>
          all projects <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="projects-grid">
        {cards.map((project, index) => {
          const positionClass =
            index === 0 ? "left" : index === 1 ? "center" : "right";

          return (
            <article
              className={`project-card ${positionClass}${project.featured ? " featured" : ""}`}
              key={project.title}
              onClick={() => handleCycle(index)}
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  handleCycle(index);
                }
              }}
            >
              <div className="project-card__meta">
                <span className="project-label">built</span>
                <div className="project-badges">
                  {project.featured && <span className="project-chip">featured</span>}
                  {project.funded && (
                    <span className="project-chip project-chip--funded" title="Funded project">
                      <span aria-hidden="true">◉</span> funded
                    </span>
                  )}
                </div>
              </div>

              <div className="project-title-row">
                <img src={project.image} alt="" className="project-title-image" />
                <h3>{project.title}</h3>
              </div>
              <p>{project.description}</p>

              <ul className="project-tags">
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <a className="project-link" href={project.link}>
                view project ↗
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
