'use client'

import { useEffect, useState } from 'react'

const codeSnippet = `const steck = {
  stack: ['Next.js', 'TypeScript', 'Tailwind'],
  approach: 'premium',
  delivery: 'results'
}`

export function CodeTypingWidget() {
  const [displayedCode, setDisplayedCode] = useState('')
  const [shouldAnimate, setShouldAnimate] = useState(true)

  useEffect(() => {
    // Verificar prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const prefersReduced = mediaQuery.matches
    setShouldAnimate(!prefersReduced)

    const handleChange = (e: MediaQueryListEvent) => {
      setShouldAnimate(!e.matches)
    }

    mediaQuery.addEventListener('change', handleChange)

    if (prefersReduced) {
      setDisplayedCode(codeSnippet)
      return () => {
        mediaQuery.removeEventListener('change', handleChange)
      }
    }

    // Animação de digitação
    let currentIndex = 0
    const typingInterval = setInterval(() => {
      if (currentIndex < codeSnippet.length) {
        setDisplayedCode(codeSnippet.slice(0, currentIndex + 1))
        currentIndex++
      } else {
        clearInterval(typingInterval)
      }
    }, 50)

    return () => {
      clearInterval(typingInterval)
      mediaQuery.removeEventListener('change', handleChange)
    }
  }, [])

  return (
    <div className="relative bg-[var(--bg-elevated)] border border-[var(--border)] rounded-lg p-6 overflow-hidden">
      <div className="flex gap-2 mb-4">
        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
        <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
      </div>
      <pre className="text-sm font-mono text-foreground">
        <code>{displayedCode}</code>
        {shouldAnimate && (
          <span className="animate-pulse">|</span>
        )}
      </pre>
    </div>
  )
}

