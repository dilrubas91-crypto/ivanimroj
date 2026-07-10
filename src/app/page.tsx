
import { Navbar } from '@/components/sections/Navbar'
import { Hero } from '@/components/sections/Hero'
import { Timeline } from '@/components/sections/Timeline'
import { BentoGrid } from '@/components/sections/BentoGrid'
import { MLRoadmap } from '@/components/sections/MLRoadmap'
import { SecretTimeline } from '@/components/sections/SecretTimeline'
import { Footer } from '@/components/sections/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Timeline />
      <BentoGrid />
      <MLRoadmap />
      <SecretTimeline />
      <Footer />
    </main>
  )
}
