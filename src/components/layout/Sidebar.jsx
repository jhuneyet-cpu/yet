import { useEffect, useMemo, useState } from "react";
import "./Sidebar.css";

export default function Sidebar({ isDark, themeButtonRef, onThemeToggle, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [step, setStep] = useState("ask");
  const [question, setQuestion] = useState("");
  const [visibleLineIndex, setVisibleLineIndex] = useState(-1);
  const [finalFade, setFinalFade] = useState(false);
  const [browserData, setBrowserData] = useState({
    ip: "Unavailable",
    location: "Unavailable",
    isp: "Unavailable",
    coordinates: "Unavailable",
    device: "Unavailable",
    cpu: "Unavailable",
    memory: "Unavailable",
    browser: "Unavailable",
    language: "Unavailable",
    timezone: "Unavailable",
    connection: "Unavailable",
    time: "Unavailable",
  });

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        setIsOpen(false);
      }
    };

    if (typeof document !== "undefined") {
      document.body.style.overflow = isMenuOpen || isOpen ? "hidden" : "";
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      if (typeof document !== "undefined") {
        document.body.style.overflow = "";
        document.removeEventListener("keydown", handleEscape);
      }
    };
  }, [isMenuOpen, isOpen]);

  const handleThemeToggle = (targetDark, toggleElement) => {
    if (!toggleElement || targetDark === isDark) return;
    onThemeToggle(toggleElement);
  };

  const collectBrowserData = () => {
    const ua = navigator.userAgent;
    const connection = navigator.connection;

    // Detect device OS — works on all devices (mobile, tablet, desktop)
    let deviceLabel = "Unknown";
    if (/Windows/i.test(ua)) deviceLabel = "Windows";
    else if (/Macintosh|Mac OS X/i.test(ua) && !/iPhone|iPad|iPod/i.test(ua)) deviceLabel = "macOS";
    else if (/iPhone|iPad|iPod/i.test(ua)) deviceLabel = "iOS";
    else if (/Android/i.test(ua)) deviceLabel = "Android";
    else if (/Linux/i.test(ua)) deviceLabel = "Linux";
    else if (/CrOS/i.test(ua)) deviceLabel = "ChromeOS";

    // Detect browser — works across all browsers
    let browserLabel = "Unknown browser";
    if (ua.includes("Edg") || ua.includes("Edge")) browserLabel = "Edge";
    else if (ua.includes("OPR") || ua.includes("Opera")) browserLabel = "Opera";
    else if (ua.includes("Chrome") && !ua.includes("Edg") && !ua.includes("OPR")) browserLabel = "Chrome";
    else if (ua.includes("Firefox")) browserLabel = "Firefox";
    else if (ua.includes("Safari") && !ua.includes("Chrome")) browserLabel = "Safari";
    else if (ua.includes("Brave")) browserLabel = "Brave";
    // Try the newer userAgentData API as a supplement
    if (navigator.userAgentData?.brands) {
      const brands = navigator.userAgentData.brands.map((item) => item.brand).join(" / ");
      if (brands) browserLabel = brands;
    }

    const now = new Date();
    const timeLabel = now.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    setBrowserData((prev) => ({
      ...prev,
      device: deviceLabel,
      cpu: navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} cores` : "Unavailable",
      memory: navigator.deviceMemory ? `${navigator.deviceMemory} GB` : "Unavailable",
      browser: browserLabel,
      language: navigator.language || "Unavailable",
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Unavailable",
      connection: connection?.effectiveType || connection?.type || "Unavailable",
      time: timeLabel,
      ip: prev.ip,
      location: prev.location,
      isp: prev.isp,
      coordinates: prev.coordinates,
    }));

    // Fetch real IP
    fetch("https://api.ipify.org?format=json")
      .then((response) => response.json())
      .then((data) => {
        if (data && data.ip) {
          setBrowserData((prev) => ({ ...prev, ip: data.ip }));
        }
      })
      .catch(() => {
        // ipify fallback
        setBrowserData((prev) => ({ ...prev, ip: "Unavailable" }));
      });

    // Fetch real location, ISP, coordinates
    const fetchLocation = (url) =>
      fetch(url)
        .then((response) => response.json())
        .then((data) => {
          if (data.error) throw new Error(data.reason);
          const location = [data.city, data.region, data.country_name].filter(Boolean).join(", ") || "Unavailable";
          const coordinates = data.latitude && data.longitude ? `${Number(data.latitude).toFixed(2)}, ${Number(data.longitude).toFixed(2)}` : "Unavailable";
          setBrowserData((prev) => ({
            ...prev,
            location,
            isp: data.org || "Unavailable",
            coordinates,
          }));
        });

    // Try ipapi.co first, fallback to ip-api.com if it fails
    fetchLocation("https://ipapi.co/json/").catch(() => {
      fetch("https://ip-api.com/json/?fields=city,region,country,lat,lon,org,query")
        .then((r) => r.json())
        .then((d) => {
          if (d && d.city) {
            const location = [d.city, d.region, d.country].filter(Boolean).join(", ") || "Unavailable";
            const coordinates = d.lat && d.lon ? `${Number(d.lat).toFixed(2)}, ${Number(d.lon).toFixed(2)}` : "Unavailable";
            setBrowserData((prev) => ({
              ...prev,
              location,
              isp: d.org || "Unavailable",
              coordinates,
            }));
          } else {
            throw new Error("No data");
          }
        })
        .catch(() => {
          setBrowserData((prev) => ({
            ...prev,
            location: "Unavailable",
            isp: "Unavailable",
            coordinates: "Unavailable",
          }));
        });
    });
  };

  useEffect(() => {
    collectBrowserData();
  }, []);

  const responseLines = useMemo(() => {
    const baseLines = [
      "Before I answer, here is what your browser already shared the moment you opened this site:",
      `You are currently in ${browserData.location}.`,
      `Your public IP address is ${browserData.ip}.`,
      `You are connected through ${browserData.isp}.`,
      `Your approximate coordinates are around ${browserData.coordinates}.`,
      `You are on a ${browserData.device} device with ${browserData.cpu} and ${browserData.memory} of memory.`,
      `You are browsing with ${browserData.browser} set to ${browserData.language}.`,
      `Your timezone is ${browserData.timezone} and it is around ${browserData.time} where you are.`,
      `You are on a ${browserData.connection} connection.`,
      "None of this needed your permission.",
      "Your browser shares it with every website you open, automatically.",
      "So be mindful of what you click, and who you trust online.",
      "For your question i don't want to waste tokens on that, search for it yourself :)",
    ];

    if (question.trim()) {
      return [`You asked: "${question}"`, ...baseLines];
    }

    return baseLines;
  }, [browserData, question]);

  useEffect(() => {
    let timer;
    let fadeTimer;
    if (step === "result") {
      if (visibleLineIndex === -1) {
        setVisibleLineIndex(0);
      } else if (visibleLineIndex < responseLines.length - 1) {
        timer = window.setTimeout(() => {
          setVisibleLineIndex((current) => current + 1);
        }, 3800);
      } else {
        fadeTimer = window.setTimeout(() => {
          setFinalFade(true);
        }, 3000);

        timer = window.setTimeout(() => {
          setIsOpen(false);
          setStep("ask");
          setFinalFade(false);
          // Open Google search with the user's question
          if (question.trim()) {
            window.open(`https://www.google.com/search?q=${encodeURIComponent(question.trim())}`, "_blank");
          }
        }, 4200);
      }
    }
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(fadeTimer);
    };
  }, [step, visibleLineIndex, responseLines.length]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!question.trim()) return;
    setStep("loading");
    setVisibleLineIndex(-1);
    setFinalFade(false);

    window.setTimeout(() => {
      setStep("result");
    }, 1800);
  };

  const ThemeContact = ({ mobile = false }) => (
    <div className={mobile ? "mobile-sidebar-bottom" : "sidebar-bottom"} onClick={mobile ? (event) => event.stopPropagation() : undefined}>
      <div ref={mobile ? undefined : themeButtonRef} className="theme-toggle__selector" role="group" aria-label="Theme toggle">
        <span className="theme-toggle__monitor" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3.5" y="4.5" width="17" height="12" rx="2" />
            <path d="M8 20h8" />
            <path d="M12 16v4" />
          </svg>
        </span>

        <button type="button" className={`theme-toggle__item ${!isDark ? "active" : ""}`} aria-pressed={!isDark} aria-label="Switch to light mode" onClick={(event) => handleThemeToggle(false, event.currentTarget.closest(".theme-toggle__selector"))}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" /><path d="M12 20v2" /><path d="M4.93 4.93l1.41 1.41" /><path d="M17.66 17.66l1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="M4.93 19.07l1.41-1.41" /><path d="M17.66 6.34l1.41-1.41" />
          </svg>
        </button>

        <span className="theme-toggle__divider" aria-hidden="true" />

        <button type="button" className={`theme-toggle__item ${isDark ? "active" : ""}`} aria-pressed={isDark} aria-label="Switch to dark mode" onClick={(event) => handleThemeToggle(true, event.currentTarget.closest(".theme-toggle__selector"))}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" />
          </svg>
        </button>
      </div>

      <p>For work, collab &<br />everything else, reach me at</p>
      <div className="email">✉ yatar123aljune@gmail.com</div>
    </div>
  );

  const handleToggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handlePageRedirect = (event, hash) => {
    event.preventDefault();
    onNavigate(hash);
    setIsMenuOpen(false);
  };

  return (
    <>
      <aside className="sidebar">
        <div className="sidebar-topbar">
          <a href="#" className="logo" onClick={(event) => handlePageRedirect(event, "#")}>Aljune Yatar</a>
          <button
            type="button"
            className={`mobile-nav-toggle ${isMenuOpen ? "is-open" : ""}`}
            aria-label="Toggle navigation"
            aria-expanded={isMenuOpen}
            onClick={handleToggleMenu}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {isMenuOpen && (
          <div className="mobile-nav-panel" role="dialog" aria-modal="true" onClick={() => setIsMenuOpen(false)}>
            <div className="mobile-nav-panel-header" onClick={(event) => event.stopPropagation()}>
              <a href="#" className="mobile-nav-brand" onClick={(event) => handlePageRedirect(event, "#")}>Aljune Yatar</a>
              <button type="button" className="mobile-nav-close" aria-label="Close navigation" onClick={() => setIsMenuOpen(false)}>×</button>
            </div>
            <nav className="mobile-nav-list" onClick={(event) => event.stopPropagation()}>
              <div className="mobile-nav-group mobile-nav-pages">
                <a href="#projects-page" onClick={(event) => handlePageRedirect(event, "#projects-page")}>Projects</a>
                <a href="#full-history-page" onClick={(event) => handlePageRedirect(event, "#full-history-page")}>Experience</a>
                <a href="#stack-page" onClick={(event) => handlePageRedirect(event, "#stack-page")}>Stack</a>
                <a href="#certifications-page" onClick={(event) => handlePageRedirect(event, "#certifications-page")}>Certifications</a>
                <a href="#gallery" onClick={(event) => handlePageRedirect(event, "#gallery")}>Gallery</a>
                <button type="button" className="mobile-nav-ask" onClick={() => { setIsOpen(true); setIsMenuOpen(false); }}>
                  <span>ask anything</span><span className="mobile-nav-keys" aria-hidden="true">Alt + K</span>
                </button>
              </div>
            </nav>
            <ThemeContact mobile />
          </div>
        )}

        <nav className={`sidebar-nav ${isMenuOpen ? "is-open" : ""}`}>
          <a href="#projects-page" onClick={(event) => handlePageRedirect(event, "#projects-page")}>Projects</a>
          <a href="#full-history-page" onClick={(event) => handlePageRedirect(event, "#full-history-page")}>Experience</a>
          <a href="#stack-page" onClick={(event) => handlePageRedirect(event, "#stack-page")}>Stack</a>
          <a href="#certifications-page" onClick={(event) => handlePageRedirect(event, "#certifications-page")}>Certifications</a>
          <button type="button" className="nav-link sidebar-ask-btn" onClick={() => { setIsOpen(true); setIsMenuOpen(false); }}>
            <div className="nav-divider" aria-hidden="true" />
            <div className="sidebar-ask-row">
              <span className="ask-text">Ask me anything</span>
              <span className="sidebar-nav-keys" aria-hidden="true"><span className="key">Alt</span><span className="plus">+</span><span className="key">K</span></span>
            </div>
          </button>
        </nav>

        {isOpen && (
          <div className="overlay" role="dialog" aria-modal="true">
            {step === "ask" && (
              <div className="overlay-text-block">
                <p className="overlay-main">What do you want to ask?</p>
                <form className="overlay-form" onSubmit={handleSubmit}>
                  <textarea
                    value={question}
                    onChange={(event) => setQuestion(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && !event.shiftKey) {
                        event.preventDefault();
                        handleSubmit(event);
                      }
                    }}
                    placeholder="Type your question…"
                    rows="1"
                  />
                </form>
              </div>
            )}

            {step === "loading" && (
              <div className="overlay-text-block">
                <div className="loading-state">
                  <p className="loading-text">
                    <span>analyzing…</span>
                  </p>
                  <div className="loader" aria-hidden="true">
                    <div className="jimu-primary-loading" />
                  </div>
                </div>
              </div>
            )}

            {step === "result" && (
              <div className="overlay-text-block result-block">
                        <p className={`result-line line-fade ${finalFade ? "fade-out" : ""}`}>
                          {visibleLineIndex >= 0 ? responseLines[visibleLineIndex] : ""}
                        </p>
              </div>
            )}
          </div>
        )}

        <ThemeContact />
      </aside>

    </>
  );
}
