import Header from "@/components/header"
import Hero from "@/components/hero"
import Features from "@/components/features"
import Comparison from "@/components/comparison"
import CTA from "@/components/cta"
import Testimonials from "@/components/testimonials"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background ">
      <Header />
      <Hero />
      <Features />
      <Comparison />
      <CTA />
      <Testimonials />
      <Footer />
    </main>
  )
}