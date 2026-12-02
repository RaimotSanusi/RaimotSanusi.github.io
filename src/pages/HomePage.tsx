import { CtaBand } from '../components/home/CtaBand'
import { Hero } from '../components/home/Hero'
import { Process } from '../components/home/Process'
import { ServicesGrid } from '../components/home/ServicesGrid'
import { SystemMap } from '../components/home/SystemMap'
import { WorkPreview } from '../components/home/WorkPreview'

export function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <SystemMap />
      <Process />
      <WorkPreview />
      <CtaBand />
    </>
  )
}
