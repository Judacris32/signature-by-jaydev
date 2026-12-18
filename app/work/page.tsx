import type { Metadata } from 'next'
import { banners } from '@/content/site'
import { PageBanner } from '@/components/ui/PageBanner'
import { WorkGrid } from '@/components/work/WorkGrid'
import { CtaBanner } from '@/components/layout/CtaBanner'

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected projects: websites, apps, products and brands.',
}

export default function WorkPage() {
  return (
    <>
      <PageBanner image={banners.work} crumb="Work" eyebrow="Selected work" title="A few things I’ve *designed* and built" text="Websites, apps and brands for teams of every size. Open any project to see the story behind it." />
      <div className="pt-16 md:pt-20">
        <WorkGrid />
      </div>
      <CtaBanner />
    </>
  )
}
