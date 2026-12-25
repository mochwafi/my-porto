import React from 'react';
import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-md border border-[#262626] bg-[#111111] px-4 py-2.5 text-[13px] font-medium text-[#FAFAFA] shadow-lg transition-all duration-200 dark:border-[#E5E5E5] dark:bg-[#F5F5F4] dark:text-[#111111]"
    >
      <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
      <span>{message}</span>
    </div>
  );
};
