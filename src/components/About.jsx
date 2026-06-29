import aboutImage from "../assets/image-2.jpg";

const highlights = [
  {
    value: "3+",
    label: "Years building responsive web experiences",
  },
  {
    value: "25+",
    label: "Projects delivered with clean React architecture",
  },
  {
    value: "100%",
    label: "Focus on accessible and maintainable interfaces",
  },
];

function About() {
  return (
    <section
      id="about"
      className="bg-white px-4 py-20 sm:px-6 lg:px-8"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <style>
        {`
          @keyframes aboutFadeSlide {
            from {
              opacity: 0;
              transform: translateY(24px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .about-fade-slide {
            animation: aboutFadeSlide 700ms ease-out both;
          }
        `}
      </style>

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="about-fade-slide order-2 lg:order-1">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#00BFA5]">
            About Me
          </p>

          <h2 className="mb-6 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            I build modern React interfaces that feel fast, clear, and reliable.
          </h2>

          <div className="space-y-5 text-base leading-8 text-slate-600 sm:text-lg">
            <p>
              I am Yasar, a React developer focused on crafting minimal,
              accessible, and production-ready digital experiences. I enjoy
              turning ideas into polished interfaces with clean component
              structure, responsive layouts, and thoughtful user interactions.
            </p>

            <p>
              My work combines practical frontend engineering with a strong eye
              for usability. I care about readable code, scalable design
              systems, performance, and details that make products easier to use
              across every screen size.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#1E88E5] hover:shadow-md"
              >
                <strong className="block text-2xl font-bold text-[#1E88E5]">
                  {item.value}
                </strong>
                <span className="mt-2 block text-sm leading-6 text-slate-600">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-[#1E88E5] px-5 py-2 text-sm font-semibold text-white">
              React Developer
            </span>
            <span className="rounded-full bg-[#FFC107] px-5 py-2 text-sm font-semibold text-slate-950">
              UI Focused
            </span>
            <span className="rounded-full bg-[#00BFA5] px-5 py-2 text-sm font-semibold text-white">
              Clean Code
            </span>
          </div>
        </div>

        <div className="about-fade-slide order-1 lg:order-2">
          <div className="relative mx-auto max-w-md">
            <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full bg-[#FFC107]" />
            <div className="absolute -bottom-5 -right-5 h-32 w-32 rounded-full bg-[#00BFA5]" />

            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-xl">
              <img
                src={aboutImage}
                alt="Yasar working on a React developer portfolio project"
                className="h-full w-full rounded-2xl object-cover"
              />

              <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white p-5 shadow-lg">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1E88E5]">
                  Frontend Craft
                </p>
                <p className="mt-2 text-base font-medium text-slate-800">
                  Building interfaces with precision, simplicity, and purpose.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;