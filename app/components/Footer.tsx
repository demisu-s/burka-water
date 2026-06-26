import { Droplets, Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react'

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
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid md:grid-cols-4 gap-8 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">B</span>
              </div>
              <div>
                <span className="text-2xl font-bold text-white">Burka</span>
                <span className="block text-[10px] tracking-[0.15em] text-primary-lightest font-semibold uppercase">
                  Natural Water
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Pure & Refreshing — bringing the finest mountain spring water to your table since 2012.
            </p>
            <div className="flex gap-3 mt-4">
              {socialIcons.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition group"
                >
                  <social.icon className="w-4 h-4 group-hover:scale-110 transition" />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold mb-4 text-sm">{section.title}</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="hover:text-white transition hover:pl-1 duration-200">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">Stay Updated</h4>
            <p className="text-sm text-gray-400 mb-4">
              Subscribe for news and special offers.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 bg-white/10 rounded-l-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-gray-500"
              />
              <button className="bg-primary px-4 py-2 rounded-r-xl hover:bg-primary-light transition group">
                <Mail className="w-4 h-4 group-hover:scale-110 transition" />
              </button>
            </div>
            <div className="mt-3 text-xs text-gray-500">
              We respect your privacy. Unsubscribe anytime.
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Burka Natural Water. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
            <a href="#" className="hover:text-white transition">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
    
  )
}