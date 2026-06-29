const experiences = [
  {
    period: "2024 - Present",
    role: "Senior React Developer",
    company: "Freelance",
    description:
      "Building scalable, accessible, and performant React applications with modern component architecture, responsive interfaces, and clean user experiences.",
    highlights: ["React", "JavaScript", "Tailwind CSS", "UI Architecture"],
  },
  {
    period: "2022 - 2024",
    role: "Frontend Developer",
    company: "Product Teams",
    description:
      "Delivered production-ready web interfaces, optimized application performance, and collaborated closely with designers and backend engineers.",
    highlights: ["SPA Development", "API Integration", "Performance", "Accessibility"],
  },
  {
    period: "2020 - 2022",
    role: "Web Developer",
    company: "Digital Projects",
    description:
      "Created responsive websites and interactive user interfaces focused on usability, maintainability, and consistent visual systems.",
    highlights: ["Responsive Design", "HTML", "CSS", "JavaScript"],
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="bg-white px-6 py-20 sm:px-8 lg:px-12"
      style={{ fontFamily: "'Roboto', sans-serif" }}
      aria-labelledby="experience-heading"
    >
      <style>
        {`
          @keyframes experienceFadeSlide {
            from {
              opacity: 0;
              transform: translateY(24px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .experience-fade-slide {
            animation: experienceFadeSlide 700ms ease-out both;
          }
        `}
      </style>

      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center experience-fade-slide">
          <span className="inline-flex rounded-full bg-[#EAF4FE] px-4 py-2 text-sm font-medium text-[#1E88E5]">
            Professional Journey
          </span>
          <h2
            id="experience-heading"
            className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl"
          >
            Experience that turns ideas into polished digital products
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            A focused background in frontend engineering, building reliable React interfaces with clean code,
            thoughtful design, and strong attention to user experience.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div
            className="experience-fade-slide rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm"
            style={{ animationDelay: "120ms" }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#00BFA5]">
              Core strengths
            </p>
            <h3 className="mt-4 text-2xl font-bold text-slate-950">
              Frontend development with a product-first mindset
            </h3>
            <p className="mt-4 leading-7 text-slate-600">
              I focus on building interfaces that are simple to use, easy to maintain, and ready to scale.
              My work combines technical precision with modern minimal design.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-2xl bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="text-3xl font-bold text-[#1E88E5]">4+</div>
                <p className="mt-2 text-sm font-medium text-slate-700">Years building web experiences</p>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="text-3xl font-bold text-[#FFC107]">30+</div>
                <p className="mt-2 text-sm font-medium text-slate-700">Projects delivered across domains</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute left-4 top-0 hidden h-full w-px bg-slate-200 sm:block" aria-hidden="true" />

            <div className="space-y-6">
              {experiences.map((item, index) => (
                <article
                  key={`${item.role}-${item.period}`}
                  className="experience-fade-slide relative rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1E88E5] hover:shadow-lg sm:ml-10 sm:p-8"
                  style={{ animationDelay: `${220 + index * 120}ms` }}
                >
                  <span
                    className="absolute -left-[2.95rem] top-8 hidden h-4 w-4 rounded-full border-4 border-white bg-[#1E88E5] shadow-sm sm:block"
                    aria-hidden="true"
                  />

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[#1E88E5]">{item.period}</p>
                      <h3 className="mt-2 text-xl font-bold text-slate-950">{item.role}</h3>
                      <p className="mt-1 font-medium text-slate-500">{item.company}</p>
                    </div>
                    <span className="w-fit rounded-full bg-[#FFF8E1] px-4 py-2 text-sm font-semibold text-slate-800">
                      Experience
                    </span>
                  </div>

                  <p className="mt-5 leading-7 text-slate-600">{item.description}</p>

                  <ul className="mt-6 flex flex-wrap gap-3" aria-label={`${item.role} skills`}>
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;