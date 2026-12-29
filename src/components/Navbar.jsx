import { BookOpen, Languages } from "lucide-react";

export default function Navbar({ t, language, onToggleLanguage }) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#FAF8F5]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-900 text-amber-300 shadow-sm">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <p className="font-serif text-lg font-bold leading-tight text-emerald-950">
              {t.brand}
            </p>
            <p className="text-[11px] font-medium uppercase tracking-widest text-stone-500">
              {t.tagline}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-6 text-sm font-medium text-stone-600 sm:flex">
            <a href="#library" className="transition hover:text-emerald-900">
              {t.navLibrary}
            </a>
            <a href="#about" className="transition hover:text-emerald-900">
              {t.navAbout}
            </a>
          </nav>

          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-800/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-emerald-950 shadow-2xs transition hover:border-emerald-700 hover:bg-emerald-50 cursor-pointer"
            aria-label="Switch language"
          >
            <Languages className="h-3.5 w-3.5 text-emerald-800" />
            <span>{language === "en" ? t.switchToHausa : t.switchToEnglish}</span>
          </button>
        </div>
      </div>
    </header>
  );
}