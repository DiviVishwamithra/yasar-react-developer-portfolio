import { useState } from "react";

function Contact() {
  const [formStatus, setFormStatus] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormStatus("Thank you for reaching out. I will get back to you soon.");
    event.currentTarget.reset();
  };

  return (
    <section
      id="contact"
      className="bg-white px-4 py-20 sm:px-6 lg:px-8"
      style={{ fontFamily: '"Roboto", sans-serif' }}
    >
      <style>
        {`
          @keyframes contactFadeSlide {
            from {
              opacity: 0;
              transform: translateY(18px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .contact-fade-slide {
            animation: contactFadeSlide 700ms ease-out both;
          }
        `}
      </style>

      <div className="mx-auto max-w-7xl">
        <div className="contact-fade-slide mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#00BFA5]">
            Contact
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Let&apos;s build something meaningful together
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            Have a project, collaboration, or opportunity in mind? Send a
            message and I&apos;ll respond as soon as possible.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <div className="contact-fade-slide rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="rounded-2xl bg-[#1E88E5] p-6 text-white sm:p-8">
              <h3 className="text-2xl font-bold">Get in touch</h3>
              <p className="mt-4 leading-7 text-white">
                I&apos;m open to frontend roles, freelance projects, and
                product-focused collaborations.
              </p>
            </div>

            <div className="mt-8 space-y-5">
              <a
                href="mailto:yasar@example.com"
                className="group flex items-start gap-4 rounded-2xl border border-slate-200 p-5 transition hover:border-[#1E88E5] hover:shadow-sm"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1E88E5]/10 text-[#1E88E5]">
                  <svg
                    aria-hidden="true"
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M4 6.75A2.75 2.75 0 0 1 6.75 4h10.5A2.75 2.75 0 0 1 20 6.75v10.5A2.75 2.75 0 0 1 17.25 20H6.75A2.75 2.75 0 0 1 4 17.25V6.75Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="m6.5 8 4.25 3.35a2 2 0 0 0 2.5 0L17.5 8"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>
                  <span className="block text-sm font-semibold uppercase tracking-wider text-slate-500">
                    Email
                  </span>
                  <span className="mt-1 block font-semibold text-slate-950 transition group-hover:text-[#1E88E5]">
                    yasar@example.com
                  </span>
                </span>
              </a>

              <a
                href="tel:+905551234567"
                className="group flex items-start gap-4 rounded-2xl border border-slate-200 p-5 transition hover:border-[#1E88E5] hover:shadow-sm"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFC107]/20 text-slate-950">
                  <svg
                    aria-hidden="true"
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M8.4 5.6 9.7 8.5a1.6 1.6 0 0 1-.35 1.8l-.95.95a12.15 12.15 0 0 0 4.35 4.35l.95-.95a1.6 1.6 0 0 1 1.8-.35l2.9 1.3a1.6 1.6 0 0 1 .95 1.65v1.15A1.6 1.6 0 0 1 17.65 20 13.65 13.65 0 0 1 4 6.35 1.6 1.6 0 0 1 5.6 4h1.15A1.6 1.6 0 0 1 8.4 5.6Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>
                  <span className="block text-sm font-semibold uppercase tracking-wider text-slate-500">
                    Phone
                  </span>
                  <span className="mt-1 block font-semibold text-slate-950 transition group-hover:text-[#1E88E5]">
                    +90 555 123 45 67
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#00BFA5]/10 text-[#00BFA5]">
                  <svg
                    aria-hidden="true"
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                  </svg>
                </span>
                <span>
                  <span className="block text-sm font-semibold uppercase tracking-wider text-slate-500">
                    Location
                  </span>
                  <span className="mt-1 block font-semibold text-slate-950">
                    Istanbul, Türkiye
                  </span>
                </span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="contact-fade-slide rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-semibold text-slate-800"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-semibold text-slate-800"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="mt-6">
              <label
                htmlFor="contact-subject"
                className="block text-sm font-semibold text-slate-800"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]"
                placeholder="Project inquiry"
              />
            </div>

            <div className="mt-6">
              <label
                htmlFor="contact-message"
                className="block text-sm font-semibold text-slate-800"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={6}
                className="mt-2 w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-[#1E88E5] focus:ring-2 focus:ring-[#1E88E5]"
                placeholder="Tell me about your idea, timeline, and goals."
              />
            </div>

            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-[#1E88E5] px-7 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#166fbd] focus:outline-none focus:ring-2 focus:ring-[#1E88E5] focus:ring-offset-2"
              >
                Send Message
              </button>

              {formStatus ? (
                <p className="text-sm font-medium text-[#00BFA5]" role="status">
                  {formStatus}
                </p>
              ) : (
                <p className="text-sm text-slate-500">
                  Average response time: 24 hours
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;