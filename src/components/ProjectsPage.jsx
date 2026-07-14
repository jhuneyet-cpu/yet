import { useEffect, useState } from "react";
import "./Projects.css";

const projects = [
  {
    title: "The Birrels Boracay",
    description:
      "Drop in a second project here with a short summary, stack, and a link to the live version or repo.",
    stack: ["React", "Node", "Firebase"],
    featured: false,
    link: "#",
  },
  {
    title: "Linya",
    description:
      "A machine learning-powered mobile application that classifies abaca fiber quality from images for faster and more accurate grading.",
    stack: ["React", "Node", "Capacitor", "TensorFlow Lite", "SQLite"],
    featured: true,
    funded: true,
    link: "#",
  },
  {
    title: "Portfolio Redesign",
    description:
      "A custom portfolio website built with modern animations, responsive layout, and optimized performance for showcasing work.",
    stack: ["React", "Vite", "CSS"],
    featured: false,
    link: "#",
  },
];

export default function ProjectsPage() {
  const [slideUp, setSlideUp] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    // Trigger slide-up animation on mount
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setSlideUp(true);
      });
    });
  }, []);

  return (
    <section className={`projects projects--page${slideUp ? " slide-up" : ""}`} id="all-projects-page">
      <div className="projects-page">
        <div className="projects-page-header">
          <div>
            <h1>projects</h1>
          </div>
        </div>

        <p className="projects-page-description">
          Every project is collected here in one clean view. Browse the full work overview with title, summary, and stack details.
        </p>

        <div className="projects-grid projects-grid--full">
          {projects.map((project) => (
            <article
              className={`project-card${project.featured ? " featured" : ""} project-card--full`}
              key={project.title}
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

              <h3>{project.title}</h3>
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
          ))}
        </div>
      </div>
    </section>
  );
}
