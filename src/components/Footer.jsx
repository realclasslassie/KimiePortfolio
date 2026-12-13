export default function Footer({ profile }) {
  const { name, githubUrl, linkedinUrl, messengerUrl } = profile;

  return (
    <footer className="font-segoe border-t border-red-200 bg-white py-8 text-sm text-zinc-600 transition-colors dark:border-red-950 dark:bg-[#09090b] dark:text-zinc-400">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <p className="font-medium">
          Created by <span className="font-bold text-red-700 dark:text-red-400">{name}</span> • IT251
        </p>

        <div className="flex flex-wrap items-center gap-5 text-xs font-semibold">
          <a
            href="#home"
            className="text-zinc-700 transition hover:text-red-700 dark:text-zinc-300 dark:hover:text-red-400"
          >
            Back to Top ↑
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="text-zinc-700 transition hover:text-red-700 dark:text-zinc-300 dark:hover:text-red-400"
          >
            GitHub
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="text-zinc-700 transition hover:text-red-700 dark:text-zinc-300 dark:hover:text-red-400"
          >
            LinkedIn
          </a>
          <a
            href={messengerUrl}
            target="_blank"
            rel="noreferrer"
            className="text-zinc-700 transition hover:text-red-700 dark:text-zinc-300 dark:hover:text-red-400"
          >
            Messenger
          </a>
        </div>
      </div>
    </footer>
  );
}