
import Hero from '@/components/Home/Hero'
import Services from '@/components/Home/Services'
import Testimonial from '@/components/Home/Testimonial'
import GetInTouch from '@/components/Home/GetInTouch'
import FAQ from '@/components/Home/FAQs'
import AboutUsSection from '@/components/Home/AboutUs'

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <AboutUsSection />
      <Testimonial />
      <GetInTouch />
      <FAQ />
    </main>
  )
}
