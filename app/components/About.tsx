import { Droplets, Mountain, Leaf, Award, Shield, Heart, Sparkles, Clock } from 'lucide-react'

const features = [
  {
    icon: Mountain,
    title: 'Pristine Source',
    description: 'Sourced from untouched mountain springs at 2,500m elevation.',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly',
    description: 'Sustainable bottling with 100% recyclable BPA-free materials.',
  },
  {
    icon: Shield,
    title: 'Quality Assured',
    description: 'Rigorous testing at every stage for absolute purity.',
  },
  {
    icon: Heart,
    title: 'Mineral Enriched',
    description: 'Naturally rich in calcium, magnesium, and potassium.',
  },
  {
    icon: Award,
    title: 'Award Winning',
    description: 'Recognized for excellence in natural spring water quality.',
  },
  {
    icon: Sparkles,
    title: 'Perfect Hydration',
    description: 'Optimal pH balance for superior hydration and taste.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold tracking-widest text-sm uppercase">
            About Burka
          </span>
          <h2 className="section-title">Water as Nature Intended</h2>
          <p className="section-subtitle">
            Burka Natural Water is more than just water — it&apos;s a commitment to purity, 
            health, and sustainability. From our mountain source to your table.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/3] bg-gradient-to-br from-primary-lightest/30 to-primary/10 rounded-3xl p-8">
              <div className="h-full flex flex-col items-center justify-center border-2 border-primary/10 rounded-2xl p-8">
                <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mb-6 transform rotate-3 hover:rotate-0 transition duration-500">
                  <span className="text-white font-bold text-3xl">B</span>
                </div>
                <h3 className="text-2xl font-bold text-primary">Burka</h3>
                <p className="text-gray-500 text-sm mt-1">Est. 2012</p>
                <div className="mt-4 flex gap-2">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-2 h-2 bg-primary rounded-full" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm mt-6 text-center max-w-xs">
                  &ldquo;Bringing the purest mountain water to the world, 
                  one drop at a time.&rdquo;
                </p>
                <div className="mt-4 flex items-center gap-2 text-primary">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-semibold">10+ Years of Excellence</span>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-white px-6 py-3 rounded-2xl shadow-lg">
              <div className="text-sm font-semibold">100% Natural</div>
            </div>
            <div className="absolute -top-6 -left-6 bg-white shadow-lg px-4 py-2 rounded-xl">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm font-semibold text-dark">Pure Source</span>
              </div>
            </div>
          </div>

          <div>
            <p className="text-gray-600 leading-relaxed mb-6">
              Founded in 2012, Burka Natural Water was born from a simple belief: 
              that everyone deserves access to pure, natural water. Our source is 
              nestled deep in the mountains, where water flows through layers of 
              ancient rock, naturally filtering and enriching it with essential minerals.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              We protect our source with the utmost care, ensuring every bottle of 
              Burka delivers the same exceptional purity and taste that nature intended.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div 
                  key={feature.title} 
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-primary/5 transition-colors group"
                >
                  <feature.icon className="w-5 h-5 text-primary mt-0.5 flex-shrink-0 group-hover:scale-110 transition" />
                  <div>
                    <div className="font-semibold text-sm text-dark">{feature.title}</div>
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