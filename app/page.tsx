import Navbar from '@/app/components/Navbar'
import Hero from '@/app/components/Hero'
import About from '@/app/components/About'
import Products from '@/app/components/Products'
import Quality from '@/app/components/Quality'
import Contact from '@/app/components/Contact'
import Footer from '@/app/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero/>
        <About />
        <Products />
        <Quality />
        <Contact />
      </main>
      <Footer />
    </>
  )
}