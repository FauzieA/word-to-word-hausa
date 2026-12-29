import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import JuzCard from "./components/JuzCard";
import AudioPlayer from "./components/AudioPlayer";
import { JUZ_DATA } from "./data/juzData";
import { TRANSLATIONS } from "./data/translations";

const FILTER_RANGES = [
  { min: 1, max: 30 },
  { min: 1, max: 10 },
  { min: 11, max: 20 },
  { min: 21, max: 30 },
];

const normalize = (str) => str.toLowerCase().replace(/[-'’]/g, " ").trim();

export default function App() {
  const [language, setLanguage] = useState("en");
  const t = TRANSLATIONS[language];

  const [search, setSearch] = useState("");
  const [rangeIndex, setRangeIndex] = useState(0);
  const [infoJuz, setInfoJuz] = useState(null);

  const audioRef = useRef(null);
  const [activeJuz, setActiveJuz] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);

  const filteredJuz = useMemo(() => {
    const { min, max } = FILTER_RANGES[rangeIndex];
    const query = normalize(search);

    return JUZ_DATA.filter((juz) => {
      const inRange = juz.id >= min && juz.id <= max;
      if (!inRange) return false;
      if (!query) return true;

      const matchesBasic =
        `juz ${juz.id}`.includes(query) ||
        `juzu'i ${juz.id}`.includes(query) ||
        normalize(juz.name).includes(query) ||
        normalize(juz.surahs).includes(query);

      const matchesSurahList = juz.surahList?.some((surah) =>
        normalize(surah).includes(query)
      );

      return matchesBasic || matchesSurahList;
    });
  }, [search, rangeIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  const handlePlayToggle = (juz) => {
    const audio = audioRef.current;
    if (!audio || !juz.audioUrl) return;

    if (activeJuz?.id === juz.id) {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        audio.play();
        setIsPlaying(true);
      }
      return;
    }

    setActiveJuz(juz);
    setCurrentTime(0);
    setDuration(0);
    audio.src = juz.audioUrl;
    audio.playbackRate = playbackRate;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  const handleSkip = (deltaSeconds) => {
    const audio = audioRef.current;
    if (!audio) return;
    const maxDuration = Number.isFinite(audio.duration) ? audio.duration : duration;
    const nextTime = Math.max(
      0,
      Math.min(maxDuration || Infinity, (audio.currentTime || 0) + deltaSeconds)
    );
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleSeek = (value) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value;
      setCurrentTime(value);
    }
  };

  const handleClosePlayer = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setActiveJuz(null);
    setIsPlaying(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-28">
      <Navbar
        t={t}
        language={language}
        onToggleLanguage={() =>
          setLanguage((prev) => (prev === "en" ? "ha" : "en"))
        }
      />
      <Hero t={t} />

      <main id="library" className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-10 pr-4 text-sm text-stone-800 outline-none transition focus:border-emerald-700"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTER_RANGES.map((filter, idx) => (
              <button
                key={`${filter.min}-${filter.max}`}
                type="button"
                onClick={() => setRangeIndex(idx)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                  rangeIndex === idx
                    ? "bg-emerald-900 text-white"
                    : "border border-stone-200 bg-white text-stone-600 hover:border-emerald-300 hover:text-emerald-900"
                }`}
              >
                {t.filters[idx]}
              </button>
            ))}
          </div>
        </div>

        {filteredJuz.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredJuz.map((juz) => (
              <JuzCard
                key={juz.id}
                juz={juz}
                t={t}
                isActive={activeJuz?.id === juz.id}
                isPlaying={isPlaying}
                onPlayToggle={handlePlayToggle}
                onShowInfo={setInfoJuz}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-stone-300 py-16 text-center">
            <p className="text-sm text-stone-500">
              {t.noMatch} &ldquo;{search}&rdquo;. {t.noMatchHint}
            </p>
          </div>
        )}

        <section
          id="about"
          className="mt-16 rounded-2xl border border-stone-200 bg-white p-6 text-center sm:p-8"
        >
          <h2 className="font-serif text-xl font-bold text-emerald-950">
            {t.aboutTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-stone-600">
            {t.aboutBody}
          </p>
        </section>
      </main>

      {infoJuz && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
          onClick={() => setInfoJuz(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                  {t.juzLabel} {infoJuz.id}
                </p>
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  {infoJuz.name}
                </h3>
                <p className="mt-0.5 text-xs text-stone-500">
                  {infoJuz.surahList.length}{" "}
                  {infoJuz.surahList.length === 1
                    ? t.surahSingular
                    : t.surahPlural}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInfoJuz(null)}
                className="rounded-full p-1.5 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700 cursor-pointer"
                title="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 max-h-72 overflow-y-auto pr-1">
              <div className="flex flex-wrap gap-2">
                {infoJuz.surahList.map((surah) => (
                  <span
                    key={surah}
                    className="rounded-lg border border-stone-200 bg-[#FAF8F5] px-2.5 py-1 text-xs font-medium text-stone-700"
                  >
                    {surah}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <audio
        ref={audioRef}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => setIsPlaying(false)}
      />

      <AudioPlayer
        juz={activeJuz}
        t={t}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        playbackRate={playbackRate}
        onTogglePlay={() => activeJuz && handlePlayToggle(activeJuz)}
        onSkip={handleSkip}
        onSeek={handleSeek}
        onChangeRate={setPlaybackRate}
        onClose={handleClosePlayer}
      />
    </div>
  );
}