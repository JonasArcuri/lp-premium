import { ReactNode } from 'react'
import { Container } from './Container'

interface SectionProps {
  children: ReactNode
  id?: string
  className?: string
  containerClassName?: string
}

export function Section({
  children,
  id,
  className = '',
  containerClassName = '',
}: SectionProps) {
  return (
    <section id={id} className={`py-16 md:py-24 lg:py-32 ${className}`}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}

