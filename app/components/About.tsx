'use client'

import { useRef, useEffect } from 'react'
import { Droplets, Mountain, Leaf, Award, Shield, Heart, Sparkles, Clock } from 'lucide-react'
import Image from 'next/image'

const features = [
  {
    icon: Mountain,
    title: 'Pristine Source',
    description: 'Sourced from untouched mountain springs at 2,500m elevation.',
    delay: 100,
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly',
    description: 'Sustainable bottling with 100% recyclable BPA-free materials.',
    delay: 200,
  },
  {
    icon: Shield,
    title: 'Quality Assured',
    description: 'Rigorous testing at every stage for absolute purity.',
    delay: 300,
  },
  {
    icon: Heart,
    title: 'Mineral Enriched',
    description: 'Naturally rich in calcium, magnesium, and potassium.',
    delay: 400,
  },
  {
    icon: Award,
    title: 'Award Winning',
    description: 'Recognized for excellence in natural spring water quality.',
    delay: 500,
  },
  {
    icon: Sparkles,
    title: 'Perfect Hydration',
    description: 'Optimal pH balance for superior hydration and taste.',
    delay: 600,
  },
]

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-slide-up')
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll')
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden" ref={sectionRef}>
      {/* Background Decoration */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary-sky/10 rounded-full blur-3xl" />

      <div className="container-custom relative">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold tracking-widest text-sm uppercase animate-on-scroll opacity-0">
            About Burka
          </span>
          <h2 className="section-title animate-on-scroll opacity-0" style={{ animationDelay: '0.2s' }}>
            Water as Nature Intended
          </h2>
          <p className="section-subtitle animate-on-scroll opacity-0" style={{ animationDelay: '0.4s' }}>
            Burka Natural Water is more than just water — it&apos;s a commitment to purity, 
            health, and sustainability. From our mountain source to your table.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative animate-on-scroll opacity-0" style={{ animationDelay: '0.3s' }}>
            <div className="aspect-[4/3] bg-gradient-to-br from-primary-lightest/30 to-primary/10 rounded-3xl p-8 hover:shadow-2xl transition-shadow duration-500">
              <div className="h-full flex flex-col items-center justify-center border-2 border-primary/10 rounded-2xl p-8 group">
                <div className="relative w-24 h-24 mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  <Image
                    src="/images/logo.png"
                    alt="Burka Logo"
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="text-2xl font-bold text-primary">Burka</h3>
                <p className="text-gray-500 text-sm mt-1">Est. 2012</p>
                <div className="mt-4 flex gap-2">
                  {[...Array(5)].map((_, i) => (
                    <div 
                      key={i} 
                      className="w-2 h-2 bg-primary rounded-full animate-pulse-slow"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    />
                  ))}
                </div>
                <p className="text-gray-600 text-sm mt-6 text-center max-w-xs">
                  &ldquo;Bringing the purest mountain water to the world, 
                  one drop at a time.&rdquo;
                </p>
                <div className="mt-4 flex items-center gap-2 text-primary group-hover:gap-3 transition-all duration-300">
                  <Clock className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                  <span className="text-sm font-semibold">10+ Years of Excellence</span>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-white px-6 py-3 rounded-2xl shadow-lg animate-bounce-slow hover:scale-105 transition-transform duration-300">
              <div className="text-sm font-semibold">100% Natural</div>
            </div>
            <div className="absolute -top-6 -left-6 bg-white shadow-lg px-4 py-2 rounded-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm font-semibold text-dark">Pure Source</span>
              </div>
            </div>
          </div>

          <div>
            <p className="text-gray-600 leading-relaxed mb-6 animate-on-scroll opacity-0" style={{ animationDelay: '0.4s' }}>
              Founded in 2012, Burka Natural Water was born from a simple belief: 
              that everyone deserves access to pure, natural water. Our source is 
              nestled deep in the mountains, where water flows through layers of 
              ancient rock, naturally filtering and enriching it with essential minerals.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8 animate-on-scroll opacity-0" style={{ animationDelay: '0.5s' }}>
              We protect our source with the utmost care, ensuring every bottle of 
              Burka delivers the same exceptional purity and taste that nature intended.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div 
                  key={feature.title} 
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-primary/5 transition-all duration-300 group animate-on-scroll opacity-0 hover:shadow-md"
                  style={{ animationDelay: `${feature.delay}ms` }}
                >
                  <feature.icon className="w-5 h-5 text-primary mt-0.5 flex-shrink-0 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300" />
                  <div>
                    <div className="font-semibold text-sm text-dark group-hover:text-primary transition-colors duration-300">
                      {feature.title}
                    </div>
                    <div className="text-xs text-gray-500">{feature.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}