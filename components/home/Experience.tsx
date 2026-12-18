import { SectionHeader } from '@/components/ui/SectionHeader'
import { ExperienceList } from '@/components/ui/ExperienceList'
import { Button } from '@/components/ui/Button'

export function Experience() {
  return (
    <section className="wrap py-20 md:py-28">
      <SectionHeader eyebrow="Experience" title="Where I’ve *been* working" action={<Button href="/about" variant="outline">More about me</Button>} />
      <div className="mt-12 md:mt-14">
        <ExperienceList />
      </div>
    </section>
  )
}
