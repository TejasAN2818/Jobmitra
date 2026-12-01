
import React from 'react'
import Desktop_Bottom_Navigation from '../Desktop_Bottom_Navigation'
import WEBSITE_CONFIG from '../../../../inputs/overall/Website_Config'

function Desktop_Sidebar_Developer_Details({
  onMenuClick,
  onHomeClick,
  onJobsClick,
  onProfileClick,
}) {
  const { website } = WEBSITE_CONFIG

  const technologies = [
    {
      name: 'React.js',
      category: 'Frontend',
      logo: 'https://cdn.simpleicons.org/react/149ECA',
      color: '#F0E5FA',
    },
    {
      name: 'Spring Boot',
      category: 'Backend',
      logo: 'https://cdn.simpleicons.org/springboot/6DB33F',
      color: '#F0E5FA',
    },
    {
      name: 'Java',
      category: 'Programming',
      logo: 'https://cdn.simpleicons.org/openjdk/437291',
      color: '#F0E5FA',
    },
    {
      name: 'JavaScript',
      category: 'Programming',
      logo: 'https://cdn.simpleicons.org/javascript/D6B800',
      color: '#F0E5FA',
    },
    {
      name: 'MongoDB',
      category: 'Database',
      logo: 'https://cdn.simpleicons.org/mongodb/47A248',
      color: '#F0E5FA',
    },
  ]

  return (
    <div className="min-h-screen bg-[#F4F7F9] pb-24 font-sans text-[#171717]">
      <style>{`
        @keyframes technology-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .technology-track {
          width: max-content;
          animation: technology-marquee 25s linear infinite;
          will-change: transform;
        }

        .technology-track:hover {
          animation-play-state: paused;
        }

        .technology-window:hover .technology-track {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .technology-track {
            animation: none;
          }
        }
      `}</style>

      {/* HEADER */}
      <header className="fixed inset-x-0 top-0 z-[100] border-b border-[#28004A] bg-gradient-to-r from-[#3B006F] via-[#5A009D] to-[#28004A]">
        <div className="mx-auto flex h-[64px] max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onMenuClick}
              aria-label="Open menu"
              className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[5px] rounded-xl bg-white transition hover:bg-[#F0E5FA] active:scale-95"
            >
              <span className="h-[2px] w-5 rounded-full bg-[#3B006F]" />
              <span className="h-[2px] w-5 rounded-full bg-[#3B006F]" />
              <span className="h-[2px] w-5 rounded-full bg-[#3B006F]" />
            </button>

            <div className="min-w-0">
              <h1 className="truncate text-[19px] font-extrabold tracking-tight text-white sm:text-[22px]">
                {website.name}
              </h1>
              <p className="text-[10px] text-white/80 sm:text-[11px]">
                {website.tagline}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onJobsClick}
            className="flex shrink-0 items-center gap-2 rounded-xl bg-[#28004A] px-3.5 py-2.5 text-[11px] font-bold text-white transition hover:bg-slate-800 active:scale-95 sm:px-5 sm:text-xs"
          >
            Explore Jobs
            <span className="text-[#E9B323]">↗</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-4 pb-8 pt-[84px] sm:px-6 lg:px-8">

        {/* PAGE INTRO */}
        <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="absolute right-0 top-0 h-1 w-36 rounded-bl-full bg-[#3B006F]" />

          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[1.5px] text-[#3B006F]">
            <span className="h-2 w-2 rounded-full bg-[#3B006F]" />
            About the creator
          </div>

          <h2 className="mt-3 text-[27px] font-extrabold tracking-tight text-[#171717] sm:text-[35px]">
            Developer <span className="text-[#3B006F]">Profile</span>
          </h2>

          <p className="mt-2 max-w-xl text-[12px] leading-6 text-slate-500 sm:text-[13px]">
            The developer behind {website.name}, focused on building
            simple, useful, and accessible job-search experiences.
          </p>
        </section>

        {/* PROFILE AND OVERVIEW */}
        <section className="mt-4 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">

          {/* PROFILE CARD */}
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-2xl bg-[#5A009D] text-[23px] font-black text-white">
                TA
              </div>

              <div className="min-w-0">
                <span className="inline-flex rounded-full bg-purple-50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-purple-800">
                  Developer
                </span>
                <h3 className="mt-2 text-[21px] font-extrabold tracking-tight text-[#171717]">
                  Tejas A N
                </h3>
                <p className="mt-1 text-[11px] text-slate-500">
                  Full-Stack Web Developer
                </p>
              </div>
            </div>

            <div className="my-5 border-t border-slate-100" />

            <div className="space-y-3">
              <a
                href="mailto:tejastejas2828@gmail.com"
                className="group flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-purple-200 hover:bg-purple-50/50"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F7F9] text-[17px] font-bold text-[#3B006F]">
                  @
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] text-slate-400">
                    Email address
                  </span>
                  <span className="mt-1 block break-all text-[12px] font-semibold text-[#171717] group-hover:text-[#3B006F]">
                    tejastejas2828@gmail.com
                  </span>
                </span>

                <span className="text-sm text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#3B006F]">
                  ↗
                </span>
              </a>

              <a
                href="tel:+919591362918"
                className="group flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-purple-300 hover:bg-purple-50/50"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0E5FA] text-[17px] text-[#3B006F]">
                  ☎
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] text-slate-400">
                    Contact number
                  </span>
                  <span className="mt-1 block text-[12px] font-semibold text-[#171717]">
                    +91 9591362918
                  </span>
                </span>

                <span className="text-sm text-slate-400 transition group-hover:text-[#3B006F]">
                  ↗
                </span>
              </a>

              <a
                href="https://wonderweb-technologies.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-purple-200 hover:bg-purple-50/50"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F7F9] text-lg text-[#3B006F]">
                  ↗
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] text-slate-400">
                    Live website
                  </span>
                  <span className="mt-1 block break-all text-[12px] font-semibold text-[#171717] group-hover:text-[#3B006F]">
                    wonderweb-technologies.com
                  </span>
                </span>
              </a>
            </div>
          </article>

          {/* DEVELOPMENT OVERVIEW */}
          <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#28004A] text-[16px] font-bold text-[#E9B323]">
                {'</>'}
              </div>

              <div>
                <h3 className="text-[16px] font-extrabold text-[#171717]">
                  About the Project
                </h3>
                <p className="mt-1 text-[11px] text-slate-500">
                  Designed for easier job discovery
                </p>
              </div>
            </div>

            <p className="mt-4 text-[12px] leading-6 text-slate-600 sm:text-[13px]">
              {website.name} connects job seekers with employment
              opportunities through a straightforward interface.
              The application combines modern frontend development,
              backend services, and database technology.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {[
                { label: 'Frontend', value: 'React.js' },
                { label: 'Backend', value: 'Spring Boot' },
                { label: 'Languages', value: 'Java & JavaScript' },
                { label: 'Database', value: 'MongoDB' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-[#F4F7F9] p-3 transition hover:bg-[#FFFFFF]"
                >
                  <p className="text-[10px] font-medium text-slate-500">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-[12px] font-bold text-[#171717]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-5">
              <div className="flex items-center gap-3 rounded-xl bg-[#28004A] p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#5A009D] text-lg text-white">
                  ✓
                </div>
                <div>
                  <p className="text-[12px] font-bold text-white">
                    Built for better job discovery
                  </p>
                  <p className="mt-1 text-[10px] leading-5 text-slate-300">
                    A simple experience with practical functionality.
                  </p>
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* CONTINUOUS TECHNOLOGY CAROUSEL */}
        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white py-5 shadow-sm sm:py-6">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#3B006F]">
                My development toolkit
              </p>
              <h2 className="mt-1 text-[20px] font-extrabold tracking-tight text-[#171717] sm:text-[23px]">
                Technologies I Use
              </h2>
            </div>

            <span className="rounded-full bg-[#F0E5FA] px-3 py-1.5 text-[10px] font-bold text-[#3B006F]">
              05 Technologies
            </span>
          </div>

          <div className="technology-window mt-5 overflow-hidden">
            <div className="technology-track flex gap-3 px-3">
              {[...technologies, ...technologies].map((technology, index) => (
                <article
                  key={`${technology.name}-${index}`}
                  aria-hidden={index >= technologies.length ? 'true' : undefined}
                  className="flex w-[190px] shrink-0 items-center gap-3 rounded-xl border border-slate-100 bg-white p-3 transition hover:border-purple-300 hover:bg-[#FFFFFF] sm:w-[215px] sm:p-4"
                >
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: technology.color }}
                  >
                    <img
                      src={technology.logo}
                      alt={index < technologies.length ? `${technology.name} logo` : ''}
                      loading="lazy"
                      className="h-7 w-7 object-contain"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-[12px] font-extrabold text-[#171717]">
                      {technology.name}
                    </h3>
                    <p className="mt-1 text-[10px] font-medium text-slate-500">
                      {technology.category}
                    </p>
                    <span className="mt-2 block h-1 w-8 rounded-full bg-[#3B006F]" />
                  </div>
                </article>
              ))}
            </div>
          </div>

          <p className="mt-4 px-5 text-[10px] text-slate-400 sm:px-6">
            Move your pointer over the logos to pause the animation.
          </p>
        </section>

        {/* SIMPLE CTA */}
        <section className="mt-5 flex flex-col gap-4 rounded-2xl bg-[#28004A] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#E9B323]">
              {website.name}
            </p>
            <h2 className="mt-2 text-[19px] font-extrabold tracking-tight text-white sm:text-[22px]">
              Connecting people with opportunities.
            </h2>
            <p className="mt-1.5 text-[11px] leading-5 text-slate-300">
              Find opportunities and take the next step in your career.
            </p>
          </div>

          <button
            type="button"
            onClick={onJobsClick}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#5A009D] px-5 py-3 text-[12px] font-bold text-white transition hover:bg-[#5A009D] active:scale-[0.98]"
          >
            Explore Jobs <span>→</span>
          </button>
        </section>

        {/* FOOTER */}
        <footer className="mt-7 border-t border-slate-200 py-5 text-center">
          <p className="text-[12px] font-bold text-[#171717]">
            {website.name}
          </p>
          <p className="mt-1 text-[10px] text-slate-500">
            {website.tagline}
          </p>
          <p className="mt-2 text-[10px] text-slate-400">
            © {new Date().getFullYear()} {website.name}. All rights reserved.
          </p>
        </footer>
      </main>

      <Desktop_Bottom_Navigation
        activeTab=""
        onHomeClick={onHomeClick}
        onJobsClick={onJobsClick}
        onProfileClick={onProfileClick}
      />
    </div>
  )
}

export default Desktop_Sidebar_Developer_Details
