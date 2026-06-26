'use client'

import { Droplets, Facebook, Twitter, Instagram, Youtube, Mail, Sparkles } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const footerLinks = [
  {
    title: 'Quick Links',
    links: [
      { name: 'Home', href: '#' },
      { name: 'About Us', href: '#about' },
      { name: 'Products', href: '#products' },
      { name: 'Quality', href: '#quality' },
    ],
  },
  {
    title: 'Support',
    links: [
      { name: 'FAQ', href: '#' },
      { name: 'Shipping Policy', href: '#' },
      { name: 'Returns', href: '#' },
      { name: 'Contact', href: '#contact' },
    ],
  },
]

const socialIcons = [
  { icon: Facebook, href: '#', label: 'Facebook', color: 'hover:bg-[#1877f2]' },
  { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:bg-[#000000]' },
  { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:bg-[#e4405f]' },
  { icon: Youtube, href: '#', label: 'YouTube', color: 'hover:bg-[#ff0000]' },
]

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-16 pb-8 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-primary-light to-primary-lightest animate-border-flow" />
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container-custom relative">
        <div className="grid md:grid-cols-4 gap-8 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="#" className="flex items-center gap-3 mb-4 group">
              <div className="relative w-12 h-12 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <Image
                  src="/images/logo.png"
                  alt="Burka Natural Water Logo"
                  fill
                  className="object-contain filter brightness-200 contrast-125"
                />
              </div>
              <div>
                <span className="text-2xl font-bold text-white group-hover:text-primary-lightest transition-colors duration-300">
                  Burka
                </span>
                <span className="block text-[10px] tracking-[0.15em] text-primary-lightest font-semibold uppercase">
                  Natural Water
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Pure & Refreshing — bringing the finest mountain spring water to your table since 2012.
            </p>
            <div className="flex gap-3 mt-4">
              {socialIcons.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className={`w-10 h-10 bg-white/10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 ${social.color}`}
                >
                  <social.icon className="w-4 h-4 group-hover:scale-110 transition" />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold mb-4 text-sm text-primary-lightest">{section.title}</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href} 
                      className="hover:text-white transition-all duration-300 hover:pl-2 inline-block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4 text-sm text-primary-lightest">Stay Updated</h4>
            <p className="text-sm text-gray-400 mb-4">
              Subscribe for news and special offers.
            </p>
            <div className="flex group">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 bg-white/10 rounded-l-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-gray-500 transition-all duration-300"
              />
              <button className="bg-primary px-4 py-2 rounded-r-xl hover:bg-primary-light transition-all duration-300 group-hover:shadow-lg group-hover:scale-105">
                <Mail className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              </button>
            </div>
            <div className="mt-3 text-xs text-gray-500 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              We respect your privacy. Unsubscribe anytime.
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Burka Natural Water. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-all duration-300 hover:scale-105">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-all duration-300 hover:scale-105">Terms of Service</a>
            <a href="#" className="hover:text-white transition-all duration-300 hover:scale-105">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}