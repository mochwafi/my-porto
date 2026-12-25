import React from 'react';

interface DiagramProps {
  compact?: boolean;
}

export const ThermalDiagram: React.FC<DiagramProps> = ({ compact = false }) => {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F2F2F0] text-[#111111] dark:bg-[#161618] dark:text-[#F5F5F4] ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      {/* Latar grid teknis halus */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.45] dark:opacity-[0.22]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.22) 0%, transparent 78%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.22) 0%, transparent 78%)',
        }}
      />

      {/* Baris header diagram */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[#D8D8D4] pb-3 dark:border-[#2C2C30]">
        <span className="font-mono text-[11px] tracking-tight text-[#525252] dark:text-[#A3A3A3]">
          Skema Komparasi Termal
        </span>
        <span className="font-mono text-[11px] tabular-nums text-[#525252] dark:text-[#A3A3A3]">
          NYM / NYA
        </span>
      </div>

      {/* Konten utama: Penampang kabel & kurva skematik */}
      <div className="relative z-10 my-4 grid flex-1 grid-cols-1 items-center gap-5 sm:grid-cols-12">
        {/* Penampang Kabel NYM & NYA */}
        <div className="flex items-center justify-around gap-4 sm:col-span-5 sm:flex-col sm:items-start sm:justify-center sm:gap-4">
          <div className="flex items-center gap-3">
            <svg
              viewBox="0 0 64 64"
              className="h-12 w-12 shrink-0"
              aria-label="Penampang skematik kabel NYM"
            >
              <circle
                cx="32"
                cy="32"
                r="26"
                className="fill-[#E7E7E4] stroke-[#111111] dark:fill-[#222226] dark:stroke-[#E5E5E5]"
                strokeWidth="1.5"
              />
              <circle
                cx="32"
                cy="32"
                r="20"
                className="fill-none stroke-[#737373] dark:stroke-[#737373]"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              <circle
                cx="23"
                cy="27"
                r="6.5"
                className="fill-[#D4D4D0] stroke-[#111111] dark:fill-[#34343A] dark:stroke-[#F5F5F4]"
                strokeWidth="1.25"
              />
              <circle cx="23" cy="27" r="2.6" className="fill-[#111111] dark:fill-[#F5F5F4]" />
              <circle
                cx="41"
                cy="27"
                r="6.5"
                className="fill-[#D4D4D0] stroke-[#111111] dark:fill-[#34343A] dark:stroke-[#F5F5F4]"
                strokeWidth="1.25"
              />
              <circle cx="41" cy="27" r="2.6" className="fill-[#111111] dark:fill-[#F5F5F4]" />
              <circle
                cx="32"
                cy="42"
                r="6.5"
                className="fill-[#D4D4D0] stroke-[#111111] dark:fill-[#34343A] dark:stroke-[#F5F5F4]"
                strokeWidth="1.25"
              />
              <circle cx="32" cy="42" r="2.6" className="fill-[#111111] dark:fill-[#F5F5F4]" />
            </svg>
            <div>
              <p className="text-xs font-semibold tracking-tight">Kabel NYM</p>
              <p className="text-[11px] text-[#5C5C5C] dark:text-[#A3A3A3]">
                Selubung ganda
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <svg
              viewBox="0 0 64 64"
              className="h-12 w-12 shrink-0"
              aria-label="Penampang skematik kabel NYA"
            >
              <circle
                cx="32"
                cy="32"
                r="20"
                className="fill-[#E7E7E4] stroke-[#111111] dark:fill-[#222226] dark:stroke-[#E5E5E5]"
                strokeWidth="1.5"
              />
              <circle
                cx="32"
                cy="32"
                r="10"
                className="fill-[#111111] dark:fill-[#F5F5F4]"
              />
              <circle
                cx="32"
                cy="32"
                r="4"
                className="fill-[#F2F2F0] opacity-30 dark:fill-[#161618]"
              />
            </svg>
            <div>
              <p className="text-xs font-semibold tracking-tight">Kabel NYA</p>
              <p className="text-[11px] text-[#5C5C5C] dark:text-[#A3A3A3]">
                Inti tunggal PVC
              </p>
            </div>
          </div>
        </div>

        {/* Grafik skematik profil kenaikan suhu */}
        <div className="sm:col-span-7">
          <svg
            viewBox="0 0 260 120"
            className="h-auto w-full"
            aria-label="Ilustrasi kerangka grafik pengujian kenaikan suhu terhadap durasi beban"
          >
            {/* Sumbu utama */}
            <line
              x1="28"
              y1="14"
              x2="28"
              y2="96"
              className="stroke-[#525252] dark:stroke-[#737373]"
              strokeWidth="1"
            />
            <line
              x1="28"
              y1="96"
              x2="248"
              y2="96"
              className="stroke-[#525252] dark:stroke-[#737373]"
              strokeWidth="1"
            />

            {/* Garis bantu horizontal */}
            <line
              x1="28"
              y1="70"
              x2="248"
              y2="70"
              className="stroke-[#D4D4D0] dark:stroke-[#2C2C30]"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <line
              x1="28"
              y1="44"
              x2="248"
              y2="44"
              className="stroke-[#D4D4D0] dark:stroke-[#2C2C30]"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <line
              x1="28"
              y1="18"
              x2="248"
              y2="18"
              className="stroke-[#D4D4D0] dark:stroke-[#2C2C30]"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Tiga lintasan kurva skematik untuk 3 sampel uji */}
            <path
              d="M 28 88 C 72 82, 112 52, 162 40 C 194 33, 224 29, 246 28"
              fill="none"
              className="stroke-[#111111] dark:stroke-[#F5F5F4]"
              strokeWidth="1.75"
            />
            <path
              d="M 28 88 C 74 84, 118 60, 166 50 C 196 44, 224 41, 246 40"
              fill="none"
              className="stroke-[#5C5C5C] dark:stroke-[#A3A3A3]"
              strokeWidth="1.4"
              strokeDasharray="5 3"
            />
            <path
              d="M 28 88 C 78 86, 122 68, 170 61 C 200 56, 226 54, 246 53"
              fill="none"
              className="stroke-[#8C8C88] dark:stroke-[#66666C]"
              strokeWidth="1.25"
              strokeDasharray="2 3"
            />

            {/* Label sumbu */}
            <text
              x="138"
              y="112"
              textAnchor="middle"
              className="fill-[#5C5C5C] font-mono text-[8.5px] dark:fill-[#A3A3A3]"
            >
              Durasi Pengujian Beban
            </text>
            <text
              x="10"
              y="56"
              textAnchor="middle"
              transform="rotate(-90 10 56)"
              className="fill-[#5C5C5C] font-mono text-[8.5px] dark:fill-[#A3A3A3]"
            >
              Suhu (°C)
            </text>
          </svg>
        </div>
      </div>

      {/* Baris sampel merek (tanpa pill) */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#D8D8D4] pt-3 text-[11px] text-[#525252] dark:border-[#2C2C30] dark:text-[#A3A3A3]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono">
          <span>Eterna</span>
          <span aria-hidden="true">·</span>
          <span>Supreme</span>
          <span aria-hidden="true">·</span>
          <span>Hakamitsu</span>
        </div>
        <span className="font-mono text-[10.5px] opacity-80">
          Kurva ilustratif metode uji
        </span>
      </div>
    </div>
  );
};

export const FifoWorkflowDiagram: React.FC<DiagramProps> = ({ compact = false }) => {
  const steps = [
    { no: '01', label: 'Barang Masuk', note: 'Terima & verifikasi' },
    { no: '02', label: 'Inspeksi Fisik', note: 'Checklist kondisi' },
    { no: '03', label: 'Pencatatan Excel', note: 'Input batch & tgl' },
    { no: '04', label: 'Rotasi FIFO', note: 'Urutan keluar awal' },
    { no: '05', label: 'Laporan Stok', note: 'Audit & barang rusak' },
  ];

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F2F2F0] text-[#111111] dark:bg-[#161618] dark:text-[#F5F5F4] ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      {/* Header diagram */}
      <div className="flex items-center justify-between gap-4 border-b border-[#D8D8D4] pb-3 dark:border-[#2C2C30]">
        <span className="font-mono text-[11px] tracking-tight text-[#525252] dark:text-[#A3A3A3]">
          Alur Kontrol Inventaris
        </span>
        <span className="font-mono text-[11px] tabular-nums text-[#525252] dark:text-[#A3A3A3]">
          FIFO / Excel
        </span>
      </div>

      {/* Tahapan alur berurutan */}
      <div className="my-5 flex flex-1 flex-col justify-center gap-2">
        {steps.map((step, idx) => (
          <div
            key={step.no}
            className="grid grid-cols-12 items-center border-b border-[#E0E0DC] py-1.5 last:border-b-0 dark:border-[#242428]"
          >
            <span className="col-span-2 font-mono text-[11px] tabular-nums text-[#666666] dark:text-[#8C8C92]">
              {step.no}
            </span>
            <span className="col-span-5 text-xs font-medium tracking-tight text-[#111111] dark:text-[#F5F5F4]">
              {step.label}
            </span>
            <span className="col-span-5 flex items-center justify-end gap-2 text-right font-mono text-[10.5px] text-[#5C5C5C] dark:text-[#A3A3A3]">
              <span>{step.note}</span>
              {idx < steps.length - 1 && (
                <span aria-hidden="true" className="text-[#888884] dark:text-[#66666C]">
                  ↓
                </span>
              )}
            </span>
          </div>
        ))}
      </div>

      {/* Footer tabel skematik */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D8D8D4] pt-3 font-mono text-[11px] text-[#525252] dark:border-[#2C2C30] dark:text-[#A3A3A3]">
        <span>Gudang Transit</span>
        <span aria-hidden="true">·</span>
        <span>Logistik Pangan</span>
        <span aria-hidden="true">·</span>
        <span>Berita Acara</span>
      </div>
    </div>
  );
};
