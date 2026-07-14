import { useEffect, useState } from "react";
import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import "./Experience.css";

const experienceHistory = [
  {
    period: "2025",
    role: "Lead AI Engineer",
    company: "Standard Chartered",
    details:
      "Led the design and deployment of generative AI products with cross-functional teams, ensuring secure and scalable enterprise delivery.",
  },
  {
    period: "2025",
    role: "AI Ops Engineer",
    company: "CoE for GenAI · Cambridge",
    details:
      "Built CI/CD infrastructure and automated model operations for production-ready generative AI services.",
  },
  {
    period: "2024",
    role: "Senior Full-Stack Developer",
    company: "Core Technology · Cambridge",
    details:
      "Delivered high-performance web applications and integrations across analytics, payments, and dashboard systems.",
  },
  {
    period: "2022",
    role: "Software Engineering Lead",
    company: "PocketDevs",
    details:
      "Managed engineering teams, shipping mobile and web products and improving delivery cadence with polished technical processes.",
  },
];

export default function ExperiencePage() {
  const [activeTimelineIndex, setActiveTimelineIndex] = useState(0);
  const [slideUp, setSlideUp] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setSlideUp(true);
      });
    });
  }, []);

  useEffect(() => {
    const updateActiveItem = () => {
      const items = Array.from(document.querySelectorAll(".experience-timeline-item"));
      if (!items.length) return;

      const viewportOffset = window.innerHeight * 0.35;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      items.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const distance = Math.abs(rect.top - viewportOffset);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveTimelineIndex(closestIndex);
    };

    updateActiveItem();
    window.addEventListener("scroll", updateActiveItem, { passive: true });
    window.addEventListener("resize", updateActiveItem);

    return () => {
      window.removeEventListener("scroll", updateActiveItem);
      window.removeEventListener("resize", updateActiveItem);
    };
  }, []);

  return (
    <section className={`experience experience--page${slideUp ? " slide-up" : ""}`} id="full-history-page">
      <div className="experience-page">
        <div className="experience-page-header">
          <div>
            <h1>experience</h1>
          </div>
        </div>

        <p className="experience-page-description">
          Explore the complete career timeline below. Each role is presented in order with the key responsibilities and outcomes for a clear, vertical reading flow.
        </p>

        <VerticalTimeline lineColor="var(--divider)">
          {experienceHistory.map((item, index) => (
            <VerticalTimelineElement
              key={`${item.period}-${item.role}-${item.company}`}
              className={`experience-timeline-item ${activeTimelineIndex === index ? "is-active" : ""}`}
              date={item.period}
              iconClassName="experience-timeline-icon"
              iconStyle={{ background: "var(--text)", color: "var(--bg)" }}
              contentStyle={{ background: "var(--panel)", color: "var(--text)", border: "1px solid var(--divider)" }}
              contentArrowStyle={{ borderRight: "7px solid var(--divider)" }}
              icon={<span />}
            >
              <h3 className="vertical-timeline-element-title">{item.role}</h3>
              <h4 className="vertical-timeline-element-subtitle">{item.company}</h4>
              <p>{item.details}</p>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
      </div>
    </section>
  );
}
