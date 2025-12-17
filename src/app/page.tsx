import { Hero } from '@/components/sections/Hero'
import { WhatIsSteck } from '@/components/sections/WhatIsSteck'
import { Services } from '@/components/sections/Services'
import { HowWeWork } from '@/components/sections/HowWeWork'
import { Clients } from '@/components/sections/Clients'
import { Cases } from '@/components/sections/Cases'
import { FAQ } from '@/components/sections/FAQ'
import { FinalCTA } from '@/components/sections/FinalCTA'

export default function Home() {
  return (
    <>
      <Hero />
      <WhatIsSteck />
      <Services />
      <HowWeWork />
      <Clients />
      <Cases />
      <FAQ />
      <FinalCTA />
    </>
  )
}

