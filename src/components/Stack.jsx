import "./Stack.css";

const previewItems = [
  "JavaScript",
  "React.js",
  "Node.js",
  "Rest API",
  "Supabase",
  "MySQL",
  "Firebase",
  "TensorFlow",
  "Bootstrap",
  "Tailwind CSS",
  "HTML5",
  "CSS3",
  "Vercel",
  "Git",
  "Github",
  "+ more",
];

export default function Stack({ onViewAllStack }) {
  return (
    <section className="stack" aria-labelledby="stack-heading">
      <div className="stack-header">
        <p id="stack-heading" className="section-number stack-label">
          03 — stack
        </p>
        <button type="button" className="section-copy stack-action" onClick={onViewAllStack}>
          view all <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="stack-grid">
        {previewItems.map((item) => (
          <span key={item} className="stack-chip">
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
