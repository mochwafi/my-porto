import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenCv: () => void;
}

const NAV_LINKS = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#pengalaman', label: 'Pengalaman' },
  { href: '#proyek', label: 'Proyek' },
  { href: '#kontak', label: 'Kontak' },
];

export const Header: React.FC<HeaderProps> = ({
  isDark,
  onToggleTheme,
  onOpenCv,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header
      className={`no-print sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-[#E5E5E5] bg-[#FAFAFA]/92 backdrop-blur-md dark:border-[#262626] dark:bg-[#0B0B0C]/92'
          : 'border-transparent bg-[#FAFAFA]/80 backdrop-blur-sm dark:bg-[#0B0B0C]/80'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zona 1: Wordmark tunggal */}
        <a
          href="#beranda"
          className="shrink-0 whitespace-nowrap text-[17px] font-bold tracking-[-0.03em] text-[#111111] transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/40 dark:text-[#F5F5F4] dark:focus-visible:ring-[#F5F5F4]/40"
        >
          {PROFILE.brand}
        </a>

        {/* Zona 2: Navigasi desktop 4 tautan satu baris */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-[13.5px] font-medium text-[#5C5C5C] underline-offset-4 transition-colors duration-150 hover:text-[#111111] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/40 dark:text-[#A3A3A3] dark:hover:text-[#F5F5F4] dark:focus-visible:ring-[#F5F5F4]/40"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Kontrol tema & aksi utama CV */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
            title={isDark ? 'Mode Terang' : 'Mode Gelap'}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#E5E5E5] text-[#404040] transition-colors duration-150 hover:border-[#111111] hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/40 dark:border-[#2A2A2E] dark:text-[#B8B8B8] dark:hover:border-[#F5F5F4] dark:hover:text-[#F5F5F4] dark:focus-visible:ring-[#F5F5F4]/40"
          >
            {isDark ? <Sun className="h-4 w-4" strokeWidth={1.6} /> : <Moon className="h-4 w-4" strokeWidth={1.6} />}
          </button>

          <button
            type="button"
            onClick={onOpenCv}
            className="hidden h-9 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-md border border-[#111111] px-4 text-[13px] font-medium text-[#111111] transition-colors duration-150 hover:bg-[#111111] hover:text-[#FAFAFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/40 sm:inline-flex dark:border-[#F5F5F4] dark:text-[#F5F5F4] dark:hover:bg-[#F5F5F4] dark:hover:text-[#111111] dark:focus-visible:ring-[#F5F5F4]/40"
          >
            Lihat CV
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#E5E5E5] text-[#111111] transition-colors hover:border-[#111111] md:hidden dark:border-[#2A2A2E] dark:text-[#F5F5F4] dark:hover:border-[#F5F5F4]"
          >
            {mobileOpen ? <X className="h-4 w-4" strokeWidth={1.6} /> : <Menu className="h-4 w-4" strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      {/* Menu seluler dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#E5E5E5] bg-[#FAFAFA] px-5 py-4 md:hidden dark:border-[#262626] dark:bg-[#0B0B0C]">
          <nav className="flex flex-col gap-1" aria-label="Navigasi seluler">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#EFEFEF] text-[15px] font-medium text-[#111111] transition-colors hover:text-[#5C5C5C] last:border-b-0 dark:border-[#1E1E22] dark:text-[#F5F5F4] dark:hover:text-[#A3A3A3]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCv();
              }}
              className="mt-3 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-md bg-[#111111] px-4 text-[14px] font-medium text-[#FAFAFA] transition-opacity hover:opacity-90 dark:bg-[#F5F5F4] dark:text-[#111111]"
            >
              Lihat CV
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
