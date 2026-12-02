import { CtaBand } from '../components/home/CtaBand'
import { Process } from '../components/home/Process'
import { ServicesGrid } from '../components/home/ServicesGrid'
import { PageHeader } from '../components/layout/PageHeader'

export function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
        eyebrow="Services"
        title={
          <>
            Operations systems, designed around <em className="text-wine-bright">how you work</em>
          </>
        }
        intro="From a single broken process to a fully connected operating model, every service is scoped to the stage your business is at."
      />
      <ServicesGrid />
      <div className="border-t border-line">
        <Process />
      </div>
      <CtaBand />
    </>
  )
}
