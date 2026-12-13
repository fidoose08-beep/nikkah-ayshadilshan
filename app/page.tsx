import { SiteHeader } from '@/components/wedding/site-header'
import { Hero } from '@/components/wedding/hero'
import { Invitation } from '@/components/wedding/invitation'
import { Events } from '@/components/wedding/events'
import { Details } from '@/components/wedding/details'
import { RsvpSection } from '@/components/wedding/rsvp-section'
import { SiteFooter } from '@/components/wedding/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Invitation />
        <Events />
        <Details />
        <RsvpSection />
      </main>
      <SiteFooter />
    </>
  )
}
