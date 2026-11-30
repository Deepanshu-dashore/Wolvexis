"use client"

import React, { useEffect, useState } from "react"

interface TypewriterTextProps {
  words?: string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseDuration?: number
  className?: string
  cursorColor?: string
}

const DEFAULT_WORDS = [
  "your business.",
  "enterprise CRMs.",
  "cloud architectures.",
  "digital products.",
  "workflow automation.",
  "mission-critical APIs.",
  "intelligent POS cores.",
]

export function TypewriterText({
  words = DEFAULT_WORDS,
  typingSpeed = 90,
  deletingSpeed = 45,
  pauseDuration = 2200,
  className = "",
  cursorColor = "#5227FF",
}: TypewriterTextProps) {
  const [wordIndex, setWordIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState(words[0])
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const currentWord = words[wordIndex % words.length]

    if (isPaused) {
      const pauseTimer = setTimeout(() => {
        setIsPaused(false)
        setIsDeleting(true)
      }, pauseDuration)
      return () => clearTimeout(pauseTimer)
    }

    if (isDeleting) {
      if (displayedText.length === 0) {
        setIsDeleting(false)
        setWordIndex((prev) => (prev + 1) % words.length)
        return
      }

      const deleteTimer = setTimeout(() => {
        setDisplayedText((prev) => prev.slice(0, -1))
      }, deletingSpeed)

      return () => clearTimeout(deleteTimer)
    } else {
      if (displayedText.length === currentWord.length) {
        setIsPaused(true)
        return
      }

      const typeTimer = setTimeout(() => {
        setDisplayedText(currentWord.slice(0, displayedText.length + 1))
      }, typingSpeed)

      return () => clearTimeout(typeTimer)
    }
  }, [displayedText, isDeleting, isPaused, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration])

  const longestWord = React.useMemo(() => {
    return words.reduce((a, b) => (a.length > b.length ? a : b), words[0] || "")
  }, [words])

  return (
    <span className={`relative inline-flex items-center align-baseline max-w-full ${className}`}>
      {/* Invisible anchor locks the bounding width and height — guarantees zero layout shift */}
      <span className="invisible select-none opacity-0 pointer-events-none whitespace-normal sm:whitespace-pre break-words" aria-hidden="true">
        {longestWord}&nbsp;
      </span>
      {/* Live typing text */}
      <span className="absolute inset-0 flex items-center justify-start whitespace-normal sm:whitespace-pre break-words">
        <span className="break-words">{displayedText}</span>
        <span
          className="inline-block w-[2.5px] sm:w-[3px] h-[0.85em] ml-0.5 align-middle rounded-full animate-pulse shrink-0"
          style={{ backgroundColor: cursorColor }}
          aria-hidden="true"
        />
      </span>
    </span>
  )
}

export default TypewriterText
