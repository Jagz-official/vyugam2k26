"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Trophy, Award, Star, Sparkles } from "lucide-react"

function generateSparkles() {
  return Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 3,
    duration: 2 + Math.random() * 2,
    size: 2 + Math.random() * 4,
  }))
}

export function RewardsSection() {
  const [sparkles, setSparkles] = useState<ReturnType<typeof generateSparkles>>([])

  useEffect(() => {
    setSparkles(generateSparkles())
  }, [])
  return (
    <section id="rewards" className="relative overflow-hidden px-6 py-24">
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[hsl(40_100%_50%/0.03)] blur-[150px]" />
        <div className="absolute left-1/4 top-1/3 h-[300px] w-[300px] rounded-full bg-[hsl(189_100%_50%/0.03)] blur-[100px]" />
      </div>

      {/* Sparkle particles */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {sparkles.map((s) => (
          <motion.div
            key={s.id}
            className="absolute rounded-full bg-[hsl(40_90%_60%)]"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.size,
              height: s.size,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: s.duration,
              repeat: Infinity,
              delay: s.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="font-display text-xs font-medium uppercase tracking-[0.3em] text-[hsl(40_90%_60%)]">
            Glory Awaits
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-wide text-foreground sm:text-4xl md:text-5xl">
            Rewards
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Compete for glory and earn recognition for your outstanding talent
            and skills.
          </p>
        </motion.div>

        {/* Trophy display */}
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            className="relative mb-12"
          >
            {/* Glow ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              animate={{
                boxShadow: [
                  "0 0 40px hsl(40 90% 60% / 0.2), 0 0 80px hsl(40 90% 60% / 0.1)",
                  "0 0 60px hsl(40 90% 60% / 0.4), 0 0 120px hsl(40 90% 60% / 0.15)",
                  "0 0 40px hsl(40 90% 60% / 0.2), 0 0 80px hsl(40 90% 60% / 0.1)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              animate={{ rotateY: [0, 360] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              style={{ transformStyle: "preserve-3d" }}
              className="flex h-32 w-32 items-center justify-center rounded-full border-2 border-[hsl(40_90%_60%/0.3)] bg-[hsl(40_90%_60%/0.05)]"
            >
              <Trophy className="h-16 w-16 text-[hsl(40_90%_60%)]" />
            </motion.div>
          </motion.div>

          {/* Reward tiers */}
          <div className="grid w-full gap-6 sm:grid-cols-3">
            {[
              {
                icon: Trophy,
                title: "Champions",
                desc: "Winners of each event receive prestigious awards and recognition",
                delay: 0,
              },
              {
                icon: Award,
                title: "Runners Up",
                desc: "Outstanding performers are honored with medals and certificates",
                delay: 0.15,
              },
              {
                icon: Star,
                title: "All Participants",
                desc: "Every participant receives a certificate of participation",
                delay: 0.3,
              },
            ].map((tier) => (
              <motion.div
                key={tier.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: tier.delay }}
                whileHover={{ y: -4 }}
                className="group flex flex-col items-center rounded-2xl border border-[hsl(40_90%_60%/0.15)] bg-card p-8 text-center shadow-[0_8px_32px_hsl(230_15%_5%/0.5)] transition-all hover:border-[hsl(40_90%_60%/0.3)] hover:shadow-[0_8px_40px_hsl(40_90%_60%/0.12)]"
              >
                <motion.div
                  animate={{
                    filter: [
                      "drop-shadow(0 0 6px hsl(40 90% 60% / 0.3))",
                      "drop-shadow(0 0 12px hsl(40 90% 60% / 0.5))",
                      "drop-shadow(0 0 6px hsl(40 90% 60% / 0.3))",
                    ],
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <tier.icon className="h-8 w-8 text-[hsl(40_90%_60%)]" />
                </motion.div>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  {tier.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {tier.desc}
                </p>
                <Sparkles className="mt-4 h-4 w-4 text-[hsl(40_90%_60%/0.4)] transition-colors group-hover:text-[hsl(40_90%_60%)]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
