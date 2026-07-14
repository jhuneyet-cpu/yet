import { useEffect, useState } from "react";
import "./Stack.css";

const stackGroups = [
  {
    title: "Front end",
    description: "Interfaces, interaction design, and product experience.",
    items: ["HTML5", "CSS3", "JavaScript", "React", "Bootstrap","Tailwind CSS", "Framer Motion", "Vite", "ESlint", "Styled Components"],
  },
  {
    title: "Back end",
    description: "Rest APIs, System architecture, System Design",
    items: ["Node.js", "Supabase", "Firebase", "REST APIs", "MySQL" ],
  },
  {
    title: "Cloud & tools",
    description: "Deployment, automation, and delivery pipelines.",
    items: ["GitHub Actions", "CI/CD", "Visual Studio", "Teachable Machine", "Figma", "Google Workspace", "Microsoft Office Suit", "Vercel", "Capacitor"],
  },
  {
    title: "AI & data",
    description: "Model workflows, experimentation, and intelligent products.",
    items: ["PyTorch", "TensorFlow", "Codex", "OpenAI", "Cline", "Gemini", "Claude Code"],
  },
];

export default function StackPage() {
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
    <section className={`stack stack-page${slideUp ? " slide-up" : ""}`} aria-labelledby="stack-page-heading">
      <div className="stack-header stack-page-header">
        <div>
          <h1 className="stack-page-title">tech stack</h1>
        </div>
      </div>

      <p className="stack-page-description">
        A practical toolkit for building polished interfaces, scalable services, and AI-enabled products.
      </p>

      <div className="stack-detail-groups" aria-live="polite">
        {stackGroups.map((group) => (
          <div key={group.title} className="stack-detail-group">
            <div className="stack-detail-group-header">
              <h4>{group.title}</h4>
              <p>{group.description}</p>
            </div>

            <div className="stack-detail-group-list">
              {group.items.map((item) => (
                <span key={item} className="stack-chip stack-chip--detail">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}