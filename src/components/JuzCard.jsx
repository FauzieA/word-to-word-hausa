import { Play, Pause, Download, Clock, Info } from "lucide-react";

export default function JuzCard({
  juz,
  isActive,
  isPlaying,
  onPlayToggle,
  onShowInfo,
}) {
  const hasAudio = Boolean(juz.audioUrl);

  return (
    <div
      className={`group flex flex-col justify-between rounded-2xl border p-5 transition-all ${
        isActive
          ? "border-emerald-700 bg-emerald-50/60 shadow-sm"
          : "border-stone-200/90 bg-white hover:border-emerald-300 hover:shadow-sm"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <span
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold ${
              isActive
                ? "bg-emerald-900 text-amber-300"
                : "bg-stone-100 text-stone-700 group-hover:bg-emerald-100 group-hover:text-emerald-900"
            }`}
          >
            {juz.id}
          </span>

          <div className="flex items-center gap-2">
            <span className="font-arabic text-xl text-emerald-900" dir="rtl">
              {juz.arabic}
            </span>
            <button
              type="button"
              onClick={() => onShowInfo(juz)}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-stone-400 transition hover:bg-emerald-100 hover:text-emerald-900 cursor-pointer"
              title="View all Surahs in this Juz"
            >
              <Info className="h-4 w-4" />
            </button>
          </div>
        </div>

        <h3 className="mt-4 font-serif text-lg font-bold text-stone-900">
          Juz {juz.id}: {juz.name}
        </h3>
        <p className="mt-1 text-xs text-stone-500">{juz.surahs}</p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
        <div className="flex items-center gap-1.5 text-xs text-stone-500">
          <Clock className="h-3.5 w-3.5" />
          <span>{hasAudio ? `${juz.duration} • ${juz.size}` : "Coming soon"}</span>
        </div>

        <div className="flex items-center gap-2">
          {hasAudio ? (
            <>
              <button
                type="button"
                onClick={() => onPlayToggle(juz)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-900 text-white transition hover:bg-emerald-800 cursor-pointer"
                title={isActive && isPlaying ? "Pause" : "Play"}
              >
                {isActive && isPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4 translate-x-[1px]" />
                )}
              </button>
              <a
                href={juz.audioUrl}
                download={`Juz-${juz.id}-Hausa.mp3`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 text-stone-700 transition hover:border-emerald-700 hover:bg-emerald-50 hover:text-emerald-900"
                title="Download MP3"
              >
                <Download className="h-4 w-4" />
              </a>
            </>
          ) : (
            <span className="rounded-full bg-stone-100 px-2.5 py-1 text-[11px] font-medium text-stone-400">
              Pending
            </span>
          )}
        </div>
      </div>
    </div>
  );
}