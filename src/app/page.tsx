import Hero from '@/components/home/Hero'
import Features from '@/components/home/Features'
import Categories from '@/components/home/Categories'
import Testimonials from '@/components/home/Testimonials'
import Stats from '@/components/home/Stats'
import CTA from '@/components/home/CTA'

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Categories />
      <Stats />
      <Testimonials />
      <CTA />
    </>
  )
}
