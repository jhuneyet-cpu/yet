import "./Hero.css";
import profile from '../assets/images/hero.png';

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 19c-4.3 1.3-4.3-2.1-6-2.5M15 21v-3.2a2.7 2.7 0 0 0-.7-2.1c2.4-.3 4.9-1.2 4.9-5.4a4.2 4.2 0 0 0-1.1-2.9 3.9 3.9 0 0 0-.1-2.9s-.9-.3-3 1.1a10.4 10.4 0 0 0-5.4 0c-2.1-1.4-3-1.1-3-1.1a3.9 3.9 0 0 0-.1 2.9 4.2 4.2 0 0 0-1.1 2.9c0 4.2 2.5 5.1 4.9 5.4a2.7 2.7 0 0 0-.7 2.1V21" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.9 8.3A1.4 1.4 0 1 0 6.9 5.5a1.4 1.4 0 0 0 0 2.8Z" />
        <path d="M5.8 9.7h2.2v8.8H5.8z" />
        <path d="M10.3 9.7h2.1v1.2h.1c.3-.6 1-1.2 2.1-1.2 2.2 0 2.6 1.5 2.6 3.4v5.4h-2.2v-5c0-1.2-.1-2.7-1.7-2.7-1.7 0-2 1.3-2 2.7v5h-2.2z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <circle cx="12" cy="12" r="3.5" />
        <circle cx="17.5" cy="6.5" r="1" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:hello@example.com",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    ),
  },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="profile">
        <div className="profile-frame">
          <img src={profile} alt="Aljune Yatar" />
          {Array.from({ length: 6 }, (_, index) => (
            <span
              key={index}
              className={`fragment fragment-${index + 1}`}
              style={{ backgroundImage: `url(${profile})` }}
            />
          ))}
        </div>
      </div>

      <div className="intro">
        <h1>Aljune Yatar</h1>

        <p>
          I'm a Full-stack Developer. I build modern web and mobile apps, and these days I'm focused on generative AI.
        </p>
        <p>
          Right now I'm building cool new stuff every day. I love turning rough ideas into things people actually use.
        </p>

        <div className="links">
          {socialLinks.map(({ label, href, icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="social-link">
              {icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
