import { useState } from 'react';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({ assets, theme, toggleTheme }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="font-segoe sticky top-0 z-40 border-b border-red-200 bg-white/95 backdrop-blur-md transition-colors dark:border-red-950/80 dark:bg-[#09090b]/95">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
        {/* Brand Logo & Title */}
        <a href="#home" className="flex items-center gap-3">
          <img
            src={assets.profilePic}
            alt="Kimie Lorine Escamos"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
            className="h-9 w-9 rounded-lg border-2 border-red-700 bg-zinc-950 object-cover dark:border-red-500"
          />
          <div>
            <span className="block text-base font-bold tracking-tight text-red-800 dark:text-red-500">
              Kimie Lorine Escamos
            </span>
            <span className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              BSIT • Portfolio
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map(({ id, label, href }) => (
            <a
              key={id}
              href={href}
              className="text-sm font-medium text-zinc-700 transition-colors hover:text-red-700 dark:text-zinc-300 dark:hover:text-red-400"
            >
              {label}
            </a>
          ))}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Dark or Light Mode"
            className="rounded-md border border-red-800 bg-red-700 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-red-800 dark:border-red-500/70 dark:bg-red-900/80 dark:hover:bg-red-700"
          >
            {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="rounded-md border border-red-800 bg-red-700 px-2.5 py-1.5 text-xs font-bold text-white dark:border-red-500/70 dark:bg-red-900/80"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle Menu"
            className="rounded-md border border-red-300 px-2.5 py-1.5 text-sm font-bold text-red-800 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950/50"
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {isMobileMenuOpen && (
        <div className="border-t border-red-200 bg-white px-4 py-3 dark:border-red-950 dark:bg-[#121216] md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map(({ id, label, href }) => (
              <a
                key={id}
                href={href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-zinc-800 hover:bg-red-50 hover:text-red-700 dark:text-zinc-200 dark:hover:bg-red-950/50 dark:hover:text-red-400"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}