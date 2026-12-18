import { hero } from '@/content/site'
import { HeroImage } from '@/components/home/HeroImage'
import { HeroSplit } from '@/components/home/HeroSplit'
import { Stats } from '@/components/home/Stats'
import { Clients } from '@/components/home/Clients'
import { Statement } from '@/components/home/Statement'
import { StackedWork } from '@/components/home/StackedWork'
import { ImageMarquee } from '@/components/home/ImageMarquee'
import { Services } from '@/components/home/Services'
import { Experience } from '@/components/home/Experience'
import { Testimonials } from '@/components/home/Testimonials'
import { CtaBanner } from '@/components/layout/CtaBanner'

export default function Home() {
  return (
    <>
      {hero.layout === 'split' ? (
        <>
          <HeroSplit />
          <Stats />
        </>
      ) : (
        <HeroImage />
      )}
      <Clients />
      <Statement />
      <StackedWork />
      <div className="bg-soft pb-20 md:pb-28">
        <ImageMarquee />
      </div>
      <Services />
      <Experience />
      <Testimonials />
      <div className="pt-20 md:pt-28">
        <CtaBanner />
      </div>
    </>
  )
}
