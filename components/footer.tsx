import { Mail, Phone, Linkedin, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative border-t border-border px-6 py-16">
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2"
        aria-hidden="true"
      >
        <div className="h-[300px] w-[600px] rounded-full bg-[hsl(189_100%_50%/0.03)] blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="font-display text-xl font-bold tracking-wider text-primary">
              VIYUGAM
            </h3>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Strategic Vision &middot; Intelligent Innovation
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              A premier IT symposium by P.A. College of Engineering and Technology (Autonomous),
              bringing together the brightest minds to compete, innovate, and collaborate.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Student Coordinators
            </h4>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href="tel:+918072549057"
                className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Phone className="h-4 w-4 text-primary/60" />
                Mr Guru Raaj K &mdash; 80725 49057
              </a>
              <a
                href="tel:+916369776459"
                className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Phone className="h-4 w-4 text-primary/60" />
                Ms Harthika N &mdash; 63697 76459
              </a>
              <a
                href="mailto:vyugam2k26@gmail.com"
                className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Mail className="h-4 w-4 text-primary/60" />
                vyugam2k26@gmail.com
              </a>
            </div>
          </div>

          {/* Social + Seats */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Follow Us
            </h4>
            <div className="mt-4 flex gap-3">
              <a
                href="https://www.linkedin.com/in/pacet-pollachi-5a003a2b7"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card/30 text-muted-foreground transition-all hover:border-primary/30 hover:text-primary"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/pacet_castle"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card/30 text-muted-foreground transition-all hover:border-primary/30 hover:text-primary"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="mailto:vyugam2k26@gmail.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card/30 text-muted-foreground transition-all hover:border-primary/30 hover:text-primary"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/5 px-4 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
              <span className="text-xs font-medium text-primary">
                March 2, 2026
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            &copy; 2026 VYUGAM IT Symposium &mdash;  All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
