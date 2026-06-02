import { createFileRoute } from '@tanstack/react-router'
import { HeroSection, ServicesSection, TimronSection } from '@/components/home'

export const Route = createFileRoute('/_layout/')({
  component: HomePage,
})

function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <TimronSection />
    </>
  )
}
