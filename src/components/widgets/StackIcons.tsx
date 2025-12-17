'use client'

import { useEffect, useState } from 'react'

const stacks = [
  { name: 'Next.js', icon: '▲' },
  { name: 'TypeScript', icon: 'TS' },
  { name: 'React', icon: '⚛' },
  { name: 'Node.js', icon: '⬢' },
  { name: 'Python', icon: '🐍' },
  { name: 'PostgreSQL', icon: '🐘' },
  { name: 'AWS', icon: '☁' },
  { name: 'Docker', icon: '🐳' },
]

export function StackIcons() {
  const [shouldAnimate, setShouldAnimate] = useState(true)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setShouldAnimate(!mediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => {
      setShouldAnimate(!e.matches)
    }

    mediaQuery.addEventListener('change', handleChange)

    return () => {
      mediaQuery.removeEventListener('change', handleChange)
    }
  }, [])

  return (
    <>
      {shouldAnimate && (
        <style>{`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .stack-item-animate {
            animation: fadeInUp 0.5s ease-out both;
          }
        `}</style>
      )}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stacks.map((stack, index) => (
          <div
            key={stack.name}
            className={`group relative bg-[var(--bg-elevated)] border border-[var(--border)] rounded-lg p-6 text-center transition-all duration-300 hover:border-[var(--border-hover)] hover:bg-[var(--bg-hover)] hover:shadow-lg hover:shadow-[var(--primary-light)] ${
              shouldAnimate ? 'stack-item-animate' : ''
            }`}
            style={
              shouldAnimate
                ? {
                    animationDelay: `${index * 0.1}s`,
                  }
                : {}
            }
          >
            <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
              {stack.icon}
            </div>
            <div className="text-sm font-medium text-foreground">{stack.name}</div>
          </div>
        ))}
      </div>
    </>
  )
}

