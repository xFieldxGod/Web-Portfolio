import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { useTranslation } from "react-i18next";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useActiveSection } from "../hooks/useActiveSection";
import { useTheme } from "../hooks/useTheme";

const SECTIONS = ["about", "skills", "projects", "contact"] as const;

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection([...SECTIONS]);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === "en" ? "th" : "en");
  };

  const navLinks = SECTIONS.map((id) => ({
    id,
    label: t(`nav.${id}`),
  }));

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-dark/95 backdrop-blur-md border-b border-slate-200 dark:border-white/10 shadow-sm dark:shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="hero"
          smooth
          duration={500}
          className="text-slate-900 dark:text-white font-bold text-lg cursor-pointer hover:text-primary dark:hover:text-primary transition-colors"
        >
          Tinnapob<span className="text-primary">.</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ id, label }) => (
            <Link
              key={id}
              to={id}
              smooth
              duration={500}
              offset={-80}
              spy
              className={`cursor-pointer text-sm font-medium transition-colors hover:text-primary ${
                activeSection === id ? "text-primary" : "text-slate-600 dark:text-slate-400"
              }`}
            >
              {label}
            </Link>
          ))}
          <button
            onClick={toggleLang}
            className="ml-2 px-3 py-1.5 rounded-full text-xs font-semibold border border-primary/50 text-primary hover:bg-primary/10 transition-colors"
          >
            {i18n.language === "en" ? "TH" : "EN"}
          </button>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-slate-500 hover:text-primary hover:bg-primary/10 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* Mobile: lang toggle + hamburger */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={toggleLang}
            className="px-3 py-1.5 rounded-full text-xs font-semibold border border-primary/50 text-primary hover:bg-primary/10 transition-colors"
          >
            {i18n.language === "en" ? "TH" : "EN"}
          </button>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-slate-500 hover:text-primary hover:bg-primary/10 transition-colors mr-1"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white/98 dark:bg-dark/98 backdrop-blur-md border-b border-slate-200 dark:border-white/10 px-6 pb-4">
          {navLinks.map(({ id, label }) => (
            <Link
              key={id}
              to={id}
              smooth
              duration={500}
              offset={-80}
              className={`block py-3 text-sm font-medium cursor-pointer transition-colors hover:text-primary border-b border-slate-100 dark:border-white/5 last:border-0 ${
                activeSection === id ? "text-primary" : "text-slate-600 dark:text-slate-400"
              }`}
              onClick={() => setIsOpen(false)}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
