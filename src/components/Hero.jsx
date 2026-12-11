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

      <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center gap-10 lg:gap-14">
        {/* Profile Circular Frame */}
        <div className="relative w-60 h-60 sm:w-64 sm:h-64 md:w-72 md:h-72 flex-shrink-0 animate-fade-in">
          {/* Soft Ambient Glow */}
          <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-saffron/20 via-transparent to-green/20 blur-2xl opacity-70"></div>

          {/* Outer Precision Dashed Ring */}
          <div className="absolute -inset-2.5 rounded-full border border-dashed border-white/20"></div>

          {/* Main Circular Bezel */}
          <div className="relative w-full h-full rounded-full p-1 bg-gradient-to-b from-white/25 via-white/10 to-white/5 shadow-2xl">
            <div className="w-full h-full rounded-full bg-dark-card p-2">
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
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="h-px w-6 bg-saffron/70 hidden md:inline-block"></span>
            <span className="text-sm font-medium text-text-secondary tracking-wider uppercase">
              Namaste, I am
            </span>
          </div>

          {/* Name */}
          <h1 className="text-5xl sm:text-6xl font-extrabold mb-4 leading-[1.1] tracking-tight">
            <span className="gradient-text">Aryan</span>{' '}
            <span className="text-green">Varshney</span>
          </h1>

          {/* Primary Roles */}
          <div className="flex flex-wrap gap-2.5 items-center justify-center md:justify-start mb-4">
            <span className="px-4 py-1.5 bg-dark-card border border-white/15 rounded-lg text-text-primary font-medium text-sm sm:text-base">
              Deep Learning &amp; Generative AI Engineer
            </span>
            <span className="px-4 py-1.5 bg-dark-card border border-white/15 rounded-lg text-text-primary font-medium text-sm sm:text-base">
              Full-Stack Developer
            </span>
          </div>

          {/* Key Credentials */}
          <div className="flex flex-wrap gap-2 items-center justify-center md:justify-start mb-7">
            <span className="px-3 py-1 bg-dark-secondary/80 border border-white/10 rounded-full text-text-secondary text-xs sm:text-sm font-medium">
              RIDEHack’26 (Winner)
            </span>
            <span className="px-3 py-1 bg-dark-secondary/80 border border-white/10 rounded-full text-text-secondary text-xs sm:text-sm font-medium">
              Keploy API Fellowship Top 1%
            </span>
            <span className="px-3 py-1 bg-dark-secondary/80 border border-white/10 rounded-full text-text-secondary text-xs sm:text-sm font-medium">
              Top Intern at EduLinkUp
            </span>
            <span className="px-3 py-1 bg-dark-secondary/80 border border-white/10 rounded-full text-text-secondary text-xs sm:text-sm font-medium">
              GSSoC ’24 &amp; ’25
            </span>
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
