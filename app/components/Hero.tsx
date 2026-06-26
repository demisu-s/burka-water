'use client'

import { useEffect, useRef } from 'react'
import { Droplets, Shield, ChevronRight, Sparkles, Zap } from 'lucide-react'
import Image from 'next/image'

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return
      const { clientX, clientY } = e
      const { width, height, left, top } = heroRef.current.getBoundingClientRect()
      const x = (clientX - left) / width
      const y = (clientY - top) / height
      
      const elements = heroRef.current.querySelectorAll('.parallax')
      elements.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-speed') || '0.02')
        const moveX = (x - 0.5) * speed * 100
        const moveY = (y - 0.5) * speed * 100
        ;(el as HTMLElement).style.transform = `translate(${moveX}px, ${moveY}px)`
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section 
      ref={heroRef}
      className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-primary-sky/30 via-white to-primary-lightest/20 pt-20"
    >
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-lightest/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary-sky/20 rounded-full blur-3xl animate-pulse-slow delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-primary/5 rounded-full animate-rotate" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-primary/5 rounded-full animate-rotate" style={{ animationDirection: 'reverse' }} />
        
        {/* Floating Bubbles */}
        <div className="absolute top-20 left-20 w-4 h-4 bg-primary/20 rounded-full animate-float" />
        <div className="absolute top-40 right-40 w-6 h-6 bg-primary/10 rounded-full animate-float-delayed" />
        <div className="absolute bottom-40 left-1/3 w-3 h-3 bg-primary/15 rounded-full animate-float delay-700" />
        <div className="absolute bottom-20 right-20 w-5 h-5 bg-primary/10 rounded-full animate-float-delayed" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="flex items-center gap-3 mb-6 animate-slide-up">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center animate-pulse-slow">
                <Droplets className="w-5 h-5 text-primary" />
              </div>
              <span className="text-primary font-semibold tracking-widest text-sm uppercase">
                Pure & Refreshing
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-primary inline-block animate-slide-up-delayed">
                Burka
              </span>
              <br />
              <span className="text-dark inline-block animate-slide-up-delayed delay-100">
                Natural Spring
              </span>
              <br />
              <span className="text-primary-light inline-block animate-slide-up-delayed delay-200">
                Water
              </span>
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 max-w-lg animate-fade-in-delayed">
              Experience the pure taste of nature with Burka. Sourced from 
              pristine mountain springs, every drop is naturally filtered 
              and enriched with essential minerals.
            </p>
            
            <div className="flex flex-wrap gap-4 animate-fade-in-delayed delay-500">
              <button className="btn-primary flex items-center gap-2 group">
                Explore Products
                <ChevronRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
              <button className="btn-outline hover:scale-105 transition-transform duration-300">
                Learn More
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 mt-12 pt-8 border-t border-gray-200 animate-fade-in-delayed delay-700">
              <div className="flex items-center gap-3 group cursor-default">
                <Shield className="w-5 h-5 text-primary group-hover:scale-110 transition-transform duration-300" />
                <span className="text-sm text-gray-600">100% Natural Source</span>
              </div>
              <div className="flex items-center gap-3 group cursor-default">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm text-gray-600">Certified Pure</span>
              </div>
              <div className="flex items-center gap-3 group cursor-default">
                <Zap className="w-5 h-5 text-primary group-hover:scale-110 transition-transform duration-300" />
                <span className="text-sm text-gray-600">pH 9.2</span>
              </div>
            </div>
          </div>

          {/* Right Hero Image */}
          <div className="relative animate-fade-in-delayed delay-300">
            <div className="aspect-square max-w-lg mx-auto">
              <div className="w-full h-full rounded-3xl bg-gradient-to-br from-primary via-primary-light to-primary-lighter p-1 shadow-2xl hover:shadow-3xl transition-shadow duration-500">
                <div className="w-full h-full rounded-3xl bg-white/10 backdrop-blur-sm flex flex-col items-center justify-center p-12 relative overflow-hidden group">
                  {/* Animated Shimmer Effect */}
                  <div className="absolute inset-0 animate-shimmer" />
                  
                  {/* Logo in Hero */}
                  <div className="relative w-40 h-40 mb-6 animate-float">
                    <Image
                      src="/images/logo.png"
                      alt="Burka Logo"
                      fill
                      className="object-contain drop-shadow-2xl filter brightness-200 contrast-125"
                    />
                  </div>
                  
                  <div className="text-center text-white relative z-10">
                    <div className="text-4xl font-bold tracking-tight">Burka</div>
                    <div className="text-sm tracking-[0.3em] uppercase mt-2 opacity-80">
                      Natural Water
                    </div>
                    <div className="mt-4 w-16 h-1 bg-white/50 mx-auto rounded-full animate-pulse-slow" />
                    <div className="mt-4 text-sm opacity-60">Est. 2012</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Badges */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 animate-bounce-slow hover:shadow-2xl transition-shadow duration-300">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center group">
                  <Droplets className="w-5 h-5 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div>
                  <div className="text-sm font-bold text-dark">Pure Taste</div>
                  <div className="text-xs text-gray-500">Natural Minerals</div>
                </div>
              </div>
            </div>
            
            <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 animate-bounce-slow delay-700 hover:shadow-2xl transition-shadow duration-300">
              <div className="flex items-center gap-3">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">9.2</div>
                  <div className="text-xs text-gray-500">pH Level</div>
                </div>
              </div>
            </div>

            <div className="absolute top-1/2 -left-8 bg-white rounded-2xl shadow-xl p-3 animate-bounce-slow delay-1000 hover:shadow-2xl transition-shadow duration-300 hidden lg:block">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                <div className="text-xs font-semibold text-dark">100% Natural</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}