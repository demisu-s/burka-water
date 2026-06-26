'use client'

import { useState, useEffect, useRef } from 'react'
import { Droplets, Star, Package, ShoppingBag, Plus, Sparkles } from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'Burka Classic',
    size: '500 ml',
    price: '30 ETB',
    description: 'The perfect daily hydration companion. Light, crisp, and refreshing.',
    popular: true,
    type: 'PET Bottle',
    badge: 'Best Seller',
    image: '/images/product-1.png',
  },
  {
    id: 2,
    name: 'Burka Family',
    size: '1.5 L',
    price: '65 ETB',
    description: 'Ideal for families and gatherings. Same great taste, larger size.',
    popular: false,
    type: 'PET Bottle',
    badge: 'Value',
    image: '/images/product-2.png',
  },
  {
    id: 3,
    name: 'Burka Premium',
    size: '750 ml',
    price: '60 ETB',
    description: 'Elegant glass bottle for those who appreciate premium quality.',
    popular: false,
    type: 'Glass Bottle',
    badge: 'Premium',
    image: '/images/product-3.png',
  },
  {
    id: 4,
    name: 'Burka Sport',
    size: '1 L',
    price: '50 ETB',
    description: 'Designed for active lifestyles with a convenient sports cap.',
    popular: false,
    type: 'PET Bottle',
    badge: 'Active',
    image: '/images/product-4.png',
  },
]

export default function Products() {
  const [cartItems, setCartItems] = useState<number[]>([])
  const [hoveredId, setHoveredId] = useState<number | null>(null)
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

    const elements = sectionRef.current?.querySelectorAll('.product-card')
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const addToCart = (id: number) => {
    setCartItems([...cartItems, id])
    setTimeout(() => {
      setCartItems(cartItems.filter(item => item !== id))
    }, 2000)
  }

  return (
    <section id="products" className="py-20 bg-gray-50 relative overflow-hidden" ref={sectionRef}>
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_rgba(10,75,122,0.03)_0%,_transparent_50%)]" />
      
      <div className="container-custom relative">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold tracking-widest text-sm uppercase inline-block animate-on-scroll opacity-0">
            Our Collection
          </span>
          <h2 className="section-title animate-on-scroll opacity-0" style={{ animationDelay: '0.2s' }}>
            Choose Your Burka
          </h2>
          <p className="section-subtitle animate-on-scroll opacity-0" style={{ animationDelay: '0.4s' }}>
            Every bottle delivers the same mountain-fresh purity, in sizes that fit your life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`product-card bg-white rounded-2xl p-6 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 relative opacity-0 ${
                product.popular ? 'ring-2 ring-primary' : ''
              }`}
              style={{ animationDelay: `${index * 0.15}s` }}
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {product.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-4 py-1 rounded-full animate-bounce-slow">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    {product.badge}
                  </span>
                </div>
              )}
              
              {!product.popular && product.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gray-200 text-gray-700 text-xs font-bold px-4 py-1 rounded-full">
                  {product.badge}
                </div>
              )}
              
              <div className="flex items-center justify-between mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-lightest/30 to-primary/10 rounded-2xl flex items-center justify-center group transition-all duration-300 hover:shadow-lg">
                  <Droplets className={`w-7 h-7 text-primary transition-all duration-300 ${
                    hoveredId === product.id ? 'scale-110 rotate-12' : ''
                  }`} />
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-3 h-3 fill-primary text-primary transition-all duration-300 ${
                        hoveredId === product.id ? 'scale-110' : ''
                      }`}
                      style={{ transitionDelay: `${i * 50}ms` }}
                    />
                  ))}
                </div>
              </div>
              
              <h3 className={`text-lg font-bold text-dark transition-all duration-300 ${
                hoveredId === product.id ? 'text-primary' : ''
              }`}>
                {product.name}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-primary font-semibold text-sm">{product.size}</span>
                <span className="text-xs text-gray-400">•</span>
                <span className="text-xs text-gray-400">{product.type}</span>
              </div>
              <p className="text-gray-500 text-sm mt-3">{product.description}</p>
              
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                <span className={`text-2xl font-bold text-primary transition-all duration-300 ${
                  hoveredId === product.id ? 'scale-110' : ''
                }`}>
                  {product.price}
                </span>
                <button 
                  onClick={() => addToCart(product.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-1 ${
                    cartItems.includes(product.id) 
                      ? 'bg-green-500 text-white hover:bg-green-600' 
                      : 'bg-primary text-white hover:bg-primary-light hover:scale-105'
                  }`}
                >
                  {cartItems.includes(product.id) ? (
                    'Added ✓'
                  ) : (
                    <>
                      <ShoppingBag className={`w-4 h-4 transition-all duration-300 ${
                        hoveredId === product.id ? 'animate-bounce' : ''
                      }`} />
                      Order
                    </>
                  )}
                </button>
              </div>

              {/* Hover Glow Effect */}
              {hoveredId === product.id && (
                <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{
                  boxShadow: 'inset 0 0 30px rgba(10, 75, 122, 0.05)'
                }} />
              )}
            </div>
          ))}
        </div>

        {/* Bulk Order */}
        <div className="mt-12 bg-gradient-to-r from-primary/5 to-primary-light/5 rounded-3xl p-8 text-center border border-primary/10 hover:border-primary/30 transition-all duration-500 hover:shadow-xl transform hover:-translate-y-1">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Package className="w-6 h-6 text-primary animate-bounce-slow" />
            <h3 className="text-xl font-bold text-primary">Bulk Orders Available</h3>
          </div>
          <p className="text-gray-600 mb-4">Contact us for wholesale pricing and custom orders.</p>
          <button className="btn-primary text-sm py-2 px-6 flex items-center gap-2 mx-auto hover:scale-105 transition-transform duration-300">
            <Plus className="w-4 h-4" />
            Request Quote
          </button>
        </div>
      </div>
    </section>
  )
}