import { useState } from 'react';

export default function ZaneAssistant({
  assets,
  profile,
  chatOptions,
  isOpen,
  setIsOpen,
}) {
  const [selectedOption, setSelectedOption] = useState(chatOptions[0]);
  const [videoError, setVideoError] = useState(false);

  return (
    <div className="font-segoe fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {/* Visual Novel / Game Dialogue Window */}
      {isOpen && (
        <div className="mb-3 flex w-[calc(100vw-2rem)] max-w-95 flex-col overflow-hidden rounded-md border-2 border-red-600 bg-white shadow-[0_0_25px_rgba(220,38,38,0.28)] dark:border-red-500 dark:bg-[#0c0c10]">
          {/* Game System Titlebar */}
          <div className="flex items-center justify-between border-b-2 border-red-700 bg-linear-to-r from-[#1a0508] via-red-950 to-[#2b090e] px-3.5 py-2 text-white">
            <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-red-300 uppercase">
              <span className="text-red-500">◈</span>
              <span>ASSISTANT</span>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Minimize Zane Window"
              title="Minimize"
              className="rounded-xs border border-red-500/60 bg-black/40 px-2 py-0.5 font-mono text-xs font-bold text-red-200 transition hover:bg-red-700 hover:text-white"
            >
              _
            </button>
          </div>

          {/* Character Sprite / Video Stage */}
          <div className="relative bg-[#09090b] p-3 pb-0">
            <div className="relative overflow-hidden rounded-xs border-2 border-red-800 bg-black dark:border-red-700/80">
              {/* Top-left HUD badge */}
              <span className="absolute top-2 left-2 z-10 border border-red-500/70 bg-black/75 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-red-400 uppercase">
                ● LIVE FEED
              </span>

              {!videoError ? (
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  onError={() => setVideoError(true)}
                  className="aspect-video w-full object-cover"
                >
                  <source src={assets.zaneVideo} type="video/mp4" />
                </video>
              ) : (
                <div className="flex aspect-video items-center justify-center bg-[#12080a]">
                  <img
                    src={assets.zaneLogo}
                    alt="Zane Fender"
                    className="h-24 w-24 rounded-xs border-2 border-red-500 object-cover"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Visual Novel Dialogue Box & Nameplate */}
          <div className="bg-zinc-50 p-3.5 pt-5 dark:bg-[#0c0c10]">
            <div className="relative rounded-xs border-2 border-red-700 bg-white p-3.5 pt-4 text-left shadow-inner dark:border-red-600 dark:bg-[#160b0e]">
              {/* Overlapping VN Speaker Nameplate */}
              <div className="absolute -top-3.5 left-3 border border-red-500 bg-red-800 px-3 py-0.5 font-mono text-xs font-extrabold tracking-widest text-white uppercase shadow-xs dark:bg-red-700">
                Zane Fender
              </div>

              {/* Dialogue Text */}
              <p className="font-georgia pr-3 text-xs leading-relaxed text-zinc-900 dark:text-zinc-100 sm:text-sm">
                {selectedOption.reply}
              </p>

              {/* Blinking VN Next-Line Cursor */}
              <span
                aria-hidden="true"
                className="absolute right-2.5 bottom-1.5 animate-pulse font-mono text-xs text-red-600 dark:text-red-400"
              >
                ▼
              </span>
            </div>

            {/* Visual Novel Choice Menu */}
            <div className="mt-3 space-y-1.5">
              <div className="font-mono text-[10px] font-bold tracking-wider text-zinc-500 uppercase dark:text-red-400/80">
                Select Dialogue Option:
              </div>

              {chatOptions.map((option) => {
                const isSelected = selectedOption.id === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedOption(option)}
                    className={`flex w-full items-center gap-2 rounded-xs border px-3 py-1.5 text-left text-xs font-semibold transition ${
                      isSelected
                        ? 'border-red-500 bg-red-800 text-white shadow-xs dark:bg-red-800/90'
                        : 'border-red-300 bg-white text-zinc-800 hover:border-red-600 hover:bg-red-50 dark:border-red-900/80 dark:bg-[#141419] dark:text-zinc-200 dark:hover:border-red-500 dark:hover:bg-[#1f1014]'
                    }`}
                  >
                    <span className="font-mono text-[10px] text-red-500 dark:text-red-400">
                      {isSelected ? '▶' : '▷'}
                    </span>
                    <span>{option.question}</span>
                  </button>
                );
              })}

              <a
                href={profile.musicUrl}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center gap-2 rounded-xs border border-red-300 bg-white px-3 py-1.5 text-left text-xs font-semibold text-zinc-800 transition hover:border-red-600 hover:bg-red-50 dark:border-red-900/80 dark:bg-[#141419] dark:text-zinc-200 dark:hover:border-red-500 dark:hover:bg-[#1f1014]"
              >
                <span className="font-mono text-[10px] text-red-500 dark:text-red-400">
                  ♪
                </span>
                <span>What&apos;s your favorite music?</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Game-Style Floating Portrait Launcher */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Minimize Zane Window' : 'Open Zane Window'}
          className="flex items-center gap-2.5 rounded-md border-2 border-red-500 bg-[#14070a] p-1.5 pr-3.5 text-white shadow-[0_0_15px_rgba(220,38,38,0.35)] transition hover:scale-105 hover:border-red-400 hover:bg-red-950"
        >
          <img
            src={assets.zaneLogo}
            alt="Zane Fender"
            className="h-11 w-11 rounded-xs border border-red-500 bg-black object-cover"
          />
          <div className="text-left">
            <span className="block font-mono text-[10px] tracking-wider text-red-400 uppercase">
              {isOpen ? '▼ ACTIVE' : '◈ ASSISTANT'}
            </span>
            <span className="block text-xs font-extrabold tracking-wide text-white">
              {isOpen ? 'HIDE ZANE' : 'ZANE FENDER'}
            </span>
          </div>
        </button>
      </div>
    </div>
  );
}