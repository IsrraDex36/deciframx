"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { User, Users, Sparkles, Calendar, HelpCircle, MapPin, Type, Hash, CheckCircle, Building } from "lucide-react"
import { cn } from "@/lib/utils"
import type { CURPSegment, RFCSegment } from "@/lib/curp-rfc-decoder"

const iconMap: Record<string, React.ReactNode> = {
  "user": <User className="w-5 h-5 text-icon-active" />,
  "users": <Users className="w-5 h-5 text-icon-active" />,
  "sparkles": <Sparkles className="w-5 h-5 text-icon-active" />,
  "calendar": <Calendar className="w-5 h-5 text-icon-active" />,
  "help-circle": <HelpCircle className="w-5 h-5 text-icon-inactive" />,
  "map-pin": <MapPin className="w-5 h-5 text-icon-active" />,
  "type": <Type className="w-5 h-5 text-icon-active" />,
  "hash": <Hash className="w-5 h-5 text-icon-active" />,
  "check-circle": <CheckCircle className="w-5 h-5 text-icon-active" />,
  "building": <Building className="w-5 h-5 text-icon-active" />,
}

interface DecoderDisplayProps {
  value: string
  segments: (CURPSegment | RFCSegment)[]
  type: "curp" | "rfc"
}

export function DecoderDisplay({ value, segments }: DecoderDisplayProps) {
  const [visibleSegments, setVisibleSegments] = useState<number>(0)
  const upperValue = value.toUpperCase()

  useEffect(() => {
    // Reset and animate when segments change
    // Schedule reset outside synchronous effect body
    const resetTimer = setTimeout(() => setVisibleSegments(0), 0)
    let animTimer: ReturnType<typeof setInterval> | undefined
    if (segments.length > 0) {
      animTimer = setInterval(() => {
        setVisibleSegments((prev) => {
          if (prev >= segments.length) {
            clearInterval(animTimer)
            return prev
          }
          return prev + 1
        })
      }, 100)
    }
    return () => {
      clearTimeout(resetTimer)
      if (animTimer) clearInterval(animTimer)
    }
  }, [segments.length, value])

  if (!value) return null

  return (
    <div className="w-full space-y-10" aria-live="polite">
      {/* Character Display */}
      <div
        className="char-tiles mx-auto max-w-5xl gap-1.5 @lg:gap-2"
        style={{ "--n": upperValue.length, "--half": Math.ceil(upperValue.length / 2) } as React.CSSProperties}
      >
        {upperValue.split("").map((char, index) => {
          const segment = segments.find(
            (s) => index >= s.startIndex && index <= s.endIndex
          )
          const segmentIndex = segment ? segments.indexOf(segment) : -1
          const isVisible = segmentIndex < visibleSegments

          return (
            <motion.div
              key={`${index}-${char}`} // Force re-animation if char changes
              initial={{ scale: 0.8, opacity: 0, y: 10 }}
              animate={{ 
                scale: isVisible && segment ? 1.05 : 1, 
                opacity: isVisible && segment ? 1 : 0.6,
                y: 0,
                backgroundColor: isVisible && segment ? segment.color : "transparent"
              }}
              transition={{ 
                type: "spring", 
                stiffness: 500, 
                damping: 30,
                delay: isVisible && segment ? (index % 4) * 0.05 : 0 // Small cascade delay
              }}
              className={cn(
                "relative flex aspect-[4/5] min-w-0 items-center justify-center rounded-sm font-mono tabular-nums border transition-colors duration-200",
                isVisible && segment
                  ? "text-foreground font-medium border-transparent shadow-sm"
                  : "bg-transparent text-muted-foreground border-border"
              )}
            >
              {char}
            </motion.div>
          )
        })}
      </div>

      {/* Segment Cards */}
      <motion.div 
        className="grid grid-cols-1 gap-4 @xl:grid-cols-2 @[52rem]:grid-cols-3 sm:gap-5"
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
          }
        }}
      >
        {segments.map((segment, index) => (
          <motion.div
            key={`${segment.type}-${index}`}
            variants={{
              hidden: { opacity: 0, y: 15, scale: 0.98 },
              show: { 
                opacity: 1, 
                y: 0, 
                scale: 1,
                transition: { type: "spring", stiffness: 300, damping: 24 }
              }
            }}
            className={cn(
              "min-w-0 rounded-lg p-4 sm:p-5 bg-card border border-border shadow-sm transition-colors",
              index < visibleSegments ? "opacity-100" : "opacity-50 grayscale"
            )}
          >
            <div className="flex items-start gap-4">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-card-alt"
                style={{ borderColor: segment.color }}
              >
                {iconMap[segment.icon] || <HelpCircle className="w-5 h-5 text-foreground" />}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex min-w-0 flex-wrap items-center gap-2 mb-2 pb-2">
                  <span
                    className="rounded-sm px-2 py-0.5 text-xs font-mono font-medium text-foreground border border-border"
                    style={{ backgroundColor: segment.color }}
                  >
                    {segment.chars}
                  </span>
                  <span className="min-w-0 text-sm font-medium text-foreground">
                    {segment.label}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                  {segment.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
