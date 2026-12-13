import { useEffect } from 'react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const { title, category, subtitle, details, tags, highlights, repoUrl } = project;

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="font-segoe fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border-2 border-red-400 bg-white p-6 text-left shadow-2xl dark:border-red-700 dark:bg-[#121216] sm:p-7"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="rounded bg-red-700 px-2.5 py-0.5 text-xs font-bold text-white dark:bg-red-900 dark:text-red-200">
              {category}
            </span>
            <h3
              id="project-modal-title"
              className="mt-2.5 text-xl font-extrabold text-zinc-900 dark:text-red-400 sm:text-2xl"
            >
              {title}
            </h3>
            <p className="mt-0.5 text-xs italic text-zinc-500 dark:text-zinc-400">
              {subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-md p-1.5 text-sm font-bold text-zinc-500 hover:bg-red-50 hover:text-red-700 dark:text-zinc-400 dark:hover:bg-red-950/60 dark:hover:text-red-400"
          >
            ✕
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
          {details}
        </p>

        <div className="mt-5">
          <h4 className="text-xs font-bold tracking-wider text-red-800 uppercase dark:text-red-400">
            Key Highlights
          </h4>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-medium text-zinc-800 dark:border-red-900/60 dark:bg-[#1d1114] dark:text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-red-100 pt-4 dark:border-red-950">
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-red-300 bg-red-50 px-4 py-2 text-xs font-bold text-red-800 transition hover:bg-red-100 dark:border-red-700 dark:bg-[#1d1114] dark:text-red-300 dark:hover:border-red-500"
            >
              View Link ↗
            </a>
          )}

          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-red-800 bg-red-700 px-5 py-2 text-xs font-bold text-white transition hover:bg-red-800 dark:border-red-600 dark:bg-red-800 dark:hover:bg-red-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}