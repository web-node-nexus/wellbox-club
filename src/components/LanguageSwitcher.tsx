import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../data/translations';

const languages: { code: Language; name: string; short: string }[] = [
  { code: 'en', name: 'English', short: 'EN' },
  { code: 'hi', name: 'हिंदी', short: 'HI' },
  { code: 'kn', name: 'ಕನ್ನಡ', short: 'KN' },
];

interface LanguageSwitcherProps {
  /** light = ivory marketing pages, dark = over photography */
  variant?: 'dark' | 'light';
  align?: 'start' | 'center' | 'end';
  compact?: boolean;
}

export default function LanguageSwitcher({
  variant = 'dark',
  align = 'end',
  compact = false,
}: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const alignClass =
    align === 'start' ? 'justify-start' : align === 'center' ? 'justify-center' : 'justify-end';

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (compact) {
    const current = languages.find(lang => lang.code === language) ?? languages[0];
    const trigger =
      variant === 'dark'
        ? 'border-white/25 text-[#FFF8EE] hover:border-[#F0C75E] hover:text-[#F0C75E]'
        : 'border-[#E8D5A3] text-[#1C1917] hover:border-[#C9A227] hover:text-[#C9A227]';
    const menu =
      variant === 'dark'
        ? 'bg-[#16110A] border-white/15 text-[#FFF8EE]'
        : 'bg-[#FFFCF6] border-[#E8D5A3] text-[#1C1917] shadow-[0_12px_28px_rgba(201,162,39,0.16)]';

    return (
      <div ref={rootRef} className={`relative flex items-center ${alignClass}`}>
        <button
          type="button"
          onClick={() => setOpen(value => !value)}
          aria-expanded={open}
          aria-haspopup="listbox"
          className={`shrink-0 min-h-9 px-2.5 text-[11px] tracking-[0.16em] uppercase border ${trigger}`}
        >
          {current.short}
        </button>
        {open && (
          <div
            role="listbox"
            className={`absolute top-[calc(100%+6px)] z-50 min-w-[8.5rem] border py-1 ${
              align === 'end' ? 'right-0' : 'left-0'
            } ${menu}`}
          >
            {languages.map(lang => (
              <button
                key={lang.code}
                type="button"
                role="option"
                aria-selected={language === lang.code}
                onClick={() => {
                  setLanguage(lang.code);
                  setOpen(false);
                }}
                className={`block w-full px-3 py-2 text-left text-sm ${
                  language === lang.code
                    ? variant === 'dark'
                      ? 'text-[#F0C75E]'
                      : 'text-[#C9A227]'
                    : 'hover:bg-[#F0C75E]/12'
                }`}
              >
                {lang.name}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`flex items-center ${alignClass} gap-2 flex-nowrap`}>
      {languages.map((lang) => {
        const active = language === lang.code;
        const base =
          'relative z-10 shrink-0 px-3 py-1.5 text-xs font-semibold rounded-full border transition-all whitespace-nowrap';
        const styles = variant === 'dark'
          ? active
            ? 'bg-[#FFF8EE] text-[#16110A] border-[#FFF8EE]'
            : 'bg-transparent text-[#FFF8EE]/80 border-white/25 hover:border-[#F0C75E] hover:text-[#F0C75E]'
          : active
            ? 'bg-[#1C1917] text-white border-[#1C1917]'
            : 'bg-transparent text-[#3F3A34] border-[#E8D5A3] hover:border-[#C9A227] hover:text-[#C9A227]';

        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => setLanguage(lang.code)}
            className={`${base} ${styles}`}
          >
            {lang.name}
          </button>
        );
      })}
    </div>
  );
}
