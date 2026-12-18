import { Button } from '@/components/ui/Button'
import { DarkBand } from '@/components/ui/DarkBand'

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden text-white">
      <DarkBand />
      <div className="wrap flex flex-col items-center pt-24 text-center">
        <p className="serif-accent-hero text-[clamp(7rem,22vw,14rem)] leading-none">404</p>
        <h1 className="mt-4 text-h2 font-semibold">This page wandered off</h1>
        <p className="mt-4 max-w-md text-white/65">The page you’re looking for doesn’t exist or has moved. Let’s get you back on track.</p>
        <div className="mt-9">
          <Button href="/" variant="accent">Back to home</Button>
        </div>
      </div>
    </section>
  )
}
