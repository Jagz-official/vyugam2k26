"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useSpring, useMotionValue } from "framer-motion"

export function AnimatedOwl() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [direction, setDirection] = useState<"left" | "right">("right")
  const [isRunning, setIsRunning] = useState(false)
  const [mounted, setMounted] = useState(false)
  const prevX = useRef(0)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const springConfig = { damping: 20, stiffness: 150, mass: 0.5 }
  const motionX = useMotionValue(0)
  const motionY = useMotionValue(0)
  const catX = useSpring(motionX, springConfig)
  const catY = useSpring(motionY, springConfig)

  useEffect(() => {
    motionX.set(window.innerWidth * 0.8)
    motionY.set(window.innerHeight * 0.8)
    setMounted(true)
  }, [motionX, motionY])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
      if (e.clientX > prevX.current + 2) setDirection("right")
      else if (e.clientX < prevX.current - 2) setDirection("left")
      prevX.current = e.clientX
      setIsRunning(true)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => setIsRunning(false), 200)
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  useEffect(() => {
    catX.set(mousePos.x - 30)
    catY.set(mousePos.y + 20)
  }, [mousePos, catX, catY])

  if (!mounted) return null

  return (
    <motion.div
      className="pointer-events-none fixed z-30"
      style={{ x: catX, y: catY }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.5 }}
    >
      <div
        className="relative"
        style={{ transform: direction === "left" ? "scaleX(-1)" : "scaleX(1)" }}
      >
        {/* Glow underneath */}
        <div
          className="absolute blur-lg"
          style={{
            background: "radial-gradient(circle, hsl(189 100% 50% / 0.15) 0%, transparent 70%)",
            width: "80px",
            height: "40px",
            left: "-10px",
            bottom: "-10px",
          }}
        />

        <svg
          width="60"
          height="50"
          viewBox="0 0 60 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_0_6px_hsl(189_100%_50%/0.3)]"
        >
          {/* Tail */}
          <motion.path
            d="M4 28 Q-2 16 6 12 Q10 10 10 18"
            stroke="hsl(189 100% 50% / 0.5)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            initial={{ d: "M4 28 Q-2 16 6 12 Q10 10 10 18" }}
            animate={
              isRunning
                ? { d: ["M4 28 Q-2 16 6 12 Q10 10 10 18", "M4 28 Q-4 20 2 14 Q8 8 10 18", "M4 28 Q-2 16 6 12 Q10 10 10 18"] }
                : { d: ["M4 28 Q-2 18 4 14 Q8 10 10 18", "M4 28 Q0 16 6 12 Q10 12 10 18", "M4 28 Q-2 18 4 14 Q8 10 10 18"] }
            }
            transition={{ duration: isRunning ? 0.2 : 1.5, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Body */}
          <ellipse cx="28" cy="32" rx="16" ry="10" fill="hsl(230 15% 12%)" stroke="hsl(189 100% 50% / 0.3)" strokeWidth="0.8" />

          {/* Head */}
          <circle cx="42" cy="22" r="10" fill="hsl(230 15% 14%)" stroke="hsl(189 100% 50% / 0.3)" strokeWidth="0.8" />

          {/* Left ear */}
          <path d="M34 14 L36 8 L40 14Z" fill="hsl(230 15% 14%)" stroke="hsl(189 100% 50% / 0.3)" strokeWidth="0.5" />
          <path d="M35.5 12.5 L36.5 9.5 L38.5 13Z" fill="hsl(189 100% 50% / 0.15)" />

          {/* Right ear */}
          <path d="M44 14 L48 8 L50 14Z" fill="hsl(230 15% 14%)" stroke="hsl(189 100% 50% / 0.3)" strokeWidth="0.5" />
          <path d="M45.5 13 L47.5 9.5 L49 13Z" fill="hsl(189 100% 50% / 0.15)" />

          {/* Eyes */}
          <motion.ellipse
            cx="38"
            cy="21"
            rx="2.2"
            ry={isRunning ? 2.2 : 2.2}
            fill="hsl(189 100% 50%)"
            animate={
              isRunning
                ? { ry: [2.2, 2.2] }
                : { ry: [2.2, 2.2, 0.4, 2.2, 2.2] }
            }
            transition={
              isRunning
                ? { duration: 0.1 }
                : { duration: 4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }
            }
          />
          <motion.ellipse
            cx="46"
            cy="21"
            rx="2.2"
            ry={isRunning ? 2.2 : 2.2}
            fill="hsl(189 100% 50%)"
            animate={
              isRunning
                ? { ry: [2.2, 2.2] }
                : { ry: [2.2, 2.2, 0.4, 2.2, 2.2] }
            }
            transition={
              isRunning
                ? { duration: 0.1 }
                : { duration: 4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }
            }
          />

          {/* Pupils */}
          <circle cx="38.5" cy="21.5" r="1" fill="hsl(230 15% 5%)" />
          <circle cx="46.5" cy="21.5" r="1" fill="hsl(230 15% 5%)" />
          <circle cx="39" cy="20.8" r="0.35" fill="hsl(0 0% 100% / 0.8)" />
          <circle cx="47" cy="20.8" r="0.35" fill="hsl(0 0% 100% / 0.8)" />

          {/* Nose */}
          <path d="M41.5 24 L42.5 24 L42 25Z" fill="hsl(350 60% 60%)" />

          {/* Whiskers */}
          <line x1="35" y1="24" x2="28" y2="22" stroke="hsl(189 100% 50% / 0.25)" strokeWidth="0.4" />
          <line x1="35" y1="25" x2="28" y2="25" stroke="hsl(189 100% 50% / 0.25)" strokeWidth="0.4" />
          <line x1="35" y1="26" x2="28" y2="28" stroke="hsl(189 100% 50% / 0.25)" strokeWidth="0.4" />
          <line x1="49" y1="24" x2="56" y2="22" stroke="hsl(189 100% 50% / 0.25)" strokeWidth="0.4" />
          <line x1="49" y1="25" x2="56" y2="25" stroke="hsl(189 100% 50% / 0.25)" strokeWidth="0.4" />
          <line x1="49" y1="26" x2="56" y2="28" stroke="hsl(189 100% 50% / 0.25)" strokeWidth="0.4" />

          {/* Front legs */}
          <motion.g
            animate={
              isRunning
                ? { rotate: [-15, 15, -15] }
                : { rotate: [0, 0] }
            }
            transition={{ duration: 0.15, repeat: Infinity, ease: "linear" }}
            style={{ originX: "36px", originY: "38px" }}
          >
            <line x1="36" y1="38" x2="36" y2="48" stroke="hsl(230 15% 12%)" strokeWidth="3" strokeLinecap="round" />
          </motion.g>
          <motion.g
            animate={
              isRunning
                ? { rotate: [15, -15, 15] }
                : { rotate: [0, 0] }
            }
            transition={{ duration: 0.15, repeat: Infinity, ease: "linear" }}
            style={{ originX: "40px", originY: "38px" }}
          >
            <line x1="40" y1="38" x2="40" y2="48" stroke="hsl(230 15% 12%)" strokeWidth="3" strokeLinecap="round" />
          </motion.g>

          {/* Back legs */}
          <motion.g
            animate={
              isRunning
                ? { rotate: [15, -15, 15] }
                : { rotate: [0, 0] }
            }
            transition={{ duration: 0.15, repeat: Infinity, ease: "linear" }}
            style={{ originX: "20px", originY: "38px" }}
          >
            <line x1="20" y1="38" x2="20" y2="48" stroke="hsl(230 15% 12%)" strokeWidth="3" strokeLinecap="round" />
          </motion.g>
          <motion.g
            animate={
              isRunning
                ? { rotate: [-15, 15, -15] }
                : { rotate: [0, 0] }
            }
            transition={{ duration: 0.15, repeat: Infinity, ease: "linear" }}
            style={{ originX: "24px", originY: "38px" }}
          >
            <line x1="24" y1="38" x2="24" y2="48" stroke="hsl(230 15% 12%)" strokeWidth="3" strokeLinecap="round" />
          </motion.g>

          {/* Paws */}
          <circle cx="36" cy="48" r="1.5" fill="hsl(230 15% 10%)" />
          <circle cx="40" cy="48" r="1.5" fill="hsl(230 15% 10%)" />
          <circle cx="20" cy="48" r="1.5" fill="hsl(230 15% 10%)" />
          <circle cx="24" cy="48" r="1.5" fill="hsl(230 15% 10%)" />

          {/* Stripes on body */}
          <path d="M22 27 Q28 25 34 27" stroke="hsl(189 100% 50% / 0.1)" strokeWidth="0.5" fill="none" />
          <path d="M20 30 Q28 28 36 30" stroke="hsl(189 100% 50% / 0.1)" strokeWidth="0.5" fill="none" />
          <path d="M20 33 Q28 31 36 33" stroke="hsl(189 100% 50% / 0.1)" strokeWidth="0.5" fill="none" />
        </svg>
      </div>
    </motion.div>
  )
}
