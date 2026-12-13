import { useState, useMemo } from 'react';

const TECH_CATEGORIES = [
  'All',
  'Software & Cloud',
  'OutSystems',
  'SQL',
  'Embedded',
  'Research',
];

const CREATIVE_CATEGORIES = [
  'All',
  '🏆 Awarded Illustration',
  'UI/UX Design',
  'Illustration & Design',
  '3D / Animation',
];

export default function Projects({
  projects,
  creativeWorks = [],
  onSelectProject,
}) {
  const [selectedTechCategory, setSelectedTechCategory] = useState('All');
  const [techSearchQuery, setTechSearchQuery] = useState('');

  const [selectedCreativeCategory, setSelectedCreativeCategory] = useState('All');
  const [creativeSearchQuery, setCreativeSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedTechCategory === 'All' ||
        project.category === selectedTechCategory;
      const query = techSearchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.summary.toLowerCase().includes(query) ||
        project.tags.some((tag) => tag.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [projects, selectedTechCategory, techSearchQuery]);

  const filteredCreativeWorks = useMemo(() => {
    return creativeWorks.filter((work) => {
      const matchesCategory =
        selectedCreativeCategory === 'All' ||
        work.category === selectedCreativeCategory;
      const query = creativeSearchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        work.title.toLowerCase().includes(query) ||
        work.summary.toLowerCase().includes(query) ||
        work.tags.some((tag) => tag.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [creativeWorks, selectedCreativeCategory, creativeSearchQuery]);

  return (
    <section
      id="projects"
      className="font-segoe mx-auto max-w-5xl px-4 py-14 sm:px-6"
    >
      {/* Part 1: Technical, Cloud, Hardware & Research Projects */}
      <div className="text-center">
        <span className="rounded-full border border-red-300 bg-red-50 px-3 py-1 text-xs font-bold tracking-wider text-red-800 uppercase dark:border-red-900 dark:bg-red-950/60 dark:text-red-400">
          Engineering &amp; Coursework
        </span>
        <h2 className="mt-3 text-3xl font-extrabold text-zinc-900 dark:text-white">
          Technical &amp; Research{' '}
          <span className="text-red-700 dark:text-red-500">Projects</span>
        </h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Filter across software, cloud infrastructure, OutSystems, SQL, Arduino hardware, and research.
        </p>
      </div>

      {/* Technical Filter Pills & Search Input */}
      <div className="mt-8 flex flex-col items-center justify-between gap-4 lg:flex-row">
        <div className="flex flex-wrap justify-center gap-2">
          {TECH_CATEGORIES.map((category) => {
            const isActive = selectedTechCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedTechCategory(category)}
                className={`rounded-md border px-3 py-1.5 text-xs font-bold transition ${
                  isActive
                    ? 'border-red-800 bg-red-700 text-white shadow-xs dark:border-red-500 dark:bg-red-700'
                    : 'border-red-200 bg-white text-zinc-700 hover:border-red-400 hover:text-red-700 dark:border-red-900/70 dark:bg-[#121216] dark:text-zinc-300 dark:hover:border-red-600 dark:hover:text-red-400'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <input
          type="text"
          value={techSearchQuery}
          onChange={(e) => setTechSearchQuery(e.target.value)}
          placeholder="Search projects or tech..."
          aria-label="Search technical projects"
          className="w-full rounded-md border border-red-300 bg-white px-3.5 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-red-600 focus:outline-none dark:border-red-900/80 dark:bg-[#121216] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-red-500 lg:w-60"
        />
      </div>

      {/* Technical Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="mt-8 rounded-xl border-2 border-dashed border-red-300 p-10 text-center dark:border-red-900/70">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            No projects matched &ldquo;{techSearchQuery}&rdquo;. Try clearing your search!
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => {
            const { id, title, category, subtitle, summary, tags } = project;
            return (
              <article
                key={id}
                className="flex flex-col justify-between rounded-xl border-2 border-red-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-red-400 dark:border-red-900/70 dark:bg-[#121216] dark:hover:border-red-600"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded bg-red-700 px-2.5 py-0.5 text-xs font-bold text-white dark:bg-red-900 dark:text-red-200">
                      {category}
                    </span>
                    <span className="text-xs italic text-zinc-500 dark:text-zinc-400">
                      {subtitle}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-zinc-900 dark:text-red-400">
                    {title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-medium text-zinc-800 dark:border-red-900/60 dark:bg-[#1d1114] dark:text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-red-100 pt-4 dark:border-red-950">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="w-full rounded-md border border-red-800 bg-red-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-800 dark:border-red-600/80 dark:bg-red-900/90 dark:hover:bg-red-700"
                  >
                    Inspect Project Details →
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Part 2: Separate Creative & 3D Works Section */}
      {creativeWorks.length > 0 && (
        <div className="mt-16 border-t border-red-200 pt-14 dark:border-red-950/80">
          <div className="text-center">
            <span className="rounded-full border border-red-300 bg-red-50 px-3 py-1 text-xs font-bold tracking-wider text-red-800 uppercase dark:border-red-900 dark:bg-red-950/60 dark:text-red-400">
              Art, UI/UX &amp; Animation
            </span>
            <h3 className="mt-3 text-2xl font-extrabold text-zinc-900 dark:text-white sm:text-3xl">
              Creative &amp;{' '}
              <span className="text-red-700 dark:text-red-500">Digital Works</span>
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Illustration, character concept art, UI/UX design, Roblox Studio animation, and Blender 3D rigging.
            </p>
          </div>

          {/* Creative Filter Pills & Search Input */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 lg:flex-row">
            <div className="flex flex-wrap justify-center gap-2">
              {CREATIVE_CATEGORIES.map((category) => {
                const isActive = selectedCreativeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCreativeCategory(category)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-bold transition ${
                      isActive
                        ? 'border-red-800 bg-red-700 text-white shadow-xs dark:border-red-500 dark:bg-red-700'
                        : 'border-red-200 bg-white text-zinc-700 hover:border-red-400 hover:text-red-700 dark:border-red-900/70 dark:bg-[#121216] dark:text-zinc-300 dark:hover:border-red-600 dark:hover:text-red-400'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <input
              type="text"
              value={creativeSearchQuery}
              onChange={(e) => setCreativeSearchQuery(e.target.value)}
              placeholder="Search creative works or tools..."
              aria-label="Search creative works"
              className="w-full rounded-md border border-red-300 bg-white px-3.5 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-red-600 focus:outline-none dark:border-red-900/80 dark:bg-[#121216] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-red-500 lg:w-60"
            />
          </div>

          {/* Creative Works Grid */}
          {filteredCreativeWorks.length === 0 ? (
            <div className="mt-8 rounded-xl border-2 border-dashed border-red-300 p-10 text-center dark:border-red-900/70">
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                No creative works matched &ldquo;{creativeSearchQuery}&rdquo;. Try clearing your search!
              </p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCreativeWorks.map((work) => {
                const { id, title, category, subtitle, summary, tags } = work;
                return (
                  <article
                    key={id}
                    className="flex flex-col justify-between rounded-xl border-2 border-red-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-red-400 dark:border-red-900/70 dark:bg-[#140e10] dark:hover:border-red-500"
                  >
                    <div>
                      <span className="inline-block rounded bg-red-800 px-2.5 py-0.5 text-[11px] font-bold text-white dark:bg-red-950 dark:text-red-300">
                        {category}
                      </span>

                      <h4 className="mt-3 text-lg font-bold text-zinc-900 dark:text-red-400">
                        {title}
                      </h4>

                      <p className="mt-0.5 text-xs italic text-zinc-500 dark:text-zinc-400">
                        {subtitle}
                      </p>

                      <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-sm">
                        {summary}
                      </p>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-red-200 bg-red-50 px-2 py-0.5 text-[11px] font-medium text-zinc-800 dark:border-red-900/60 dark:bg-[#1d1114] dark:text-zinc-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 border-t border-red-100 pt-3.5 dark:border-red-950">
                      <button
                        type="button"
                        onClick={() => onSelectProject(work)}
                        className="w-full rounded-md border border-red-300 bg-red-50 px-3.5 py-2 text-xs font-bold text-red-800 transition hover:bg-red-100 dark:border-red-800 dark:bg-[#1d1114] dark:text-red-300 dark:hover:border-red-500"
                      >
                        View Details →
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}