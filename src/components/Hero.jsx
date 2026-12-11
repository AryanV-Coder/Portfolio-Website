import React from 'react';
import profileImage from '../assets/profile_pic.jpg';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-dark-primary px-6 md:px-12 py-16 overflow-hidden"
    >
      {/* Subtle Ambient Background Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-28 -left-28 w-96 h-96 bg-saffron/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-28 -right-28 w-96 h-96 bg-green/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center gap-10 lg:gap-16">
        {/* Unique Orbital Circular Portrait Frame */}
        <div className="relative w-60 h-60 sm:w-64 sm:h-64 md:w-72 md:h-72 flex-shrink-0 animate-fade-in">
          {/* Soft Ambient Glow */}
          <div className="absolute -inset-5 rounded-full bg-gradient-to-tr from-saffron/15 via-transparent to-green/15 blur-2xl opacity-80"></div>

          {/* Slowly Rotating Orbital Arc with Satellite Nodes */}
          <div
            className="absolute -inset-3 rounded-full pointer-events-none"
            style={{ animation: 'spin 18s linear infinite' }}
          >
            <div
              className="w-full h-full rounded-full"
              style={{
                background:
                  'conic-gradient(from 0deg, rgba(249,115,22,0.75) 0deg, transparent 70deg, transparent 180deg, rgba(34,197,94,0.75) 180deg, transparent 250deg, transparent 360deg)',
                WebkitMask:
                  'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1.5px))',
                mask:
                  'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1.5px))',
              }}
            />
            <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-saffron shadow-[0_0_10px_#F97316]"></span>
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-green shadow-[0_0_10px_#22C55E]"></span>
          </div>

          {/* Static Inner Bezel */}
          <div className="relative w-full h-full rounded-full p-[3px] bg-gradient-to-b from-white/25 via-white/10 to-white/5 shadow-2xl">
            <div className="w-full h-full rounded-full bg-dark-primary p-2">
              <div className="w-full h-full rounded-full overflow-hidden bg-dark-secondary ring-1 ring-white/15">
                <img
                  src={profileImage}
                  alt="Aryan Varshney"
                  className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="flex-1 text-center md:text-left animate-fade-in-up">
          {/* Eyebrow Greeting */}
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="w-2 h-2 rounded-full bg-green"></span>
            <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-text-secondary">
              Namaste, I am
            </span>
          </div>

          {/* Name + Minimal Accent Rule */}
          <div className="mb-5">
            <h1 className="text-5xl sm:text-6xl font-extrabold leading-[1.08] tracking-tight mb-3">
              <span className="gradient-text">Aryan</span>{' '}
              <span className="text-green">Varshney</span>
            </h1>
            <div className="h-[3px] w-24 mx-auto md:mx-0 rounded-full bg-gradient-to-r from-saffron via-white/60 to-green"></div>
          </div>

          {/* Architectural Role Blocks */}
          <div className="flex flex-wrap gap-3 items-center justify-center md:justify-start mb-4">
            <span className="px-4 py-2 bg-dark-card/90 border border-white/10 border-l-2 border-l-saffron rounded-lg text-text-primary font-medium text-sm sm:text-base shadow-sm">
              Deep Learning &amp; Generative AI Engineer
            </span>
            <span className="px-4 py-2 bg-dark-card/90 border border-white/10 border-l-2 border-l-green rounded-lg text-text-primary font-medium text-sm sm:text-base shadow-sm">
              Full-Stack Developer
            </span>
          </div>

          {/* Highlighted Slim Achievements Frame with Continuous Moving Border */}
          <div className="relative inline-block p-[1.5px] rounded-xl overflow-hidden shadow-[0_0_22px_rgba(249,115,22,0.12)] mb-7">
            <span
              className="pointer-events-none absolute left-1/2 top-1/2 w-[220%] aspect-square -translate-x-1/2 -translate-y-1/2"
              style={{
                background:
                  'conic-gradient(from 0deg, #F97316 0deg, rgba(255,255,255,0.5) 70deg, #22C55E 140deg, transparent 210deg, transparent 360deg)',
                animation: 'spin 6s linear infinite',
              }}
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1 px-4 py-1.5 rounded-[10.5px] bg-dark-card/95 text-xs sm:text-sm">
              <span className="font-medium text-text-primary">
                RIDEHack’26 <span className="text-text-secondary">Winner</span>
              </span>
              <span className="text-saffron/60">•</span>
              <span className="font-medium text-text-primary">
                Keploy Fellowship <span className="text-text-secondary">Top 1%</span>
              </span>
              <span className="text-white/35">•</span>
              <span className="font-medium text-text-primary">
                EduLinkUp <span className="text-text-secondary">Top Intern</span>
              </span>
              <span className="text-green/60">•</span>
              <span className="font-medium text-text-primary">
                GSSoC <span className="text-text-secondary">’24 &amp; ’25</span>
              </span>
            </div>
          </div>

          {/* Description (Single-Color Emphasis) */}
          <div className="mb-8 space-y-3.5 text-text-secondary max-w-2xl mx-auto md:mx-0">
            <p className="text-base sm:text-lg leading-relaxed">
              I am a Computer Science undergraduate at <span className="text-text-primary font-medium">JIIT Noida</span> working as a{' '}
              <span className="text-text-primary font-medium">Deep Learning &amp; Generative AI Engineer</span> and{' '}
              <span className="text-text-primary font-medium">Full-Stack Developer</span>, building practical software and intelligent systems across web, mobile, and backend architectures.
            </p>

            <p className="text-base sm:text-lg leading-relaxed">
              My experience includes being a <span className="text-text-primary font-medium">winner at RIDEHack’26, selected for the funding round</span>,
              ranking among the <span className="text-text-primary font-medium">top 1% in the Keploy API Fellowship Programme</span>, serving as one of the{' '}
              <span className="text-text-primary font-medium">top interns at EduLinkUp</span>, and contributing to{' '}
              <span className="text-text-primary font-medium">GSSoC ’24 &amp; ’25</span>. I am committed to developing skills that will help me take{' '}
              <span className="text-text-primary font-medium">India</span> to heights never seen before 🇮🇳.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#projects"
              className="px-7 py-3 bg-saffron text-text-dark text-sm sm:text-base font-semibold rounded-xl hover:bg-saffron/90 hover:-translate-y-0.5 transition-all duration-300 btn-glow shadow-lg"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-7 py-3 border border-white/25 text-text-primary text-sm sm:text-base font-semibold rounded-xl hover:border-saffron hover:text-saffron hover:-translate-y-0.5 transition-all duration-300 shadow-lg"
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
