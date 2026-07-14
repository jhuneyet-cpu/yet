import "./Certifications.css";


export const certifications = [
  {
    title: "JavaScript Essentials 1",
    issuer: "Cisco",
    year: "2026",
    description: "A complete foundational program covering modern JavaScript syntax, DOM handling, and asynchronous programming.",
    image: "/certifications/cisco.png",
    badge: "Verified",
    link: "https://www.credly.com/badges/63b57648-aaaa-489e-b155-72b134fb2047",
  },
  {
    title: "JavaScript Essentials 2",
    issuer: "Cisco",
    year: "2026",
    description: "Practical data science certificate covering pandas, NumPy, visualization, and model evaluation.",
    image: "/certifications/cisco.png",
    badge: "Certificate",
    link: "https://www.credly.com/badges/63b57648-aaaa-489e-b155-72b134fb2047",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    year: "2026",
    description: "A focused curriculum on semantic HTML, accessibility, and modern markup best practices.",
    image: "/certifications/cisco.png",
    badge: "Complete",
    link: "https://www.credly.com/badges/14177b35-2c21-4ecf-bb94-6295979bcb9b",
  },
  {
    title: "Introduction to Data Science",
    issuer: "Cisco",
    year: "2026",
    description: "A practical certificate focused on React components, hooks, state management, and modern frontend workflows.",
    image: "/certifications/cisco.png",
    badge: "Certificate",
    link: "https://www.credly.com/badges/20ed886b-fa62-47bc-b4d4-391e926149e2",
  },
  {
    title: "HTML Essentials",
    issuer: "Cisco",
    year: "2026",
    description: "A hands-on credential covering responsive layouts, accessible markup, CSS fundamentals, and adaptive interfaces.",
    image: "/certifications/cisco.png",
    badge: "Complete",
    link: "https://www.credly.com/badges/c4f96e04-d982-45a1-bd00-8852038195e6",
  },
];

export const handleCertificationImageError = (event, fallbackImage) => {
  if (!fallbackImage || event.currentTarget.src.includes(fallbackImage)) return;
  event.currentTarget.src = fallbackImage;
};

export default function Certifications({ onViewAllCertificates }) {
  return (
    <section className="certifications" aria-label="Certifications">
      <div className="section-heading certifications-heading">
        <p className="section-number">04 — certificates</p>
        <button type="button" className="section-copy" onClick={onViewAllCertificates}>
           credentials <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="certifications-grid">
        {certifications.slice(0, 3).map((cert) => (
          <div key={cert.title} className="certification-card">
            <div className="cert-logo">
              <img
                src={cert.image}
                alt={`${cert.title} certification`}
                onError={(event) => handleCertificationImageError(event, cert.imageFallback)}
              />
            </div>
            <h3 className="cert-title">{cert.title}</h3>
            <p className="cert-issuer">{cert.issuer}</p>
            <a href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-verify">
              &lt; VERIFY &gt;
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
