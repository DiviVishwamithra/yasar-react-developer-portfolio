function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer
      className="border-t border-slate-200 bg-white"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-8 md:grid-cols-3 md:items-start">
          <div className="space-y-4">
            <a
              href="#home"
              className="inline-flex items-center gap-3 text-lg font-semibold text-slate-950 transition duration-300 ease-out hover:-translate-y-0.5"
              aria-label="Go to homepage"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1E88E5] text-sm font-bold text-white shadow-sm">
                Y
              </span>
              <span>Yasar</span>
            </a>
            <p className="max-w-sm text-sm leading-6 text-slate-600">
              React developer crafting clean, responsive, and user-focused web
              experiences with modern front-end technologies.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="md:justify-self-center">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-950">
              Explore
            </h2>
            <ul className="mt-4 space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-600 transition duration-300 ease-out hover:text-[#1E88E5]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:justify-self-end">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-950">
              Let’s connect
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-600">
              Have a project in mind or want to collaborate? Reach out and
              let’s create something meaningful.
            </p>
            <a
              href="#contact"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-[#00BFA5] px-5 py-2.5 text-sm font-semibold text-white transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#1E88E5] focus:outline-none focus:ring-2 focus:ring-[#1E88E5] focus:ring-offset-2"
            >
              Contact me
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} Yasar. All rights reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 font-medium text-slate-600 transition duration-300 ease-out hover:text-[#1E88E5]"
            aria-label="Back to top"
          >
            Back to top
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;