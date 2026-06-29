import React from 'react';
import Header from '../components/Header.jsx';
import About from '../components/About.jsx';
import Skills from '../components/Skills.jsx';
import Projects from '../components/Projects.jsx';
import Experience from '../components/Experience.jsx';
import Contact from '../components/Contact.jsx';

function Home() {
  return (
    <section
      className="min-h-screen bg-white text-slate-900"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-24 h-64 w-64 -translate-x-1/2 rounded-full bg-[#1E88E5]/10 blur-3xl" aria-hidden="true" />
        <div className="absolute right-0 top-96 h-72 w-72 translate-x-1/3 rounded-full bg-[#00BFA5]/10 blur-3xl" aria-hidden="true" />
        <div className="absolute bottom-32 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#FFC107]/10 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-20 px-4 py-10 sm:px-6 sm:py-14 md:gap-24 lg:px-8 lg:py-16">
          <Header />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </div>
      </div>
    </section>
  );
}

export default Home;