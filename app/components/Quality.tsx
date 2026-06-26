import { Award, Recycle, Clock, Users, Droplets, Leaf, Shield, Zap, Gem } from 'lucide-react'

const qualities = [
  {
    icon: Shield,
    title: 'Premium Quality',
    description: 'Certified by international quality standards for purity and safety.',
    color: 'bg-blue-500/20',
  },
  {
    icon: Recycle,
    title: '100% Recyclable',
    description: 'Committed to sustainability with eco-friendly packaging materials.',
    color: 'bg-green-500/20',
  },
  {
    icon: Clock,
    title: 'Freshness Guaranteed',
    description: 'Bottled within 24 hours of extraction from the mountain source.',
    color: 'bg-yellow-500/20',
  },
  {
    icon: Users,
    title: 'Community Focused',
    description: 'Supporting local communities and water conservation initiatives.',
    color: 'bg-purple-500/20',
  },
  {
    icon: Leaf,
    title: 'Carbon Neutral',
    description: 'Committed to reducing our environmental footprint.',
    color: 'bg-emerald-500/20',
  },
  {
    icon: Zap,
    title: 'Mineral Rich',
    description: 'Naturally enriched with essential minerals for optimal health.',
    color: 'bg-orange-500/20',
  },
]

export default function Quality() {
  return (
    <section id="quality" className="py-20 bg-primary text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,_rgba(255,255,255,0.08)_0%,_transparent_50%)]" />
        <div className="absolute top-10 right-10 opacity-10">
          <Droplets className="w-32 h-32" />
        </div>
        <div className="absolute bottom-10 left-10 opacity-5">
          <Droplets className="w-48 h-48" />
        </div>
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <span className="text-primary-lightest font-semibold tracking-widest text-sm uppercase">
            Quality & Sustainability
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pure from Source to You
          </h2>
          <p className="text-primary-lightest max-w-2xl mx-auto">
            Our commitment to quality goes beyond the bottle — it&apos;s about protecting 
            nature for generations to come.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {qualities.map((item) => (
            <div 
              key={item.title} 
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 group"
            >
              <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition`}>
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">{item.title}</h3>
              <p className="text-primary-lightest text-sm">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 pt-16 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="group">
            <div className="text-3xl font-bold group-hover:scale-110 transition">98%</div>
            <div className="text-sm text-primary-lightest mt-1">Water Efficiency</div>
          </div>
          <div className="group">
            <div className="text-3xl font-bold group-hover:scale-110 transition">5M+</div>
            <div className="text-sm text-primary-lightest mt-1">Bottles Recycled</div>
          </div>
          <div className="group">
            <div className="text-3xl font-bold group-hover:scale-110 transition">100%</div>
            <div className="text-sm text-primary-lightest mt-1">Natural Source</div>
          </div>
          <div className="group">
            <div className="text-3xl font-bold group-hover:scale-110 transition">12</div>
            <div className="text-sm text-primary-lightest mt-1">Quality Checks</div>
          </div>
        </div>

        {/* Trust Badge */}
        <div className="mt-12 flex justify-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-full px-8 py-3 flex items-center gap-4">
            <Gem className="w-5 h-5 text-primary-lightest" />
            <span className="text-sm font-medium">Certified Pure • Est. 2012 • Family Owned</span>
          </div>
        </div>
      </div>
    </section>
  )
}