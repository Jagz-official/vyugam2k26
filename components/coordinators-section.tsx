"use client"

import { motion } from "framer-motion"
import { Phone, User } from "lucide-react"

const coordinators = [
  {
    name: "Mr Kabilan M" ,
    phone: "75986 82797",
    gradient: "from-primary/20 to-accent/20",
  },
  {
    name: "Ms Madhushree S",
    phone: "63813 59507",
    gradient: "from-accent/20 to-primary/20",
  },
  {
    name: "Mr Guru raaj K",
    phone: "80725 49057",
    gradient: "from-primary/20 to-[hsl(40_90%_60%/0.2)]",
  },
  {
    name: "Ms Harthika N",
    phone: "63697 76459",
    gradient: "from-[hsl(40_90%_60%/0.2)] to-primary/20",
  },
]

export function CoordinatorsSection() {
  return (
    <section id="coordinators" className="relative px-6 py-24">
      <div
        className="pointer-events-none absolute right-0 top-1/3"
        aria-hidden="true"
      >
        <div className="h-[400px] w-[400px] rounded-full bg-[hsl(270_100%_50%/0.03)] blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="font-display text-xs font-medium uppercase tracking-[0.3em] text-primary">
            The Team
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-wide text-foreground sm:text-4xl md:text-5xl">
            Coordinators
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Meet the dedicated team behind VIYUGAM 2026.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {coordinators.map((person, index) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-[0_8px_32px_hsl(230_15%_5%/0.5)] transition-all hover:border-primary/30 hover:shadow-[0_8px_40px_hsl(189_100%_50%/0.12)]"
            >
              {/* Avatar */}
              <div className={`flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${person.gradient} transition-all group-hover:shadow-[0_0_20px_hsl(189_100%_50%/0.2)]`}>
                <User className="h-9 w-9 text-foreground/70" />
              </div>

              <h3 className="mt-4 font-display text-base font-bold tracking-wide text-foreground">
                {person.name}
              </h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-primary/70">
                {person.role}
              </p>
              <a
                href={`tel:+91${person.phone.replace(/\s/g, "")}`}
                className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-primary"
              >
                <Phone className="h-3 w-3" />
                {person.phone}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
