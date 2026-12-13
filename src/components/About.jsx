export default function About({ profile, assets, education = [], experience }) {
  const {
    name,
    subtitle,
    bio,
    birthday,
    gender,
    location,
    phone,
    emailComposeUrl,
    messengerUrl,
    linkedinUrl,
    githubUrl,
    githubUsername,
  } = profile;

  return (
    <section
      id="about"
      className="font-segoe mx-auto max-w-5xl px-4 py-14 sm:px-6"
    >
      <div className="text-center">
        <span className="rounded-full border border-red-300 bg-red-50 px-3 py-1 text-xs font-bold tracking-wider text-red-800 uppercase dark:border-red-900 dark:bg-red-950/60 dark:text-red-400">
          Profile &amp; Background
        </span>
        <h2 className="mt-3 text-3xl font-extrabold text-zinc-900 dark:text-white">
          About the <span className="text-red-700 dark:text-red-500">Author</span>
        </h2>
      </div>

      {/* Two-Column Resume Card */}
      <div className="mt-8 flex flex-col gap-8 rounded-xl border-2 border-red-200 bg-white p-6 text-left shadow-md dark:border-red-900/80 dark:bg-[#121216] sm:p-9 md:flex-row">
        {/* Left Column: Photo, Send Message & Dashed Contact Box */}
        <div className="flex flex-col md:w-[33%] md:shrink-0">
          <img
            src={assets.profilePic}
            alt="Kimie Lorine's Photo"
            onError={(e) => {
              e.currentTarget.src = assets.zaneLogo;
            }}
            className="mx-auto aspect-square w-full max-w-60 rounded-xl border-3 border-red-700 bg-zinc-950 object-cover shadow-sm dark:border-red-500"
          />

          <a
            href={messengerUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 block rounded-md border border-red-800 bg-red-700 px-4 py-2.5 text-center text-sm font-bold text-white transition hover:bg-red-800 dark:border-red-500 dark:bg-red-800 dark:hover:bg-red-700"
          >
            ✉ Send Message
          </a>

          {/* Dashed Contact & Info Box */}
          <div className="mt-4 rounded-xl border-2 border-dashed border-red-300 bg-red-50/70 p-4 dark:border-red-800/80 dark:bg-[#1d1114]">
            <h3 className="text-sm font-bold tracking-wide text-red-800 uppercase dark:text-red-400">
              Contact &amp; Info
            </h3>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-200 sm:text-sm">
              <li>
                🎂 <strong>Birthday:</strong> {birthday}
              </li>
              <li>
                👤 <strong>Gender:</strong> {gender}
              </li>
              <li>
                📍 <strong>Address:</strong> {location}
              </li>
              <li>
                📞 <strong>Phone:</strong> {phone}
              </li>
              <li>
                ✉️ <strong>Email:</strong>{' '}
                <a
                  href={emailComposeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-red-700 hover:underline dark:text-red-400"
                >
                  My Email
                </a>
              </li>
              <li className="flex items-center gap-1.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                  className="shrink-0 text-red-700 dark:text-red-400"
                >
                  <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
                </svg>
                <span>
                  <strong>LinkedIn:</strong>{' '}
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-red-700 hover:underline dark:text-red-400"
                  >
                    View Profile
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-1.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                  className="shrink-0 text-red-700 dark:text-red-400"
                >
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
                </svg>
                <span>
                  <strong>GitHub:</strong>{' '}
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-red-700 hover:underline dark:text-red-400"
                  >
                    @{githubUsername || 'realclasslassie'}
                  </a>
                </span>
              </li>
              <li>
                🎨 <strong>Portfolio:</strong>{' '}
                <a
                  href="#projects"
                  className="font-semibold text-red-700 hover:underline dark:text-red-400"
                >
                  View Work
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column: Name, Bio, Education & Experience */}
        <div className="flex flex-1 flex-col justify-center">
          <h3 className="text-2xl font-extrabold text-red-800 dark:text-red-500 sm:text-3xl">
            {name}
          </h3>
          <p className="mt-1 text-sm italic text-zinc-600 dark:text-zinc-400 sm:text-base">
            {subtitle}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200 sm:text-base">
            {bio}
          </p>

          <hr className="my-5 border-red-200 dark:border-red-900/70" />

          {/* Education Section */}
          <h4 className="text-lg font-bold text-red-800 dark:text-red-400">
            Education
          </h4>

          <div className="mt-3 space-y-3">
            {education.map(({ id, school, program, period, location: schoolLocation, honors }) => (
              <div
                key={id}
                className="rounded-lg border border-red-200 bg-red-50/40 p-3.5 dark:border-red-900/60 dark:bg-[#1a1114]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong className="text-sm text-zinc-900 dark:text-white sm:text-base">
                    {school}
                  </strong>
                  <span className="rounded bg-red-800/90 px-2 py-0.5 text-xs font-semibold text-white">
                    {period}
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-semibold text-red-800 dark:text-red-300 sm:text-sm">
                  {program}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {schoolLocation}
                </p>
                {honors && honors.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {honors.map((honor) => (
                      <span
                        key={honor}
                        className="rounded border border-red-200 bg-white px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-red-900/70 dark:bg-[#121216] dark:text-zinc-300"
                      >
                        {honor}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <hr className="my-5 border-red-200 dark:border-red-900/70" />

          {/* Work Experience & Accomplishments */}
          <h4 className="text-lg font-bold text-red-800 dark:text-red-400">
            Work Experience &amp; Accomplishments
          </h4>

          <div className="mt-3 space-y-3">
            {experience.map(
              ({ id, company, badgePrimary, badgeAward, role, bullets }) => (
                <div
                  key={id}
                  className="rounded-lg border border-red-200 bg-red-50/50 p-4 dark:border-red-900/60 dark:bg-[#1a1114]"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <strong className="text-sm text-zinc-900 dark:text-white sm:text-base">
                      {company}
                    </strong>
                    <span className="rounded bg-red-700 px-2 py-0.5 text-xs font-semibold text-white dark:bg-red-800">
                      {badgePrimary}
                    </span>
                    {badgeAward && (
                      <span className="rounded bg-amber-400 px-2 py-0.5 text-xs font-bold text-zinc-950">
                        {badgeAward}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs font-medium text-zinc-600 dark:text-zinc-400 sm:text-sm">
                    {role}
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-200 sm:text-sm">
                    {bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}