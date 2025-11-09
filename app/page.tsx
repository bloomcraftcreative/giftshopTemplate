import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import Testimonials from "@/components/testimonials"
import FeaturedProducts from "@/components/featured-products"
import CTA from "@/components/cta"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="w-full overflow-hidden bg-linear-to-b from-pink-50 via-pink-50 to-pink-100">
      <Navigation />
      <Hero />
      <Testimonials />
      <FeaturedProducts />
      <CTA />
      <Footer />
    </main>
  )
}
