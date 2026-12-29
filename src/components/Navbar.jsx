import { BookOpen } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#FAF8F5]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-900 text-amber-300 shadow-sm">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <p className="font-serif text-lg font-bold leading-tight text-emerald-950">
              Sawtul Qur'an Hausa
            </p>
            <p className="text-[11px] font-medium uppercase tracking-widest text-stone-500">
              Word-to-Word Qur'an
            </p>
          </div>
        </div>

        <nav className="hidden items-center gap-6 text-sm font-medium text-stone-600 sm:flex">
          <a href="#library" className="transition hover:text-emerald-900">
            30 Juz Library
          </a>
          <a href="#about" className="transition hover:text-emerald-900">
            About
          </a>
        </nav>
      </div>
    </header>
  );
}