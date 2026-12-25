import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
} from 'lucide-react';
import {
  EXPERIENCES,
  EXPERTISE_PILLARS,
  FILTER_OPTIONS,
  PROFILE,
  PROJECTS,
  SUMMARY_METRICS,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolioData';
import { Header } from './components/Header';
import {
  FifoWorkflowDiagram,
  ThermalDiagram,
} from './components/ProjectDiagrams';
import { ProjectModal } from './components/ProjectModal';
import { CvModal } from './components/CvModal';
import { Toast } from './components/Toast';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('semua');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const toastTimerRef = useRef<number | null>(null);

  // Sinkronisasi kelas tema dan localStorage
  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem('wafi-theme', next ? 'dark' : 'light');
      } catch {
        // Abaikan jika penyimpanan lokal dibatasi browser
      }
      return next;
    });
  }, []);

  // Kunci scroll latar belakang saat modal terbuka
  useEffect(() => {
    const hasModal = Boolean(selectedProject || isCvOpen);
    document.body.style.overflow = hasModal ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject, isCvOpen]);

  // Animasi fade-in lembut saat scroll dengan IntersectionObserver
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('.reveal-section');
    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  // Bersihkan timer toast saat unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2800);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const text = PROFILE.email;
    let copied = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setEmailCopied(true);
      showToast('Email berhasil disalin ke papan klip.');
      window.setTimeout(() => setEmailCopied(false), 2000);
    } else {
      showToast('Silakan salin email secara manual: ' + text);
    }
  }, [showToast]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'semua') return PROJECTS;
    return PROJECTS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const renderProjectVisual = (project: ProjectItem) => {
    if (
      project.visualType === 'photo' &&
      project.imageSrc &&
      !brokenImages[project.id]
    ) {
      return (
        <img
          src={project.imageSrc}
          alt={project.imageAlt ?? project.title}
          referrerPolicy="no-referrer"
          onError={() =>
            setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
          }
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
        />
      );
    }

    if (project.visualType === 'thermal-diagram') {
      return (
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]">
          <ThermalDiagram compact />
        </div>
      );
    }

    if (project.visualType === 'fifo-diagram') {
      return (
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]">
          <FifoWorkflowDiagram compact />
        </div>
      );
    }

    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#F2F2F0] p-6 text-center dark:bg-[#161618]">
        <span className="font-mono text-[11px] text-[#666666] dark:text-[#A3A3A3]">
          {project.categoryLabel}
        </span>
        <p className="mt-2 text-base font-semibold tracking-tight text-[#111111] dark:text-[#F5F5F4]">
          {project.title}
        </p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111] transition-colors duration-200 dark:bg-[#0B0B0C] dark:text-[#F5F5F4]">
      <Header
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onOpenCv={() => setIsCvOpen(true)}
      />

      <main className="no-print">
        {/* A. Hero Section */}
        <section
          id="beranda"
          className="mx-auto max-w-[1120px] px-5 pt-20 pb-16 sm:px-8 sm:pt-28 sm:pb-24"
        >
          <div className="max-w-4xl">
            <h1
              className="text-[clamp(2.25rem,5.2vw,4.15rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-[#111111] dark:text-[#F5F5F4]"
              style={{ textWrap: 'balance' }}
            >
              {PROFILE.heroHeadline}
            </h1>

            <p className="mt-7 max-w-[60ch] text-[16px] leading-[1.68] text-[#525252] sm:text-[17.5px] dark:text-[#A8A8A8]">
              {PROFILE.heroSubheadline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#proyek"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#111111] px-6 text-[14px] font-medium text-[#FAFAFA] transition-opacity duration-150 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/40 dark:bg-[#F5F5F4] dark:text-[#111111] dark:focus-visible:ring-[#F5F5F4]/40"
              >
                <span>Lihat Karya Pilihan</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.7} />
              </a>

              <a
                href="#kontak"
                className="inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-md border border-[#D4D4D4] px-6 text-[14px] font-medium text-[#111111] transition-colors duration-150 hover:border-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/40 dark:border-[#303034] dark:text-[#F5F5F4] dark:hover:border-[#F5F5F4] dark:focus-visible:ring-[#F5F5F4]/40"
              >
                Hubungi Saya
              </a>
            </div>
          </div>

          {/* Baris ringkasan fakta (tanpa kotak kartu atau pill) */}
          <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[#E5E5E5] pt-8 sm:mt-24 sm:grid-cols-4 dark:border-[#242428]">
            {SUMMARY_METRICS.map((item) => (
              <div key={item.label}>
                <dt className="text-[12px] text-[#666666] dark:text-[#8C8C92]">
                  {item.label}
                </dt>
                <dd className="mt-1.5 font-mono text-[14px] font-medium tabular-nums text-[#111111] sm:text-[15px] dark:text-[#F5F5F4]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* B. Tentang & Fokus Utama (Grid 3 Kolom garis atas tipis) */}
        <section
          id="tentang"
          className="reveal-section mx-auto max-w-[1120px] scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="grid grid-cols-1 gap-8 border-t border-[#E5E5E5] pt-12 lg:grid-cols-12 lg:gap-12 dark:border-[#242428]">
            <div className="lg:col-span-4">
              <h2 className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F4]">
                Tentang & Fokus Utama
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="max-w-[62ch] text-[16px] leading-[1.7] text-[#404040] sm:text-[17px] dark:text-[#B8B8B8]">
                {PROFILE.aboutLead}
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {EXPERTISE_PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                className="flex flex-col border-t border-[#D8D8D8] pt-6 dark:border-[#2C2C30]"
              >
                <span className="font-mono text-[12px] tabular-nums text-[#666666] dark:text-[#8C8C92]">
                  {pillar.index}
                </span>
                <h3 className="mt-3 text-[18px] font-semibold tracking-[-0.02em] text-[#111111] dark:text-[#F5F5F4]">
                  {pillar.title}
                </h3>
                <p className="mt-3 flex-1 text-[14.5px] leading-[1.68] text-[#525252] dark:text-[#A3A3A3]">
                  {pillar.description}
                </p>
                <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-[#666666] dark:text-[#8C8C92]">
                  {pillar.keywords.map((keyword, idx) => (
                    <React.Fragment key={keyword}>
                      <span>{keyword}</span>
                      {idx < pillar.keywords.length - 1 && (
                        <span aria-hidden="true">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* C. Pengalaman (Timeline Minimalis Editorial) */}
        <section
          id="pengalaman"
          className="reveal-section mx-auto max-w-[1120px] scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="flex flex-col justify-between gap-4 border-t border-[#E5E5E5] pt-12 sm:flex-row sm:items-end dark:border-[#242428]">
            <div>
              <h2 className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F4]">
                Pengalaman Kerja
              </h2>
              <p className="mt-2 max-w-[56ch] text-[15px] leading-[1.65] text-[#5C5C5C] dark:text-[#A3A3A3]">
                Rekam jejak dalam operasional logistik, administrasi personalia,
                serta dukungan distribusi kelistrikan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsCvOpen(true)}
              className="inline-flex h-10 w-fit shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap text-[13.5px] font-medium text-[#111111] underline decoration-[#BDBDBD] underline-offset-4 transition-colors hover:decoration-[#111111] dark:text-[#F5F5F4] dark:decoration-[#404040] dark:hover:decoration-[#F5F5F4]"
            >
              <FileText className="h-4 w-4" strokeWidth={1.6} />
              <span>Buka Ringkasan CV</span>
            </button>
          </div>

          <div className="mt-12 divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5] dark:divide-[#242428] dark:border-[#242428]">
            {EXPERIENCES.map((exp) => (
              <article
                key={`${exp.period}-${exp.organization}`}
                className="grid grid-cols-1 gap-4 py-9 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-3">
                  <p className="font-mono text-[13px] tabular-nums text-[#5C5C5C] dark:text-[#A3A3A3]">
                    {exp.period}
                  </p>
                </div>

                <div className="md:col-span-4">
                  <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#111111] dark:text-[#F5F5F4]">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-[14.5px] text-[#525252] dark:text-[#A3A3A3]">
                    {exp.organization}
                  </p>
                  {exp.context && (
                    <p className="mt-0.5 text-[13px] text-[#666666] dark:text-[#8C8C92]">
                      {exp.context}
                    </p>
                  )}
                </div>

                <div className="md:col-span-5">
                  <p className="text-[14.5px] leading-[1.68] text-[#404040] dark:text-[#B8B8B8]">
                    {exp.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* D. Proyek Pilihan (Filter Interaktif + Grid Asimetris) */}
        <section
          id="proyek"
          className="reveal-section mx-auto max-w-[1120px] scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="flex flex-col justify-between gap-6 border-t border-[#E5E5E5] pt-12 lg:flex-row lg:items-end dark:border-[#242428]">
            <div>
              <h2 className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F4]">
                Proyek Pilihan
              </h2>
              <p className="mt-2 max-w-[56ch] text-[15px] leading-[1.65] text-[#5C5C5C] dark:text-[#A3A3A3]">
                Pilihan karya web, riset kelistrikan, serta sistem pencatatan
                operasional. Klik proyek untuk membaca rincian studi kasus.
              </p>
            </div>

            {/* Kontrol Filter Kategori Interaktif */}
            <div
              role="group"
              aria-label="Filter kategori proyek"
              className="flex w-fit flex-wrap items-center gap-1 rounded-lg bg-[#EFEFED] p-1 dark:bg-[#18181B]"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(option.id)}
                    className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-1.5 text-[12.5px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/40 dark:focus-visible:ring-[#F5F5F4]/40 ${
                      isActive
                        ? 'bg-[#FFFFFF] text-[#111111] shadow-xs dark:bg-[#2A2A2E] dark:text-[#F5F5F4]'
                        : 'text-[#5C5C5C] hover:text-[#111111] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F4]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid Asimetris Editorial */}
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-12">
            {filteredProjects.map((project, index) => {
              const isAsymmetricAll = activeFilter === 'semua';
              const spanClass = isAsymmetricAll
                ? index === 0
                  ? 'md:col-span-7'
                  : index === 1
                    ? 'md:col-span-5'
                    : index === 2
                      ? 'md:col-span-5'
                      : 'md:col-span-7'
                : 'md:col-span-6';

              const mediaAspect =
                isAsymmetricAll && (index === 0 || index === 3)
                  ? 'aspect-[16/10]'
                  : 'aspect-[4/3]';

              return (
                <article
                  key={project.id}
                  className={`${spanClass} group flex flex-col`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/40 focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAFAFA] dark:focus-visible:ring-[#F5F5F4]/40 dark:focus-visible:ring-offset-[#0B0B0C]"
                  >
                    <div
                      className={`${mediaAspect} w-full overflow-hidden rounded-md border border-[#E5E5E5] bg-[#F2F2F0] transition-colors duration-200 group-hover:border-[#BDBDBD] dark:border-[#242428] dark:bg-[#161618] dark:group-hover:border-[#404045]`}
                    >
                      {renderProjectVisual(project)}
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-4">
                      <div className="min-w-0">
                        <p className="flex items-center gap-2 font-mono text-[11.5px] tabular-nums text-[#666666] dark:text-[#8C8C92]">
                          <span>{project.index}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.year}</span>
                        </p>
                        <h3 className="mt-1.5 text-[19px] font-semibold tracking-[-0.02em] text-[#111111] transition-colors group-hover:text-[#334155] dark:text-[#F5F5F4] dark:group-hover:text-[#CBD5E1]">
                          {project.title}
                        </h3>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#737373] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111111] dark:text-[#8C8C92] dark:group-hover:text-[#F5F5F4]"
                        strokeWidth={1.6}
                      />
                    </div>

                    <p className="mt-2 max-w-[56ch] text-[14.5px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3]">
                      {project.summary}
                    </p>
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* E. Kontak & Footer */}
        <footer
          id="kontak"
          className="reveal-section mx-auto max-w-[1120px] scroll-mt-20 px-5 pt-20 pb-12 sm:px-8 sm:pt-28"
        >
          <div className="border-t border-[#E5E5E5] pt-14 dark:border-[#242428]">
            <div className="max-w-3xl">
              <h2
                className="text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.12] font-semibold tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F4]"
                style={{ textWrap: 'balance' }}
              >
                {PROFILE.footerHeadline}
              </h2>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-[18px] font-medium tracking-[-0.01em] text-[#111111] underline decoration-[#CFCFCF] underline-offset-4 transition-colors hover:decoration-[#111111] sm:text-[22px] dark:text-[#F5F5F4] dark:decoration-[#404040] dark:hover:decoration-[#F5F5F4]"
                >
                  {PROFILE.email}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-9 w-fit shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border border-[#D4D4D4] px-3.5 text-[12.5px] font-medium text-[#111111] transition-colors duration-150 hover:border-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/40 dark:border-[#303034] dark:text-[#F5F5F4] dark:hover:border-[#F5F5F4]"
                >
                  {emailCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>Salin Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Tautan Sosial Minimalis */}
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-[14px]">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#525252] transition-colors hover:text-[#111111] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F4]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
                <a
                  href={PROFILE.portfolioLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#525252] transition-colors hover:text-[#111111] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F4]"
                >
                  <span>GitHub Pages</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#525252] transition-colors hover:text-[#111111] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F4]"
                >
                  <span>WhatsApp ({PROFILE.phoneDisplay})</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>

            {/* Baris Hak Cipta */}
            <div className="mt-20 flex flex-col justify-between gap-3 border-t border-[#E5E5E5] pt-6 text-[12.5px] text-[#666666] sm:flex-row sm:items-center dark:border-[#242428] dark:text-[#8C8C92]">
              <p>{PROFILE.copyright}</p>
              <p className="font-mono text-[12px]">{PROFILE.domain}</p>
            </div>
          </div>
        </footer>
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />

      <Toast message={toastMessage} />
    </div>
  );
}
