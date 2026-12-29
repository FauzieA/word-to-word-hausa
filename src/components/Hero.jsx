import { Headphones } from "lucide-react";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-10 pt-12 text-center sm:px-6 sm:pt-16">
      <p className="mb-3 font-arabic text-2xl text-emerald-800/90" dir="rtl">
        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
      </p>
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-medium text-emerald-900">
        <Headphones className="h-3.5 w-3.5" />
        Complete 30 Juz Audio Library
      </div>
      <h1 className="mx-auto max-w-2xl font-serif text-3xl font-bold tracking-tight text-emerald-950 sm:text-5xl">
        Word-to-Word Qur'an Audio in Hausa
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base">
        Stream directly from your browser or download any Juz for offline study.
        Organized clearly from Juz 1 to Juz 30.
      </p>
    </section>
  );
}