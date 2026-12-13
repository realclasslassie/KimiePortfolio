export default function Skills({ skills }) {
  return (
    <section
      id="skills"
      className="font-segoe border-y border-red-200 bg-red-50/40 py-14 transition-colors dark:border-red-950/80 dark:bg-[#0d0d11]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <span className="rounded-full border border-red-300 bg-white px-3 py-1 text-xs font-bold tracking-wider text-red-800 uppercase dark:border-red-900 dark:bg-[#1d1114] dark:text-red-400">
            Capabilities
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-zinc-900 dark:text-white">
            Technical, Creative &amp;{' '}
            <span className="text-red-700 dark:text-red-500">Soft Skills</span>
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Tools, technologies, and strengths I bring into software and design projects.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {skills.map(({ id, title, items }) => (
            <div
              key={id}
              className="rounded-xl border-2 border-red-200 bg-white p-6 text-left shadow-sm transition hover:border-red-400 dark:border-red-900/70 dark:bg-[#121216] dark:hover:border-red-600"
            >
              <h3 className="border-b border-red-200 pb-2.5 text-lg font-bold text-red-800 dark:border-red-900/60 dark:text-red-400">
                {title}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-zinc-800 dark:border-red-900/70 dark:bg-[#1d1114] dark:text-zinc-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}