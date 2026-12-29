import { Play, Pause, Download, X, RotateCcw, RotateCw } from "lucide-react";

function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export default function AudioPlayer({
  juz,
  t,
  isPlaying,
  currentTime,
  duration,
  playbackRate,
  onTogglePlay,
  onSkip,
  onSeek,
  onChangeRate,
  onClose,
}) {
  if (!juz) return null;

  const rates = [0.75, 1, 1.25, 1.5];

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 px-4 py-3 shadow-2xl backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Track Info */}
        <div className="flex items-center justify-between gap-3 sm:min-w-[210px]">
          <div>
            <p className="text-sm font-bold text-emerald-950">
              {t.juzLabel} {juz.id}: {juz.name}
            </p>
            <p className="text-xs text-stone-500">{juz.surahs}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700 sm:hidden"
            title="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Controls & Progress */}
        <div className="flex flex-1 items-center gap-2.5 sm:max-w-xl">
          <button
            type="button"
            onClick={() => onSkip(-15)}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-stone-200 text-stone-700 transition hover:border-emerald-700 hover:bg-emerald-50 hover:text-emerald-900 cursor-pointer"
            title={t.rewind}
            aria-label={t.rewind}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-900 text-white transition hover:bg-emerald-800 cursor-pointer"
            title={isPlaying ? t.pause : t.play}
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4 translate-x-[1px]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onSkip(15)}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-stone-200 text-stone-700 transition hover:border-emerald-700 hover:bg-emerald-50 hover:text-emerald-900 cursor-pointer"
            title={t.forward}
            aria-label={t.forward}
          >
            <RotateCw className="h-3.5 w-3.5" />
          </button>

          <span className="w-10 text-right text-xs tabular-nums text-stone-500">
            {formatTime(currentTime)}
          </span>
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={(e) => onSeek(Number(e.target.value))}
            className="audio-slider flex-1"
          />
          <span className="w-10 text-xs tabular-nums text-stone-500">
            {formatTime(duration)}
          </span>
        </div>

        {/* Speed & Download */}
        <div className="hidden items-center gap-3 sm:flex">
          <select
            value={playbackRate}
            onChange={(e) => onChangeRate(Number(e.target.value))}
            className="rounded-lg border border-stone-200 bg-stone-50 px-2 py-1 text-xs font-medium text-stone-700 outline-none focus:border-emerald-700"
          >
            {rates.map((rate) => (
              <option key={rate} value={rate}>
                {rate}x
              </option>
            ))}
          </select>

          <a
            href={juz.audioUrl}
            download={`Juz-${juz.id}-Hausa.mp3`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 text-stone-700 transition hover:border-emerald-700 hover:bg-emerald-50 hover:text-emerald-900"
            title={t.download}
          >
            <Download className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700 cursor-pointer"
            title="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}