import React, { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { FifoWorkflowDiagram, ThermalDiagram } from './ProjectDiagrams';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/55 p-4 backdrop-blur-[2px] sm:p-6 dark:bg-black/75"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-in relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111] shadow-2xl dark:border-[#262626] dark:bg-[#121214] dark:text-[#F5F5F4]">
        {/* Bilah atas modal */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#E5E5E5] bg-[#FFFFFF]/95 px-6 py-4 backdrop-blur-sm sm:px-8 dark:border-[#262626] dark:bg-[#121214]/95">
          <div className="flex items-center gap-2 text-[12px] font-mono tabular-nums text-[#5C5C5C] dark:text-[#A3A3A3]">
            <span>{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#E5E5E5] text-[#404040] transition-colors hover:border-[#111111] hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/40 dark:border-[#2C2C30] dark:text-[#B8B8B8] dark:hover:border-[#F5F5F4] dark:hover:text-[#F5F5F4]"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Media visual proyek */}
        <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#E5E5E5] bg-[#F2F2F0] dark:border-[#262626] dark:bg-[#161618]">
          {project.visualType === 'photo' && project.imageSrc && !imgFailed ? (
            <img
              src={project.imageSrc}
              alt={project.imageAlt ?? project.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : project.visualType === 'thermal-diagram' ? (
            <ThermalDiagram />
          ) : project.visualType === 'fifo-diagram' ? (
            <FifoWorkflowDiagram />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
              <span className="font-mono text-xs text-[#666666] dark:text-[#A3A3A3]">
                {project.categoryLabel}
              </span>
              <p className="mt-2 text-lg font-semibold tracking-tight text-[#111111] dark:text-[#F5F5F4]">
                {project.title}
              </p>
            </div>
          )}
        </div>

        {/* Isi studi kasus */}
        <div className="space-y-8 p-6 sm:p-8">
          <div>
            <h2
              id="project-modal-title"
              className="text-2xl font-semibold tracking-[-0.025em] text-[#111111] sm:text-[28px] dark:text-[#F5F5F4]"
            >
              {project.title}
            </h2>
            <p className="mt-2.5 max-w-2xl text-[15px] leading-[1.68] text-[#525252] dark:text-[#B3B3B3]">
              {project.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-[#E5E5E5] pt-6 sm:grid-cols-3 dark:border-[#262626]">
            <div>
              <h3 className="text-[12.5px] font-semibold tracking-tight text-[#111111] dark:text-[#F5F5F4]">
                Konteks & Tantangan
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#5C5C5C] dark:text-[#A3A3A3]">
                {project.problem}
              </p>
            </div>
            <div>
              <h3 className="text-[12.5px] font-semibold tracking-tight text-[#111111] dark:text-[#F5F5F4]">
                Pendekatan
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#5C5C5C] dark:text-[#A3A3A3]">
                {project.approach}
              </p>
            </div>
            <div>
              <h3 className="text-[12.5px] font-semibold tracking-tight text-[#111111] dark:text-[#F5F5F4]">
                Keluaran Utama
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#5C5C5C] dark:text-[#A3A3A3]">
                {project.outcome}
              </p>
            </div>
          </div>

          {/* Perangkat & aksi eksternal */}
          <div className="flex flex-col justify-between gap-5 border-t border-[#E5E5E5] pt-6 sm:flex-row sm:items-center dark:border-[#262626]">
            <div>
              <p className="text-[11.5px] font-medium text-[#666666] dark:text-[#8C8C92]">
                Perangkat & Metode
              </p>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13.5px] text-[#111111] dark:text-[#F5F5F4]">
                {project.tools.map((tool, index) => (
                  <React.Fragment key={tool}>
                    <span>{tool}</span>
                    {index < project.tools.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="text-[#A3A3A3] dark:text-[#525252]"
                      >
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </p>
            </div>

            {project.externalUrl ? (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#111111] px-5 text-[13px] font-medium text-[#FAFAFA] transition-opacity hover:opacity-85 dark:bg-[#F5F5F4] dark:text-[#111111]"
              >
                <span>{project.externalLabel ?? 'Lihat Proyek'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </a>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-md border border-[#E5E5E5] px-5 text-[13px] font-medium text-[#111111] transition-colors hover:border-[#111111] dark:border-[#2C2C30] dark:text-[#F5F5F4] dark:hover:border-[#F5F5F4]"
              >
                Tutup Detail
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
