const skillGroups = [
  {
    title: "Frontend Development",
    description: "Building responsive, accessible, and polished user interfaces.",
    skills: [
      { name: "JavaScript", level: 92 },
      { name: "React", level: 90 },
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 91 },
    ],
  },
  {
    title: "React Ecosystem",
    description: "Creating scalable component-driven applications.",
    skills: [
      { name: "React Hooks", level: 90 },
      { name: "React Router", level: 86 },
      { name: "State Management", level: 84 },
      { name: "Reusable Components", level: 92 },
    ],
  },
  {
    title: "Styling & UI",
    description: "Designing clean layouts with modern visual systems.",
    skills: [
      { name: "Tailwind CSS", level: 89 },
      { name: "Responsive Design", level: 93 },
      { name: "Accessibility", level: 85 },
      { name: "UI Optimization", level: 87 },
    ],
  },
  {
    title: "Workflow & Quality",
    description: "Delivering maintainable code with reliable development practices.",
    skills: [
      { name: "Git", level: 88 },
      { name: "Performance", level: 84 },
      { name: "Code Review", level: 86 },
      { name: "Debugging", level: 90 },
    ],
  },
];

const highlights = ["Clean Code", "Responsive UI", "Performance", "Accessibility"];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-white px-4 py-20 sm:px-6 lg:px-8"
      style={{ fontFamily: "'Roboto', sans-serif" }}
      aria-labelledby="skills-heading"
    >
      <style>
        {`
          @keyframes skillsFadeSlide {
            from {
              opacity: 0;
              transform: translateY(18px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .skills-fade-slide {
            animation: skillsFadeSlide 700ms ease-out both;
          }

          @media (prefers-reduced-motion: reduce) {
            .skills-fade-slide {
              animation: none;
            }
          }
        `}
      </style>

      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center skills-fade-slide">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#00BFA5]">
            Skills
          </p>
          <h2
            id="skills-heading"
            className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl"
          >
            Frontend skills focused on modern React development
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            I combine strong JavaScript fundamentals, thoughtful UI engineering,
            and clean component architecture to build fast, maintainable web
            experiences.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3 skills-fade-slide">
          {highlights.map((highlight) => (
            <span
              key={highlight}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm"
            >
              {highlight}
            </span>
          ))}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, groupIndex) => (
            <article
              key={group.title}
              className="skills-fade-slide rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#1E88E5] hover:shadow-xl"
              style={{ animationDelay: `${groupIndex * 120}ms` }}
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1E88E5] text-lg font-bold text-white shadow-sm">
                {String(groupIndex + 1).padStart(2, "0")}
              </div>

              <h3 className="text-xl font-bold text-slate-950">
                {group.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {group.description}
              </p>

              <div className="mt-7 space-y-5">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-2 flex items-center justify-between gap-4">
                      <span className="text-sm font-semibold text-slate-800">
                        {skill.name}
                      </span>
                      <span className="text-sm font-semibold text-[#1E88E5]">
                        {Number(skill.level)}%
                      </span>
                    </div>
                    <div
                      className="h-2.5 overflow-hidden rounded-full bg-slate-100"
                      role="progressbar"
                      aria-label={`${skill.name} proficiency`}
                      aria-valuenow={Number(skill.level)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="h-full rounded-full bg-[#1E88E5]"
                        style={{ width: `${Number(skill.level)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-slate-950 p-6 text-white shadow-xl sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10 skills-fade-slide">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#FFC107]">
              Development approach
            </p>
            <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
              Practical engineering with attention to user experience.
            </h3>
          </div>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base lg:mt-0">
            Every interface is built with responsiveness, accessibility,
            maintainability, and performance in mind, ensuring the final product
            feels smooth across devices.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Skills;