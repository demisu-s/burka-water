import { Droplets, ArrowRight, Shield, ChevronRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-primary-sky/30 via-white to-primary-lightest/20 pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-lightest/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary-sky/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-primary/5 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-primary/5 rounded-full" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <Droplets className="w-5 h-5 text-primary" />
              </div>
              <span className="text-primary font-semibold tracking-widest text-sm uppercase">
                Pure & Refreshing
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-primary">Burka</span>
              <br />
              <span className="text-dark">Natural Spring</span>
              <br />
              <span className="text-primary-light">Water</span>
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 max-w-lg">
              Experience the pure taste of nature with Burka. Sourced from 
              pristine mountain springs, every drop is naturally filtered 
              and enriched with essential minerals.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button className="btn-primary flex items-center gap-2 group">
                Explore Products
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </button>
              <button className="btn-outline">
                Learn More
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 mt-12 pt-8 border-t border-gray-200">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-sm text-gray-600">100% Natural Source</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm text-gray-600">Certified Pure</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full" />
                <span className="text-sm text-gray-600">pH 9.2</span>
              </div>
            </div>
          </div>

          {/* Right Hero Image */}
          <div className="relative">
            <div className="aspect-square max-w-lg mx-auto">
              <div className="w-full h-full rounded-3xl bg-gradient-to-br from-primary via-primary-light to-primary-lighter p-1 shadow-2xl">
                <div className="w-full h-full rounded-3xl bg-white/10 backdrop-blur-sm flex flex-col items-center justify-center p-12">
                  <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mb-6 animate-float">
                    <span className="text-white font-bold text-5xl">B</span>
                  </div>
                  <div className="text-center text-white">
                    <div className="text-4xl font-bold">Burka</div>
                    <div className="text-sm tracking-[0.3em] uppercase mt-2 opacity-80">
                      Natural Water
                    </div>
                    <div className="mt-4 w-16 h-1 bg-white/50 mx-auto rounded-full" />
                    <div className="mt-4 text-sm opacity-60">Est. 2012</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Badges */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 animate-bounce-slow">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Droplets className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-bold text-dark">Pure Taste</div>
                  <div className="text-xs text-gray-500">Natural Minerals</div>
                </div>
              </div>
            </div>
            
            <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 animate-bounce-slow delay-700">
              <div className="flex items-center gap-3">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">9.2</div>
                  <div className="text-xs text-gray-500">pH Level</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}