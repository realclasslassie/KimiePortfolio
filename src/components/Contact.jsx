import { useState } from 'react';

export default function Contact({ profile }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please enter a message.';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const response = await fetch('https://formspree.io/f/xpprdwee', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
      } else {
        setErrors({
          message: 'Something went wrong sending your message. Please try again.',
        });
      }
    } catch {
      setErrors({
        message: 'Network error. Please check your connection and try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitted) setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="font-segoe mx-auto max-w-5xl px-4 py-14 sm:px-6"
    >
      <div className="text-center">
        <span className="rounded-full border border-red-300 bg-red-50 px-3 py-1 text-xs font-bold tracking-wider text-red-800 uppercase dark:border-red-900 dark:bg-red-950/60 dark:text-red-400">
          Get In Touch
        </span>
        <h2 className="mt-3 text-3xl font-extrabold text-zinc-900 dark:text-white">
          Contact <span className="text-red-700 dark:text-red-500">Me</span>
        </h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Have a question, project idea, or opportunity? Send a message straight to my inbox.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 rounded-xl border-2 border-red-200 bg-white p-6 text-left shadow-md dark:border-red-900/80 dark:bg-[#121216] sm:p-9 md:grid-cols-12">
        {/* Direct Links Column */}
        <div className="flex flex-col justify-between rounded-xl border-2 border-dashed border-red-300 bg-red-50/70 p-5 dark:border-red-800/80 dark:bg-[#1d1114] md:col-span-5">
          <div>
            <h3 className="text-base font-bold text-red-800 dark:text-red-400">
              Direct Channels
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-sm">
              Prefer reaching out directly? Use any of the channels below:
            </p>

            <ul className="mt-4 space-y-3 text-xs text-zinc-800 dark:text-zinc-200 sm:text-sm">
              <li>
                📧 <strong>Email:</strong>{' '}
                <a
                  href={profile.emailComposeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-red-700 hover:underline dark:text-red-400"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                💬 <strong>Messenger:</strong>{' '}
                <a
                  href={profile.messengerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-red-700 hover:underline dark:text-red-400"
                >
                  Message on Facebook
                </a>
              </li>
              <li>
                🔗 <strong>LinkedIn:</strong>{' '}
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-red-700 hover:underline dark:text-red-400"
                >
                  Kimie Lorine E.
                </a>
              </li>
              <li>
                💻 <strong>GitHub:</strong>{' '}
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-red-700 hover:underline dark:text-red-400"
                >
                  @{profile.githubUsername}
                </a>
              </li>
            </ul>
          </div>

          <p className="mt-6 text-xs italic text-zinc-500 dark:text-zinc-400">
            📍 Based in {profile.location}
          </p>
        </div>

        {/* Formspree Contact Form Column */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4 md:col-span-7">
          {submitted && (
            <div className="rounded-lg border border-emerald-400 bg-emerald-50 p-3.5 text-xs font-semibold text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 sm:text-sm">
              ✓ Message sent! Thanks for reaching out—it has been delivered to Kimie&apos;s inbox.
            </div>
          )}

          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-bold tracking-wide text-zinc-800 uppercase dark:text-zinc-200"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Juan Dela Cruz"
              className="mt-1.5 w-full rounded-md border border-red-300 bg-white px-3.5 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-red-600 focus:outline-none dark:border-red-900/80 dark:bg-[#1a1114] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-red-500"
            />
            {errors.name && (
              <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-bold tracking-wide text-zinc-800 uppercase dark:text-zinc-200"
            >
              Your Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-md border border-red-300 bg-white px-3.5 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-red-600 focus:outline-none dark:border-red-900/80 dark:bg-[#1a1114] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-red-500"
            />
            {errors.email && (
              <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-bold tracking-wide text-zinc-800 uppercase dark:text-zinc-200"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              className="mt-1.5 w-full rounded-md border border-red-300 bg-white px-3.5 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-red-600 focus:outline-none dark:border-red-900/80 dark:bg-[#1a1114] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-red-500"
            />
            {errors.message && (
              <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-md border border-red-800 bg-red-700 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-60 dark:border-red-500 dark:bg-red-700 dark:hover:bg-red-600"
          >
            {isSubmitting ? 'Sending...' : '✉ Send Message'}
          </button>
        </form>
      </div>
    </section>
  );
}