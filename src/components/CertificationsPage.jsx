import { useEffect, useState } from "react";
import { certifications, handleCertificationImageError } from "./Certifications";
import "./Certifications.css";

export default function CertificationsPage() {
  const [slideUp, setSlideUp] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setSlideUp(true);
      });
    });
  }, []);

  return (
    <section className={`certifications certifications-page${slideUp ? " slide-up" : ""}`} aria-labelledby="certifications-page-heading">
      <div className="certifications-page-header">
        <div>
          <h1>certifications</h1>
        </div>
      </div>

      <p className="projects-page-description">
        A clean gallery of every certificate and credential, each with a quick summary and issuer details.
      </p>

      <div className="certifications-grid">
        {certifications.map((cert) => (
          <a
            key={cert.title}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="certification-card"
          >
            <div className="certification-line-container" aria-hidden="true" />
            <img
              src={cert.image}
              alt={`${cert.title} certification`}
              className="certification-image"
              onError={(event) => handleCertificationImageError(event, cert.imageFallback)}
            />
            <h3>
              {cert.title}
              <span className="external-icon" aria-hidden="true">↗</span>
            </h3>
            <div className="certification-meta">
              <span>{cert.issuer}</span>
              <span>{cert.year}</span>
            </div>
            <span className="cert-verify">{'< VERIFY >'}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
