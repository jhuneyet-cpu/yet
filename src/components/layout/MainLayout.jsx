import { useEffect, useRef, useState } from "react";
import Sidebar from "./Sidebar";
import Hero from "../Hero";
import Stats from "../Stats";
import Projects from "../Projects";
import ProjectsPage from "../ProjectsPage";
import Experience from "../Experience";
import ExperiencePage from "../ExperiencePage";
import Stack from "../Stack";
import StackPage from "../StackPage";
import Certifications from "../Certifications";
import CertificationsPage from "../CertificationsPage";
import Gallery from "../Gallery";

import "./MainLayout.css";

export default function MainLayout() {
  const redirectDelay = 700;
  const [page, setPage] = useState(() => {
    if (window.location.hash === "#projects-page") return "projects";
    if (window.location.hash === "#full-history-page") return "experience";
    if (window.location.hash === "#stack-page") return "stack";
    if (window.location.hash === "#certifications-page") return "certifications";
    return "home";
  });
  const [isAnimating, setIsAnimating] = useState(false);
  const [revealRadius, setRevealRadius] = useState(0);
  const [revealBg, setRevealBg] = useState("#ffffff");
  const [buttonPos, setButtonPos] = useState({ x: 0, y: 0 });
  const [isDark, setIsDark] = useState(() => {
    try {
      const stored = localStorage.getItem("theme");
      if (stored) return stored === "dark";
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });
  const themeButtonRef = useRef(null);
  const redirectTimeoutRef = useRef(null);
  const pendingRedirectHashRef = useRef(null);
  const themeAnimationFrameRef = useRef(null);
  const isThemeAnimatingRef = useRef(false);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.body.classList.toggle("dark-theme", isDark);
    }
    try {
      window.localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // ignore localStorage failures
    }
  }, [isDark]);

  const handleThemeToggle = (toggleElement) => {
    if (isThemeAnimatingRef.current) return;

    const el = toggleElement || themeButtonRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Calculate the diagonal radius to cover the entire viewport
    const maxX = Math.max(centerX, window.innerWidth - centerX);
    const maxY = Math.max(centerY, window.innerHeight - centerY);
    const radius = Math.sqrt(maxX * maxX + maxY * maxY);
    const oldThemeBg = isDark ? "#0c0c0f" : "#ffffff";

    setButtonPos({ x: centerX, y: centerY });
    setRevealBg(oldThemeBg);
    setRevealRadius(0);
    setIsAnimating(true);
    isThemeAnimatingRef.current = true;

    // Swap theme immediately so the hole reveals the new theme underneath.
    setIsDark((v) => !v);

    const startTime = window.performance.now();
    const duration = 900;

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const animate = () => {
      const elapsed = window.performance.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = easeOutCubic(progress);
      setRevealRadius(easeProgress * radius);

      if (progress < 1) {
        themeAnimationFrameRef.current = requestAnimationFrame(animate);
      } else {
        setIsAnimating(false);
        setRevealRadius(0);
        themeAnimationFrameRef.current = null;
        isThemeAnimatingRef.current = false;
      }
    };

    animate();
  };

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#projects-page") setPage("projects");
      else if (window.location.hash === "#full-history-page") setPage("experience");
      else if (window.location.hash === "#stack-page") setPage("stack");
      else if (window.location.hash === "#certifications-page") setPage("certifications");
      else setPage("home");
    };

    window.addEventListener("hashchange", handleHashChange);
    handleHashChange();
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.clearTimeout(redirectTimeoutRef.current);
      if (themeAnimationFrameRef.current) {
        cancelAnimationFrame(themeAnimationFrameRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (page !== "home" || window.location.hash !== "#gallery") return;

    requestAnimationFrame(() => {
      document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
    });
  }, [page]);

  const redirectToHash = (hash) => {
    if (pendingRedirectHashRef.current === hash || window.location.hash === hash) return;

    window.clearTimeout(redirectTimeoutRef.current);
    pendingRedirectHashRef.current = hash;
    redirectTimeoutRef.current = window.setTimeout(() => {
      window.location.hash = hash;
      pendingRedirectHashRef.current = null;
    }, redirectDelay);
  };

  const showProjectsPage = () => {
    redirectToHash("#projects-page");
  };

  const showExperiencePage = () => {
    redirectToHash("#full-history-page");
  };

  const showStackPage = () => {
    redirectToHash("#stack-page");
  };

  const showCertificationsPage = () => {
    redirectToHash("#certifications-page");
  };

  const showHomePage = () => {
    redirectToHash("#");
  };

  return (
    <div className="layout">
      {isAnimating && (
        <div
          className="circular-reveal"
          style={{
            "--reveal-x": `${buttonPos.x}px`,
            "--reveal-y": `${buttonPos.y}px`,
            "--reveal-radius": `${revealRadius}px`,
            "--reveal-bg": revealBg,
          }}
          aria-hidden="true"
        />
      )}
      <Sidebar 
        isDark={isDark} 
        themeButtonRef={themeButtonRef} 
        onThemeToggle={handleThemeToggle} 
        onNavigate={redirectToHash}
      />

      <main className="main" id="home">
        {page === "projects" ? (
          <ProjectsPage onBack={showHomePage} />
        ) : page === "experience" ? (
          <ExperiencePage />
        ) : page === "stack" ? (
          <StackPage />
        ) : page === "certifications" ? (
          <CertificationsPage />
        ) : (
          <>
            <Hero />
            <Stats />
            <Projects onViewAllProjects={showProjectsPage} onViewFullHistory={showExperiencePage} />
            <Experience onViewFullHistory={showExperiencePage} />
            <Stack onViewAllStack={showStackPage} />
            <Certifications onViewAllCertificates={showCertificationsPage} />
            <Gallery />
          </>
        )}
      </main>
    </div>
  );
}
