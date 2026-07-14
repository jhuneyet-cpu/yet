import "./Experience.css";

const experiences = [
  {
    period: "2026",
    role: "Web Developer Intern",
    company: "Department of Information and Communication Technology",
  },
  {
    period: "2025",
    role: "Lead Developer",
    company: "AGRIBITS",
  },
  {
    period: "2025",
    role: "Programmer",
    company: "Thesis Project",
  },
  {
    period: "2024",
    role: "Freelance Web Developer",
    company: "Self-Employed",
  },
];

export default function Experience({ onViewFullHistory }) {
  return (
    <section className="experience" id="experience">
      <div className="section-heading experience-heading">
        <div>
          <p className="section-number">02 — experience</p>
        </div>

        <button type="button" className="experience-link" onClick={onViewFullHistory}>
          full history <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="experience-table-wrap">
        <table className="experience-table">
          <tbody>
            {experiences.map((item) => (
              <tr key={`${item.period}-${item.role}-${item.company}`}>
                <td className="experience-year">{item.period}</td>
                <td className="experience-role">{item.role}</td>
                <td className="experience-company">{item.company}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
