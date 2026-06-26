'use client'

import { useRef, useEffect } from 'react'
import { Award, Recycle, Clock, Users, Droplets, Leaf, Shield, Zap, Gem, Sparkles } from 'lucide-react'

const qualities = [
  {
    icon: Shield,
    title: 'Premium Quality',
    description: 'Certified by international quality standards for purity and safety.',
    color: 'bg-blue-500/20',
    delay: 100,
  },
  {
    icon: Recycle,
    title: '100% Recyclable',
    description: 'Committed to sustainability with eco-friendly packaging materials.',
    color: 'bg-green-500/20',
    delay: 200,
  },
  {
    icon: Clock,
    title: 'Freshness Guaranteed',
    description: 'Bottled within 24 hours of extraction from the mountain source.',
    color: 'bg-yellow-500/20',
    delay: 300,
  },
  {
    icon: Users,
    title: 'Community Focused',
    description: 'Supporting local communities and water conservation initiatives.',
    color: 'bg-purple-500/20',
    delay: 400,
  },
  {
    icon: Leaf,
    title: 'Carbon Neutral',
    description: 'Committed to reducing our environmental footprint.',
    color: 'bg-emerald-500/20',
    delay: 500,
  },
  {
    icon: Zap,
    title: 'Mineral Rich',
    description: 'Naturally enriched with essential minerals for optimal health.',
    color: 'bg-orange-500/20',
    delay: 600,
  },
]

export default function Quality() {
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

    const elements = sectionRef.current?.querySelectorAll('.quality-card')
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="quality" className="py-20 bg-primary text-white relative overflow-hidden" ref={sectionRef}>
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,_rgba(255,255,255,0.08)_0%,_transparent_50%)]" />
        <div className="absolute top-10 right-10 opacity-10 animate-float">
          <Droplets className="w-32 h-32" />
        </div>
        <div className="absolute bottom-10 left-10 opacity-5 animate-float-delayed">
          <Droplets className="w-48 h-48" />
        </div>
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
        
        {/* Floating Particles */}
        <div className="absolute top-20 left-1/4 w-2 h-2 bg-white/20 rounded-full animate-float" />
        <div className="absolute bottom-20 right-1/4 w-3 h-3 bg-white/10 rounded-full animate-float-delayed" />
        <div className="absolute top-1/3 right-10 w-2 h-2 bg-white/15 rounded-full animate-float delay-700" />
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <span className="text-primary-lightest font-semibold tracking-widest text-sm uppercase inline-block animate-on-scroll opacity-0">
            Quality & Sustainability
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 animate-on-scroll opacity-0" style={{ animationDelay: '0.2s' }}>
            Pure from Source to You
          </h2>
          <p className="text-primary-lightest max-w-2xl mx-auto animate-on-scroll opacity-0" style={{ animationDelay: '0.4s' }}>
            Our commitment to quality goes beyond the bottle — it&apos;s about protecting 
            nature for generations to come.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {qualities.map((item) => (
            <div 
              key={item.title} 
              className="quality-card bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-500 group opacity-0 hover:scale-105 hover:shadow-2xl"
              style={{ animationDelay: `${item.delay}ms` }}
            >
              <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300 group-hover:rotate-6`}>
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-primary-lightest transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-primary-lightest text-sm group-hover:text-white transition-colors duration-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 pt-16 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '98%', label: 'Water Efficiency', delay: 100 },
            { value: '5M+', label: 'Bottles Recycled', delay: 200 },
            { value: '100%', label: 'Natural Source', delay: 300 },
            { value: '12', label: 'Quality Checks', delay: 400 },
          ].map((stat, index) => (
            <div 
              key={index}
              className="group animate-on-scroll opacity-0"
              style={{ animationDelay: `${stat.delay}ms` }}
            >
              <div className="text-3xl font-bold group-hover:scale-110 transition-all duration-300 group-hover:text-primary-lightest">
                {stat.value}
              </div>
              <div className="text-sm text-primary-lightest mt-1 group-hover:text-white transition-colors duration-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-12 flex justify-center animate-on-scroll opacity-0" style={{ animationDelay: '0.5s' }}>
          <div className="bg-white/10 backdrop-blur-sm rounded-full px-8 py-3 flex items-center gap-4 hover:bg-white/20 transition-all duration-300 hover:scale-105">
            <Gem className="w-5 h-5 text-primary-lightest animate-pulse-slow" />
            <span className="text-sm font-medium">Certified Pure • Est. 2012 • Family Owned</span>
            <Sparkles className="w-4 h-4 text-primary-lightest animate-pulse-slow delay-700" />
          </div>
        </div>
      </div>
    </section>
  )
}