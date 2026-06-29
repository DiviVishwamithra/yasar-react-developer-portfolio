import image1 from "../assets/image-1.jpg";
import image2 from "../assets/image-2.jpg";
import image3 from "../assets/image-3.jpg";

const projects = [
  {
    title: "SaaS Analytics Dashboard",
    category: "React Application",
    description:
      "A responsive analytics interface with reusable components, clean data presentation, and intuitive user flows for product teams.",
    image: image1,
    alt: "Modern analytics dashboard interface displayed on a laptop",
    highlights: ["Reusable UI", "Responsive Layout", "Clean Architecture"],
  },
  {
    title: "E-Commerce Experience",
    category: "Frontend Development",
    description:
      "A polished shopping experience focused on fast browsing, accessible interactions, and conversion-friendly product layouts.",
    image: image2,
    alt: "Minimal e-commerce product page design",
    highlights: ["Product UI", "Accessibility", "Performance"],
  },
  {
    title: "Portfolio Platform",
    category: "Personal Branding",
    description:
      "A modern developer portfolio designed to showcase projects, technical skills, and professional experience with clarity.",
    image: image3,
    alt: "Creative portfolio website layout on a desktop screen",
    highlights: ["Modern Design", "Smooth UI", "Mobile First"],
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="bg-white py-20 sm:py-24"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <style>
        {`
          @keyframes projectsFadeSlide {
            from {
              opacity: 0;
              transform: translateY(24px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .projects-fade-slide {
            animation: projectsFadeSlide 700ms ease-out both;
          }
        `}
      </style>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="projects-fade-slide mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-[#E3F2FD] px-4 py-2 text-sm font-semibold text-[#1E88E5]">
            Featured Projects
          </span>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Building clean, scalable, and user-focused web experiences
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            A selection of React projects focused on modern interfaces,
            maintainable architecture, responsive layouts, and smooth user
            interactions.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="projects-fade-slide group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="relative overflow-hidden bg-slate-100">
                <img
                  src={project.image}
                  alt={project.alt}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#1E88E5] shadow-sm">
                  {project.category}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-950">
                  {project.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                  <span className="text-sm font-semibold text-[#00BFA5]">
                    Case Study
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1E88E5] text-lg font-semibold text-white transition-colors duration-300 group-hover:bg-[#FFC107] group-hover:text-slate-950">
                    →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;