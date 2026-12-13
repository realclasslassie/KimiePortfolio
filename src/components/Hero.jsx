export default function Hero({ profile, assets, onOpenZane }) {
  const { name, subtitle, role, tagline } = profile;

  return (
    <section
      id="home"
      className="font-segoe mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:py-20"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left Column: Intro, Name, Role & CTAs */}
        <div className="text-left lg:col-span-7">
          <span className="inline-block rounded-full border border-red-300 bg-red-50 px-3.5 py-1 text-xs font-semibold tracking-wide text-red-800 dark:border-red-800/80 dark:bg-red-950/60 dark:text-red-300">
            {subtitle}
          </span>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            Hi, I&apos;m{' '}
            <span className="text-red-700 dark:text-red-500">{name}</span>
          </h1>

          <p className="mt-3 text-base font-semibold text-red-900 dark:text-red-300/90 sm:text-lg">
            {role}
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
            {tagline}
          </p>

          {/* Call-to-Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="rounded-md border border-red-800 bg-red-700 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-red-800 dark:border-red-500 dark:bg-red-700 dark:hover:bg-red-600"
            >
              View Projects
            </a>

            <a
              href="#about"
              className="rounded-md border border-red-300 bg-white px-5 py-2.5 text-sm font-bold text-red-800 transition hover:bg-red-50 dark:border-red-800 dark:bg-[#141418] dark:text-red-300 dark:hover:bg-red-950/60"
            >
              About &amp; Resume
            </a>

            <button
              type="button"
              onClick={onOpenZane}
              className="rounded-md border border-zinc-300 bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-800 transition hover:border-red-400 hover:text-red-700 dark:border-red-900/70 dark:bg-[#1a1114] dark:text-red-200 dark:hover:border-red-500"
            >
              💬 Ask Zane
            </button>
          </div>
        </div>

        {/* Right Column: Kimie's Featured Profile Card */}
        <div className="lg:col-span-5">
          <div className="rounded-xl border-2 border-red-300 bg-white p-6 shadow-md dark:border-red-900 dark:bg-[#121216]">
            <div className="flex items-center gap-4">
              <img
                src={assets.profilePic}
                alt="Kimie Lorine P. Escamos"
                className="h-20 w-20 shrink-0 rounded-xl border-2 border-red-700 bg-zinc-950 object-cover dark:border-red-500"
              />
              <div className="text-left">
                <span className="rounded bg-red-100 px-2 py-0.5 text-[11px] font-bold tracking-wider text-red-800 uppercase dark:bg-red-950 dark:text-red-400">
                  Developer &amp; Illustrator
                </span>
                <h2 className="mt-1.5 text-lg font-bold text-zinc-900 dark:text-white">
                  Kimie&apos;s Portfolio
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Asia Pacific College • IT251
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-lg border border-red-200 bg-red-50/70 p-4 text-left text-xs leading-relaxed text-zinc-800 dark:border-red-900/70 dark:bg-[#1d1114] dark:text-zinc-200 sm:text-sm">
              Showcasing my web development coursework, OutSystems &amp; SQL projects, UI/UX prototypes, and awarded graphic illustration works.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}