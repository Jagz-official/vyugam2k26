"use client"

import { useState, type FormEvent, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  FileText,
  Zap,
  Bug,
  Globe,
  Palette,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  Check,
  Loader2,
  Users,
  BookOpen,
  ArrowRight,
  ArrowLeft,
} from "lucide-react"

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzbFoUJKESnbIuxqA6C8fZsQTTJZQs_MQ855uEiaeD7rMvTni1y8r8soA2xdl7t0TPO/exec"

const events = [
  {
    name: "Insight Arena",
    type: "Paper Presentation",
    teamSize: 4,
    icon: FileText,
    guidelines:
      "Present your research and innovative ideas to a panel of experts. Showcase your understanding of emerging technologies and strategic thinking.",
  },
  {
    name: "BrainBlitz",
    type: "Quiz",
    teamSize: 2,
    icon: Zap,
    guidelines:
      "Test your technical knowledge and quick thinking in this fast-paced quiz. From coding concepts to tech trends, prove your expertise.",
  },
  {
    name: "Bug Hunters",
    type: "CTF Challenge",
    teamSize: 1,
    icon: Bug,
    guidelines:
      "Hunt down bugs in complex code and solve cybersecurity puzzles. Race against time to identify, trace, and fix errors.",
  },
  {
    name: "Frontend Fusion",
    type: "AI Prompting Challenge",
    teamSize: 1,
    icon: Globe,
    guidelines:
      "Showcase your design skills by building beautiful, responsive web interfaces. Blend aesthetics with functionality.",
  },
  {
    name: "Canva Canvas",
    type: "Poster Design",
    teamSize: 1,
    icon: Palette,
    guidelines:
      "Unleash your creativity in this poster and graphic design competition. Create visually compelling designs that communicate powerful messages.",
  },
]

interface TeamMember {
  fullName: string
  email: string
  phone: string
  college: string
  department: string
  year: string
}


/* ─── 3-Layer Flip Card ──────────────────────────────────────────── */

function ThreeLayerCard({
  event,
  isActive,
}: {
  event: (typeof events)[0]
  isActive: boolean
}) {
  const [layer, setLayer] = useState(0) // 0=name, 1=guidelines, 2=form
  const Icon = event.icon

  // form state
  const [fullName, setFullName] = useState("")
  const [teamName, setTeamName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [college, setCollege] = useState("")
  const [department, setDepartment] = useState("")
  const [year, setYear] = useState("")
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(

    Array.from({ length: Math.max(0, event.teamSize - 1) }, () => ({
      fullName: "",
      email: "",
      phone: "",
      college: "",
      department: "",
      year: "",
    }))
  )

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const updateTeamMember = useCallback((index: number, field: keyof TeamMember, value: string) => {
    setTeamMembers((prev) => {
      const next = [...prev]
      next[index] = { ...next[index], [field]: value }
      return next
    })
  }, [])


  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if ((event.name === "Insight Arena" || event.name === "BrainBlitz") && !teamName.trim()) e.teamName = "Required"
    if (!fullName.trim()) e.fullName = "Required"
    if (!email.trim()) e.email = "Required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Invalid email"
    if (!phone.trim()) e.phone = "Required"
    else if (!/^\d{10}$/.test(phone.replace(/\D/g, ""))) e.phone = "10 digits required"
    if (!college.trim()) e.college = "Required"
    if (!department.trim()) e.department = "Required"
    if (!year) e.year = "Required"
    teamMembers.forEach((m, i) => {
      if (!m.fullName.trim()) e[`team${i}-fullName`] = "Required"
      if (!m.email.trim()) e[`team${i}-email`] = "Required"
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.email)) e[`team${i}-email`] = "Invalid email"
      if (!m.phone.trim()) e[`team${i}-phone`] = "Required"
      else if (!/^\d{10}$/.test(m.phone.replace(/\D/g, ""))) e[`team${i}-phone`] = "10 digits required"
      if (!m.college.trim()) e[`team${i}-college`] = "Required"
      if (!m.department.trim()) e[`team${i}-department`] = "Required"
      if (!m.year) e[`team${i}-year`] = "Required"
    })

    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setIsSubmitting(true)

    try {
      // Create a FormData object to handle the submission
      // Note: We use the default CORS mode (not no-cors) to get the response status.
      // We do NOT set Content-Type to application/json to avoid triggering a CORS preflight (OPTIONS request).
      // Google Apps Script handles simple POST requests (text/plain) well.
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify({
          eventName: event.name,
          teamName: (event.name === "Insight Arena" || event.name === "BrainBlitz") ? teamName : "",
          fullName,
          email,
          phone,
          college,
          department,
          year,
          teamMembers,
        }),
      })

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`)
      }

      const result = await response.json()
      if (result.result !== "success") {
        throw new Error(result.error || "Unknown error from script")
      }

      setIsSubmitting(false)
      setIsSuccess(true)
    } catch (error) {
      console.error("Error submitting form:", error)
      setIsSubmitting(false)
      alert("Something went wrong. Please try again.")
    }
  }

  const resetForm = () => {
    setFullName("")
    setTeamName("")
    setEmail("")
    setPhone("")
    setCollege("")
    setDepartment("")
    setYear("")
    setTeamMembers(

      Array.from({ length: Math.max(0, event.teamSize - 1) }, () => ({
        fullName: "",
        email: "",
        phone: "",
        college: "",
        department: "",
        year: "",
      }))
    )

    setErrors({})
    setIsSuccess(false)
    setLayer(0)
  }

  const inputCls = (hasErr: boolean) =>
    `w-full rounded-lg border px-3 py-2 text-xs text-foreground outline-none transition-all placeholder:text-muted-foreground/40 focus:border-primary focus:shadow-[0_0_12px_hsl(189_100%_50%/0.2)] ${hasErr ? "border-destructive/60 bg-destructive/5" : "border-border bg-secondary"
    }`

  return (
    <div className="relative h-full w-full" style={{ perspective: "1200px" }}>
      <AnimatePresence mode="wait">
        {/* ── Layer 0: Event Name ────────────────────────── */}
        {layer === 0 && (
          <motion.div
            key="layer-0"
            initial={{ rotateY: -90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: 90, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-primary/20 bg-card p-8 shadow-[0_8px_32px_hsl(230_15%_5%/0.6),0_0_24px_hsl(189_100%_50%/0.08)]"
            style={{ backfaceVisibility: "hidden" }}
          >
            <motion.div
              animate={{
                y: [0, -6, 0],
                filter: [
                  "drop-shadow(0 0 6px hsl(189 100% 50% / 0.3))",
                  "drop-shadow(0 0 14px hsl(189 100% 50% / 0.6))",
                  "drop-shadow(0 0 6px hsl(189 100% 50% / 0.3))",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="mb-6"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
                <Icon className="h-8 w-8 text-primary" />
              </div>
            </motion.div>

            <h3 className="text-balance text-center font-display text-xl font-bold tracking-wide text-foreground">
              {event.name}
            </h3>
            <p className="mt-2 text-sm font-medium text-primary/70">{event.type}</p>

            <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Users className="h-3.5 w-3.5" />
              <span>
                Team Size: {event.teamSize}
              </span>
            </div>

            <button
              onClick={() => setLayer(1)}
              className="mt-6 flex items-center gap-2 rounded-xl bg-primary/10 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary ring-1 ring-primary/20 transition-all hover:bg-primary/20 hover:shadow-[0_0_20px_hsl(189_100%_50%/0.2)]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              View Details
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}

        {/* ── Layer 1: Guidelines + Team Size ─────────────── */}
        {layer === 1 && (
          <motion.div
            key="layer-1"
            initial={{ rotateY: -90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: 90, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute inset-0 flex flex-col items-center justify-between rounded-2xl border border-accent/20 bg-card p-8 shadow-[0_8px_32px_hsl(230_15%_5%/0.6),0_0_24px_hsl(270_100%_50%/0.08)]"
            style={{ backfaceVisibility: "hidden" }}
          >
            <div className="flex flex-col items-center text-center">
              <span className="rounded-full bg-accent/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent ring-1 ring-accent/20">
                {event.type}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold tracking-wide text-foreground">
                {event.name}
              </h3>
              <p className="mt-1 text-xs font-semibold text-accent/80">
                Team Size: {event.teamSize} {event.teamSize === 1 ? "member" : "members"}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {event.guidelines}
              </p>
            </div>

            <div className="mt-4 flex w-full items-center justify-between">
              <button
                onClick={() => setLayer(0)}
                className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>
              <button
                onClick={() => setLayer(2)}
                className="flex items-center gap-2 rounded-xl bg-accent/10 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-accent ring-1 ring-accent/20 transition-all hover:bg-accent/20 hover:shadow-[0_0_20px_hsl(270_100%_50%/0.2)]"
              >
                Register
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}

        {/* ── Layer 2: Registration Form ──────────────────── */}
        {layer === 2 && (
          <motion.div
            key="layer-2"
            initial={{ rotateY: -90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: 90, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute inset-0 flex flex-col rounded-2xl border border-primary/20 bg-card p-6 shadow-[0_8px_32px_hsl(230_15%_5%/0.6),0_0_24px_hsl(189_100%_50%/0.08)]"
            style={{ backfaceVisibility: "hidden", overflowY: "auto" }}
          >
            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-1 flex-col items-center justify-center text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 ring-1 ring-primary/20"
                >
                  <Check className="h-7 w-7 text-primary" />
                </motion.div>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  Registered!
                </h3>
                <p className="mt-2 text-xs text-muted-foreground">
                  You have registered for{" "}
                  <span className="font-semibold text-primary">{event.name}</span>.
                </p>
                <button
                  onClick={resetForm}
                  className="mt-6 rounded-lg bg-primary/10 px-6 py-2 text-xs font-semibold text-primary ring-1 ring-primary/20 transition-all hover:bg-primary/20"
                >
                  Done
                </button>
              </motion.div>
            ) : (
              <>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-foreground">
                    Register &mdash;{" "}
                    <span className="text-primary">{event.name}</span>
                  </h3>
                  <button
                    onClick={() => setLayer(1)}
                    className="flex items-center gap-1 text-[10px] font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <ArrowLeft className="h-3 w-3" />
                    Back
                  </button>
                </div>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex h-full flex-col overflow-hidden"
                >
                  <div className="flex-1 overflow-y-auto px-1 py-1 pr-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-primary/20">
                    <div className="flex flex-col gap-2.5">
                      {(event.name === "Insight Arena" || event.name === "BrainBlitz") && (
                        <div>
                          <input
                            type="text"
                            value={teamName}
                            onChange={(e) => {
                              setTeamName(e.target.value)
                              if (errors.teamName) setErrors((p) => ({ ...p, teamName: "" }))
                            }}
                            className={inputCls(!!errors.teamName)}
                            placeholder="Team Name *"
                          />
                          {errors.teamName && (
                            <p className="mt-0.5 flex items-center gap-1 text-[10px] text-destructive">
                              <AlertCircle className="h-2.5 w-2.5" />
                              {errors.teamName}
                            </p>
                          )}
                        </div>
                      )}
                      <div>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value)
                            if (errors.fullName) setErrors((p) => ({ ...p, fullName: "" }))
                          }}
                          className={inputCls(!!errors.fullName)}
                          placeholder="Full Name *"
                        />
                        {errors.fullName && (
                          <p className="mt-0.5 flex items-center gap-1 text-[10px] text-destructive">
                            <AlertCircle className="h-2.5 w-2.5" />
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value)
                            if (errors.email) setErrors((p) => ({ ...p, email: "" }))
                          }}
                          className={inputCls(!!errors.email)}
                          placeholder="Email *"
                        />
                        {errors.email && (
                          <p className="mt-0.5 flex items-center gap-1 text-[10px] text-destructive">
                            <AlertCircle className="h-2.5 w-2.5" />
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value)
                            if (errors.phone) setErrors((p) => ({ ...p, phone: "" }))
                          }}
                          className={inputCls(!!errors.phone)}
                          placeholder="Phone Number *"
                        />
                        {errors.phone && (
                          <p className="mt-0.5 flex items-center gap-1 text-[10px] text-destructive">
                            <AlertCircle className="h-2.5 w-2.5" />
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <input
                            type="text"
                            value={college}
                            onChange={(e) => {
                              setCollege(e.target.value)
                              if (errors.college) setErrors((p) => ({ ...p, college: "" }))
                            }}
                            className={inputCls(!!errors.college)}
                            placeholder="College *"
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            value={department}
                            onChange={(e) => {
                              setDepartment(e.target.value)
                              if (errors.department) setErrors((p) => ({ ...p, department: "" }))
                            }}
                            className={inputCls(!!errors.department)}
                            placeholder="Dept *"
                          />
                        </div>
                      </div>

                      <select
                        value={year}
                        onChange={(e) => {
                          setYear(e.target.value)
                          if (errors.year) setErrors((p) => ({ ...p, year: "" }))
                        }}
                        className={`${inputCls(!!errors.year)} appearance-none`}
                      >
                        <option value="" className="bg-card text-muted-foreground">
                          Year of Study *
                        </option>
                        <option value="1" className="bg-card text-foreground">
                          1st Year
                        </option>
                        <option value="2" className="bg-card text-foreground">
                          2nd Year
                        </option>
                        <option value="3" className="bg-card text-foreground">
                          3rd Year
                        </option>
                        <option value="4" className="bg-card text-foreground">
                          4th Year
                        </option>
                      </select>

                      {/* Dynamic team member fields */}
                      {event.teamSize > 1 && (
                        <div className="flex flex-col gap-2">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Team Members
                          </p>
                          {teamMembers.map((member, idx) => (
                            <div key={idx} className="space-y-2.5 border-t border-border/50 pt-4">
                              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/80">
                                Member {idx + 2}
                              </p>

                              {/* Name */}
                              <div>
                                <input
                                  type="text"
                                  value={member.fullName}
                                  onChange={(e) => updateTeamMember(idx, "fullName", e.target.value)}
                                  className={inputCls(!!errors[`team${idx}-fullName`])}
                                  placeholder="Full Name *"
                                />
                                {errors[`team${idx}-fullName`] && (
                                  <p className="mt-0.5 flex items-center gap-1 text-[10px] text-destructive">
                                    <AlertCircle className="h-2.5 w-2.5" />
                                    {errors[`team${idx}-fullName`]}
                                  </p>
                                )}
                              </div>

                              {/* Email & Phone */}
                              <div className="grid grid-cols-2 gap-2.5">
                                <div>
                                  <input
                                    type="email"
                                    value={member.email}
                                    onChange={(e) => updateTeamMember(idx, "email", e.target.value)}
                                    className={inputCls(!!errors[`team${idx}-email`])}
                                    placeholder="Email *"
                                  />
                                  {errors[`team${idx}-email`] && (
                                    <p className="mt-0.5 text-[10px] text-destructive">
                                      {errors[`team${idx}-email`]}
                                    </p>
                                  )}
                                </div>
                                <div>
                                  <input
                                    type="tel"
                                    value={member.phone}
                                    onChange={(e) => updateTeamMember(idx, "phone", e.target.value)}
                                    className={inputCls(!!errors[`team${idx}-phone`])}
                                    placeholder="Phone *"
                                  />
                                  {errors[`team${idx}-phone`] && (
                                    <p className="mt-0.5 text-[10px] text-destructive">
                                      {errors[`team${idx}-phone`]}
                                    </p>
                                  )}
                                </div>
                              </div>

                              {/* College & Dept */}
                              <div className="grid grid-cols-2 gap-2.5">
                                <input
                                  type="text"
                                  value={member.college}
                                  onChange={(e) => updateTeamMember(idx, "college", e.target.value)}
                                  className={inputCls(!!errors[`team${idx}-college`])}
                                  placeholder="College *"
                                />
                                <input
                                  type="text"
                                  value={member.department}
                                  onChange={(e) => updateTeamMember(idx, "department", e.target.value)}
                                  className={inputCls(!!errors[`team${idx}-department`])}
                                  placeholder="Dept *"
                                />
                              </div>

                              {/* Year */}
                              <div>
                                <select
                                  value={member.year}
                                  onChange={(e) => updateTeamMember(idx, "year", e.target.value)}
                                  className={`${inputCls(!!errors[`team${idx}-year`])} appearance-none`}
                                >
                                  <option value="" className="bg-card text-muted-foreground">
                                    Year *
                                  </option>
                                  <option value="1" className="bg-card text-foreground">
                                    1st Year
                                  </option>
                                  <option value="2" className="bg-card text-foreground">
                                    2nd Year
                                  </option>
                                  <option value="3" className="bg-card text-foreground">
                                    3rd Year
                                  </option>
                                  <option value="4" className="bg-card text-foreground">
                                    4th Year
                                  </option>
                                </select>
                              </div>
                            </div>
                          ))}

                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-primary/10 bg-card relative z-50">
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full rounded-xl bg-primary py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-[0_4px_16px_hsl(189_100%_50%/0.25)] transition-all hover:shadow-[0_4px_24px_hsl(189_100%_50%/0.4)] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center gap-2">
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          Submitting...
                        </span>
                      ) : (
                        "Submit Registration"
                      )}
                    </motion.button>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ─── 3D Circular Carousel ──────────────────────────────────────── */

export function EventsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const total = events.length

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total)
  const next = () => setActiveIndex((i) => (i + 1) % total)

  return (
    <section id="events" className="relative overflow-hidden px-6 py-24">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2" aria-hidden="true">
        <div className="h-[400px] w-[400px] rounded-full bg-[hsl(270_100%_50%/0.04)] blur-[120px]" />
      </div>
      <div className="pointer-events-none absolute right-0 top-1/3" aria-hidden="true">
        <div className="h-[300px] w-[300px] rounded-full bg-[hsl(189_100%_50%/0.04)] blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-20 text-center"
        >
          <span className="font-display text-xs font-medium uppercase tracking-[0.3em] text-primary">
            What Awaits You
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-wide text-foreground sm:text-4xl md:text-5xl">
            Events
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Five thrilling competitions designed to challenge your technical
            skills, creativity, and strategic thinking.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative flex items-center justify-center" style={{ perspective: "1200px" }}>
          <div className="relative h-[440px] w-full max-w-[340px] sm:h-[460px] sm:max-w-[360px]">
            {events.map((event, index) => {
              let offset = index - activeIndex
              if (offset > Math.floor(total / 2)) offset -= total
              if (offset < -Math.floor(total / 2)) offset += total

              const isActive = offset === 0
              const absOff = Math.abs(offset)

              return (
                <motion.div
                  key={event.name}
                  className="absolute inset-0"
                  animate={{
                    x: `${offset * 110}%`,
                    z: isActive ? 100 : -absOff * 80,
                    scale: isActive ? 1 : 0.78 - absOff * 0.05,
                    rotateY: offset * -15,
                    opacity: absOff > 2 ? 0 : isActive ? 1 : 0.5,
                    filter: isActive ? "blur(0px)" : `blur(${absOff * 2}px)`,
                  }}
                  transition={{
                    duration: 0.6,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                    zIndex: total - absOff,
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                >
                  <ThreeLayerCard event={event} isActive={isActive} />
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-12 flex items-center justify-center gap-6">
          <button
            onClick={prev}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-[0_4px_16px_hsl(230_15%_5%/0.5)] transition-all hover:border-primary/40 hover:shadow-[0_0_20px_hsl(189_100%_50%/0.15)]"
            aria-label="Previous event"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            {events.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`h-2.5 rounded-full transition-all ${i === activeIndex
                  ? "w-8 bg-primary shadow-[0_0_10px_hsl(189_100%_50%/0.4)]"
                  : "w-2.5 bg-muted hover:bg-muted-foreground/30"
                  }`}
                aria-label={`Go to event ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-[0_4px_16px_hsl(230_15%_5%/0.5)] transition-all hover:border-primary/40 hover:shadow-[0_0_20px_hsl(189_100%_50%/0.15)]"
            aria-label="Next event"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Event name label */}
        <motion.p
          key={activeIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 text-center font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary/60"
        >
          {events[activeIndex].name}
        </motion.p>
      </div>
    </section>
  )
}
