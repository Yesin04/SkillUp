import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const LINKS = [
  { to: "/", label: "Accueil" },
  { to: "/ressources", label: "Ressources" },
  { to: "/favoris", label: "Favoris" },
  { to: "/revisions", label: "Révisions" },
  { to: "/assistant", label: "Assistant IA" },
];

export default function Navbar({ favoritesCount }) {
  // État local : le menu mobile est-il ouvert ?
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          {/* Logo : trois livres sur une étagère */}
          <svg className="brand__logo" viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
            <rect x="5" y="8" width="8" height="26" rx="1.5" fill="#e6ebe4" />
            <rect x="16" y="13" width="8" height="21" rx="1.5" fill="#c99a2e" />
            <rect x="27" y="7" width="8" height="27" rx="1.5" fill="#b9372c" transform="rotate(8 31 20)" />
          </svg>
          SkillUp
        </Link>

        <button
          className="navbar__toggle"
          aria-label="Ouvrir ou fermer le menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "navbar__links is-open" : "navbar__links"}>
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={closeMenu}
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              {link.label}
              {link.to === "/favoris" && favoritesCount > 0 && (
                <span className="nav-badge">{favoritesCount}</span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
