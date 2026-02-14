"use client"

import { motion } from "framer-motion"
import { Phone, Mail, MapPin } from "lucide-react"

const contacts = [
  {
    name: "Mrs Guru Raaj K",
    phone: "80725 49057",
    role: "Student Coordinator",
  },
  {
    name: "Ms Harthika N",
    phone: "63697 76459",
    role: "Student Coordinator",
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="relative px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="font-display text-4xl font-black tracking-[0.2em] text-foreground sm:text-5xl md:text-6xl">
            Get in Touch
          </h2>
          <p className="mt-4 text-muted-foreground">
            Contact our student coordinators for more information about VYUGAM 2026
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2">
          {contacts.map((contact, index) => (
            <motion.div
              key={contact.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl border border-border bg-card p-8 shadow-[0_8px_32px_hsl(230_15%_5%/0.5)] transition-all hover:border-primary/30 hover:shadow-[0_8px_40px_hsl(189_100%_50%/0.12)]"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-primary/60">
                {contact.role}
              </p>
              <h3 className="mt-2 font-display text-lg font-bold tracking-wide text-foreground">
                {contact.name}
              </h3>
              <a
                href={`tel:+91${contact.phone.replace(/\s/g, "")}`}
                className="mt-3 flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Phone className="h-4 w-4 text-primary/60" />
                +91 {contact.phone}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8 text-center shadow-[0_8px_32px_hsl(230_15%_5%/0.5)] sm:flex-row sm:justify-center sm:gap-8 sm:text-left"
        >
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-primary/60" />
            <span className="text-sm text-muted-foreground">
              P.A. College of Engineering and Technology (Autonomous)
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-primary/60" />
            <a
              href="mailto:viyugam2026@pacet.edu"
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
               vyugam2k26@gmail.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
