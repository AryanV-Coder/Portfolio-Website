import React from 'react';
import profileImage from '../assets/profile_pic.jpg';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-dark-primary px-6 md:px-12 py-16 md:py-20 overflow-hidden"
    >
      {/* Subtle Ambient Background Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-saffron/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-green/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center gap-12 lg:gap-16">
        {/* Profile Portrait Frame */}
        <div className="relative w-64 sm:w-72 md:w-80 flex-shrink-0 animate-fade-in">
          {/* Ambient Tricolor Halo */}
          <div className="absolute -inset-3 bg-gradient-to-tr from-saffron/25 via-white/10 to-green/25 rounded-[2rem] blur-2xl opacity-75"></div>

          {/* Layered Architectural Frame */}
          <div className="relative rounded-3xl p-[2px] bg-gradient-to-br from-saffron/70 via-white/25 to-green/70 shadow-2xl">
            <div className="relative rounded-[22px] bg-dark-card p-2">
              <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-dark-secondary border border-white/10">
                <img
                  src={profileImage}
                  alt="Aryan Varshney"
                  className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="flex-1 text-center md:text-left animate-fade-in-up">
          {/* Greeting & Name */}
          <div className="mb-6">
            <div className="inline-flex items-center gap-2.5 bg-dark-card/90 border border-white/10 rounded-full px-4 py-1.5 mb-5 shadow-md">
              <span className="text-lg">🙏🏼</span>
              <span className="text-text-secondary text-sm font-medium tracking-wide">
                Namaste, I am
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-4 leading-[1.08] tracking-tight">
              <span className="gradient-text">Aryan</span>{' '}
              <span className="text-green">Varshney</span>
            </h1>

            {/* Primary Roles */}
            <div className="flex flex-wrap gap-2.5 items-center justify-center md:justify-start mt-4">
              <span className="px-4 py-1.5 bg-saffron/10 border border-saffron/35 rounded-lg text-saffron font-semibold text-sm sm:text-base tracking-wide">
                Deep Learning &amp; Generative AI Engineer
              </span>
              <span className="px-4 py-1.5 bg-green/10 border border-green/35 rounded-lg text-green font-semibold text-sm sm:text-base tracking-wide">
                Full-Stack Developer
              </span>
            </div>

            {/* Highlights */}
            <div className="flex flex-wrap gap-2 items-center justify-center md:justify-start mt-3.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-dark-card/80 border border-green/25 rounded-full text-text-secondary text-xs sm:text-sm font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-green"></span>
                <span className="text-green font-semibold">RIDEHack’26</span> (Winner)
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-dark-card/80 border border-saffron/25 rounded-full text-text-secondary text-xs sm:text-sm font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-saffron"></span>
                <span className="text-saffron font-semibold">Keploy API Fellowship</span> Top 1%
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-dark-card/80 border border-white/20 rounded-full text-text-secondary text-xs sm:text-sm font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                Top Intern at <span className="text-white font-semibold">EduLinkUp</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-dark-card/80 border border-saffron/25 rounded-full text-text-secondary text-xs sm:text-sm font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-saffron"></span>
                <span className="text-saffron font-semibold">GSSoC ’24 &amp; ’25</span>
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8 space-y-3.5 text-text-secondary max-w-2xl mx-auto md:mx-0">
            <p className="text-base sm:text-lg leading-relaxed">
              I am a Computer Science undergraduate at <span className="text-text-primary font-semibold">JIIT Noida</span> working as a{' '}
              <span className="text-saffron font-semibold">Deep Learning &amp; Generative AI Engineer</span> and{' '}
              <span className="text-green font-semibold">Full-Stack Developer</span>, building practical software and intelligent systems across web, mobile, and backend architectures.
            </p>

            <p className="text-base sm:text-lg leading-relaxed">
              My experience includes being a <span className="text-green font-semibold">winner at RIDEHack’26, selected for the funding round</span>,
              ranking among the <span className="text-saffron font-semibold">top 1% in the Keploy API Fellowship Programme</span>, serving as one of the{' '}
              <span className="text-text-primary font-semibold">top interns at EduLinkUp</span>, and contributing to{' '}
              <span className="text-saffron font-semibold">GSSoC ’24 &amp; ’25</span>. I am committed to developing skills that will help me take{' '}
              <span className="text-saffron font-semibold">India</span> to heights never seen before 🇮🇳.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#projects"
              className="px-8 py-3 bg-saffron text-text-dark font-semibold rounded-xl hover:bg-saffron/90 hover:-translate-y-0.5 transition-all duration-300 btn-glow shadow-lg"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border border-saffron/60 text-saffron font-semibold rounded-xl hover:bg-saffron hover:text-text-dark hover:-translate-y-0.5 transition-all duration-300 shadow-lg"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
