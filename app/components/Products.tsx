'use client'

import { useState } from 'react'
import { Droplets, Star, Package, ShoppingBag, Plus } from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'Burka Classic',
    size: '500 ml',
    price: '$2.49',
    description: 'The perfect daily hydration companion. Light, crisp, and refreshing.',
    popular: true,
    type: 'PET Bottle',
    badge: 'Best Seller',
  },
  {
    id: 2,
    name: 'Burka Family',
    size: '1.5 L',
    price: '$4.49',
    description: 'Ideal for families and gatherings. Same great taste, larger size.',
    popular: false,
    type: 'PET Bottle',
    badge: 'Value',
  },
  {
    id: 3,
    name: 'Burka Premium',
    size: '750 ml',
    price: '$3.99',
    description: 'Elegant glass bottle for those who appreciate premium quality.',
    popular: false,
    type: 'Glass Bottle',
    badge: 'Premium',
  },
  {
    id: 4,
    name: 'Burka Sport',
    size: '1 L',
    price: '$3.29',
    description: 'Designed for active lifestyles with a convenient sports cap.',
    popular: false,
    type: 'PET Bottle',
    badge: 'Active',
  },
]

export default function Products() {
  const [cartItems, setCartItems] = useState<number[]>([])

  const addToCart = (id: number) => {
    setCartItems([...cartItems, id])
    setTimeout(() => {
      setCartItems(cartItems.filter(item => item !== id))
    }, 2000)
  }

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold tracking-widest text-sm uppercase">
            Our Collection
          </span>
          <h2 className="section-title">Choose Your Burka</h2>
          <p className="section-subtitle">
            Every bottle delivers the same mountain-fresh purity, in sizes that fit your life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className={`bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 relative ${
                product.popular ? 'ring-2 ring-primary' : ''
              }`}
            >
              {product.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-4 py-1 rounded-full">
                  {product.badge}
                </div>
              )}
              
              {!product.popular && product.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gray-200 text-gray-700 text-xs font-bold px-4 py-1 rounded-full">
                  {product.badge}
                </div>
              )}
              
              <div className="flex items-center justify-between mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-lightest/30 to-primary/10 rounded-2xl flex items-center justify-center group">
                  <Droplets className="w-7 h-7 text-primary group-hover:scale-110 transition" />
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                  ))}
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-dark">{product.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-primary font-semibold text-sm">{product.size}</span>
                <span className="text-xs text-gray-400">•</span>
                <span className="text-xs text-gray-400">{product.type}</span>
              </div>
              <p className="text-gray-500 text-sm mt-3">{product.description}</p>
              
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                <span className="text-2xl font-bold text-primary">{product.price}</span>
                <button 
                  onClick={() => addToCart(product.id)}
                  className={`bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary-light transition-colors flex items-center gap-1 ${
                    cartItems.includes(product.id) ? 'bg-green-500' : ''
                  }`}
                >
                  {cartItems.includes(product.id) ? (
                    'Added ✓'
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      Order
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bulk Order */}
        <div className="mt-12 bg-gradient-to-r from-primary/5 to-primary-light/5 rounded-3xl p-8 text-center border border-primary/10">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Package className="w-6 h-6 text-primary" />
            <h3 className="text-xl font-bold text-primary">Bulk Orders Available</h3>
          </div>
          <p className="text-gray-600 mb-4">Contact us for wholesale pricing and custom orders.</p>
          <button className="btn-primary text-sm py-2 px-6 flex items-center gap-2 mx-auto">
            <Plus className="w-4 h-4" />
            Request Quote
          </button>
        </div>
      </div>
    </section>
  )
}