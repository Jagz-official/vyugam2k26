"use client"

import React from "react"
import { CountdownTimer } from "./countdown-timer"

export function HeroSection() {
  const handleRegisterClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const target = document.querySelector("#events")
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-20"
    >
      {/* Radial glow effects */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <div className="h-[500px] w-[500px] rounded-full bg-[hsl(189_100%_50%/0.06)] blur-[120px]" />
      </div>
      <div
        className="pointer-events-none absolute right-1/4 top-1/2"
        aria-hidden="true"
      >
        <div className="h-[300px] w-[300px] rounded-full bg-[hsl(270_100%_50%/0.05)] blur-[100px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* College name */}
        <p className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.25em] text-primary/80 sm:text-sm md:text-base">
          P.A. College of Engineering and Technology (Autonomous) Pollachi, Coimbatore
        </p>

        {/* Event badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 backdrop-blur-sm">
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          <span className="text-xs font-medium tracking-wide text-primary">
            IT Symposium &middot; March 2, 2026
          </span>
        </div>

        {/* Main title */}
        <h1 className="font-display text-5xl font-black tracking-[0.2em] text-foreground sm:text-7xl md:text-8xl lg:text-9xl">
          VYUGAM
        </h1>

        {/* Tagline */}
        <p className="mt-4 text-sm font-medium uppercase tracking-[0.3em] text-muted-foreground sm:text-base md:text-lg">
          Strategic Vision &middot; Intelligent Innovation
        </p>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Join us for a day of innovation, competition, and collaboration.
          Explore cutting-edge technology through hands-on challenges, creative
          showcases, and strategic thinking in this premier IT symposium.
        </p>

        {/* Countdown */}
        <div className="mt-10">
          <CountdownTimer />
        </div>

        {/* CTA */}
        <a
          href="#register"
          onClick={handleRegisterClick}
          className="group relative mt-10 inline-flex items-center gap-2 overflow-hidden rounded-xl bg-primary px-8 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground transition-all hover:shadow-[0_0_30px_hsl(189_100%_50%/0.4)] sm:px-10 sm:py-4 sm:text-base"
        >
          <span className="relative z-10">Register Now</span>
          <span className="absolute inset-0 -translate-x-full bg-neon-purple/30 transition-transform duration-500 group-hover:translate-x-0" />
        </a>

        {/* Limited seats notice */}
        <p className="mt-6 text-xs tracking-wide text-muted-foreground">
           March 2, 2026
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2" aria-hidden="true">
        <div className="flex h-8 w-5 items-start justify-center rounded-full border border-primary/30 p-1">
          <div className="h-2 w-1 animate-bounce rounded-full bg-primary/60" />
        </div>
      </div>
    </section>
  )
}
