import React, { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import {
  EXPERIENCES,
  EXPERTISE_PILLARS,
  PROFILE,
  PROJECTS,
} from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="print-cv-overlay fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#111111]/60 p-4 backdrop-blur-[2px] sm:p-8 dark:bg-black/80"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-in w-full max-w-[820px] rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] shadow-2xl dark:border-[#262626] dark:bg-[#141416]">
        {/* Bilah aksi (tidak ikut tercetak) */}
        <div className="no-print sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 rounded-t-lg border-b border-[#E5E5E5] bg-[#FFFFFF]/95 px-6 py-3.5 backdrop-blur-sm dark:border-[#262626] dark:bg-[#141416]/95">
          <p className="text-[13px] font-medium text-[#525252] dark:text-[#A3A3A3]">
            Pratinjau CV · Format Siap Cetak A4
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-[#111111] px-4 text-[13px] font-medium text-[#FAFAFA] transition-opacity hover:opacity-85 dark:bg-[#F5F5F4] dark:text-[#111111]"
            >
              <Printer className="h-3.5 w-3.5" strokeWidth={1.7} />
              <span>Cetak / Simpan PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau CV"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#E5E5E5] text-[#404040] transition-colors hover:border-[#111111] hover:text-[#111111] dark:border-[#2C2C30] dark:text-[#B8B8B8] dark:hover:border-[#F5F5F4] dark:hover:text-[#F5F5F4]"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Lembar CV A4 */}
        <article className="print-cv-sheet space-y-7 bg-[#FFFFFF] p-7 text-[#111111] sm:p-11">
          {/* Header CV */}
          <header className="border-b border-[#111111] pb-5">
            <h2
              id="cv-modal-title"
              className="text-2xl font-bold tracking-[-0.03em] text-[#111111] sm:text-3xl"
            >
              {PROFILE.fullName}
            </h2>
            <p className="mt-1 text-[14px] text-[#404040]">
              {PROFILE.degree} · Operasional Logistik, Administrasi Data & Pengembangan Web
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-[#525252]">
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.email}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{PROFILE.phoneDisplay}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.domain}</span>
            </div>
          </header>

          {/* Ringkasan Profil */}
          <section>
            <h3 className="text-[12px] font-semibold tracking-wider text-[#525252]">
              Ringkasan Profil
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.65] text-[#262626]">
              Lulusan {PROFILE.degree} asal Jawa Tengah dengan pengalaman praktis
              dalam manajemen gudang transit alat berat, rotasi stok pangan berbasis
              FIFO, administrasi data & HR, serta pengembangan antarmuka web statis
              yang bersih dan responsif. Berkomitmen pada ketelitian pencatatan dan
              kepatuhan terhadap prosedur keselamatan kerja (K3/HSE).
            </p>
          </section>

          {/* Pengalaman Kerja */}
          <section>
            <h3 className="text-[12px] font-semibold tracking-wider text-[#525252]">
              Pengalaman Kerja
            </h3>
            <div className="mt-3 space-y-5">
              {EXPERIENCES.map((exp) => (
                <div
                  key={`${exp.period}-${exp.organization}`}
                  className="grid grid-cols-1 gap-1 border-b border-[#EFEFEF] pb-4 last:border-b-0 last:pb-0 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="font-mono text-[12px] tabular-nums text-[#525252] sm:col-span-3">
                    {exp.period}
                  </div>
                  <div className="sm:col-span-9">
                    <h4 className="text-[14px] font-semibold text-[#111111]">
                      {exp.role}
                    </h4>
                    <p className="text-[13px] text-[#404040]">
                      {exp.organization}
                      {exp.context ? ` — ${exp.context}` : ''}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-[1.6] text-[#333333]">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Pendidikan & Fokus Keahlian */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <section>
              <h3 className="text-[12px] font-semibold tracking-wider text-[#525252]">
                Pendidikan
              </h3>
              <div className="mt-2.5">
                <h4 className="text-[14px] font-semibold text-[#111111]">
                  Sarjana Teknik Elektro (S1)
                </h4>
                <p className="mt-1 text-[13px] leading-[1.6] text-[#404040]">
                  Skripsi: Analisis perbandingan kinerja termal kabel instalasi
                  listrik tipe NYM dan NYA (merek Eterna, Supreme, Hakamitsu).
                </p>
              </div>
            </section>

            <section>
              <h3 className="text-[12px] font-semibold tracking-wider text-[#525252]">
                Fokus Keahlian
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-[13px] leading-[1.55] text-[#262626]">
                {EXPERTISE_PILLARS.map((pillar) => (
                  <li key={pillar.index}>
                    <span className="font-medium text-[#111111]">
                      {pillar.title}:
                    </span>{' '}
                    {pillar.keywords.join(', ')}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Proyek Pilihan */}
          <section>
            <h3 className="text-[12px] font-semibold tracking-wider text-[#525252]">
              Proyek & Karya Terpilih
            </h3>
            <ul className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PROJECTS.map((project) => (
                <li
                  key={project.id}
                  className="border-t border-[#E5E5E5] pt-2.5 text-[13px]"
                >
                  <p className="font-semibold text-[#111111]">
                    {project.title}{' '}
                    <span className="font-mono text-[11px] font-normal text-[#666666]">
                      ({project.categoryLabel})
                    </span>
                  </p>
                  <p className="mt-0.5 text-[12.5px] leading-[1.55] text-[#404040]">
                    {project.subtitle}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* Catatan tautan */}
          <footer className="border-t border-[#E5E5E5] pt-4 text-[11.5px] text-[#666666]">
            Portofolio daring: {PROFILE.portfolioLiveUrl} · GitHub:{' '}
            {PROFILE.githubUrl}
          </footer>
        </article>
      </div>
    </div>
  );
};
