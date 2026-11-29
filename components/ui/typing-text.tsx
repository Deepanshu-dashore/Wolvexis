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

  return (
    <span className={`inline-flex items-center align-baseline ${className}`}>
      <span className="whitespace-pre">{displayedText}</span>
      <span
        className="inline-block w-[3px] h-[0.9em] ml-1 align-middle rounded-full animate-pulse"
        style={{ backgroundColor: cursorColor }}
        aria-hidden="true"
      />
    </span>
  )
}

export default TypewriterText
