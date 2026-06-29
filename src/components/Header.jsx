import profileImage from "../assets/image-1.jpg";

function Header() {
  return (
    <header
      id="home"
      className="relative overflow-hidden bg-white"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <style>
        {`
          @keyframes headerFadeSlide {
            from {
              opacity: 0;
              transform: translateY(24px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .header-fade-slide {
            animation: headerFadeSlide 700ms ease-out both;
          }

          .header-fade-slide-delay {
            animation: headerFadeSlide 700ms ease-out 180ms both;
          }

          .header-fade-slide-late {
            animation: headerFadeSlide 700ms ease-out 320ms both;
          }
        `}
      </style>

      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#1E88E5]/10 blur-3xl" />
      <div className="absolute top-1/2 -left-28 h-80 w-80 rounded-full bg-[#00BFA5]/10 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 py-24 sm:px-8 lg:px-12">
        <div className="grid w-full items-center gap-14 lg:grid-cols-2">
          <div className="max-w-2xl">
            <p className="header-fade-slide mb-4 inline-flex rounded-full border border-[#1E88E5]/20 bg-[#1E88E5]/5 px-4 py-2 text-sm font-medium text-[#1E88E5]">
              React Developer Portfolio
            </p>

            <h1 className="header-fade-slide-delay text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Hi, I&apos;m Yasar, a React Developer building clean digital
              experiences.
            </h1>

            <p className="header-fade-slide-delay mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              I create modern, responsive, and accessible web applications with
              a focus on thoughtful interfaces, scalable components, and smooth
              user experiences.
            </p>

            <div className="header-fade-slide-late mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full bg-[#1E88E5] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#1E88E5]/20 transition duration-300 hover:-translate-y-0.5 hover:bg-[#1976D2] focus:outline-none focus:ring-2 focus:ring-[#1E88E5] focus:ring-offset-2"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-3 text-sm font-semibold text-slate-900 transition duration-300 hover:-translate-y-0.5 hover:border-[#00BFA5] hover:text-[#00BFA5] focus:outline-none focus:ring-2 focus:ring-[#00BFA5] focus:ring-offset-2"
              >
                Contact Me
              </a>
            </div>

            <div className="header-fade-slide-late mt-12 grid grid-cols-3 gap-4 border-t border-slate-200 pt-8">
              <div>
                <p className="text-2xl font-bold text-slate-950">25+</p>
                <p className="mt-1 text-sm text-slate-500">Projects</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-950">3+</p>
                <p className="mt-1 text-sm text-slate-500">Years</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-950">100%</p>
                <p className="mt-1 text-sm text-slate-500">Focus</p>
              </div>
            </div>
          </div>

          <div className="header-fade-slide-late relative mx-auto w-full max-w-md lg:max-w-lg">
            <div className="absolute -inset-4 rounded-[2rem] bg-[#FFC107]/20 blur-2xl" />
            <div className="relative rounded-[2rem] border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-200/80">
              <img
                src={profileImage}
                alt="Yasar React developer portfolio portrait"
                className="h-[420px] w-full rounded-[1.5rem] object-cover sm:h-[520px]"
              />

              <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-xl backdrop-blur">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      Available for
                    </p>
                    <p className="mt-1 text-lg font-bold text-slate-950">
                      Frontend Projects
                    </p>
                  </div>
                  <span className="h-3 w-3 rounded-full bg-[#00BFA5]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;