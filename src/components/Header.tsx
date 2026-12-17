import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const navigation = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = navigation.map(({ id }) => document.getElementById(id)!);
    function updateSection() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      // On tall screens, multiple anchors can share the last scroll position.
      if (atEnd) {
        const target = sections.find(section => section.id === window.location.hash.slice(1));
        setActiveSection(target && target.getBoundingClientRect().top >= 80 ? target.id : 'contact');
        return;
      }
      const current = sections.filter(section => section.getBoundingClientRect().top <= 120).pop();
      setActiveSection(current?.id ?? 'about');
    }
    updateSection();
    window.addEventListener('scroll', updateSection, { passive: true });
    window.addEventListener('resize', updateSection);
    window.addEventListener('hashchange', updateSection);
    return () => {
      window.removeEventListener('scroll', updateSection);
      window.removeEventListener('resize', updateSection);
      window.removeEventListener('hashchange', updateSection);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const closeOutside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 681px)');
    const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false); };
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [menuOpen]);

  return (
    <header className="site-header" ref={header}>
      <div className="container header-inner">
        <a className="home-link" href="#home" aria-label="Antonio Pavic – back to top"
          onClick={() => setMenuOpen(false)}>
          ap<span>.</span>
        </a>
        <button ref={menuButton} type="button" className="menu-toggle floating"
          aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}>
          Menu <ChevronDown size={16} aria-hidden="true" />
        </button>
        <nav id="navigation" className="floating" aria-label="Main navigation" data-open={menuOpen}>
          {navigation.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}
              aria-current={activeSection === id ? 'location' : undefined}>{label}</a>
          ))}
        </nav>
        <button type="button" className="theme-toggle floating" onClick={() => { setMenuOpen(false); toggleTheme(); }}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
          {theme === 'light' ? <Moon size={19} /> : <Sun size={20} />}
        </button>
      </div>
    </header>
  );
}
