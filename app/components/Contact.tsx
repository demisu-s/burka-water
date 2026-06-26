'use client'

import { useState, useRef, useEffect } from 'react'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, MessageCircle, Sparkles } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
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

    const elements = sectionRef.current?.querySelectorAll('.contact-item')
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setSubmitted(true)
    setLoading(false)
    setFormData({ name: '', email: '', subject: '', message: '' })
    
    setTimeout(() => setSubmitted(false), 4000)
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: '+1 (800) 555-BURK',
      sub: 'Mon-Fri, 9am-6pm',
      delay: 100,
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'hello@burkawater.com',
      sub: 'We respond within 24 hours',
      delay: 200,
    },
    {
      icon: MapPin,
      title: 'Address',
      details: '456 Spring Valley Road',
      sub: 'Mountain View, CA 94043',
      delay: 300,
    },
    {
      icon: Clock,
      title: 'Office Hours',
      details: 'Monday - Friday',
      sub: '9:00 AM - 6:00 PM',
      delay: 400,
    },
  ]

  return (
    <section id="contact" className="py-20 bg-white relative overflow-hidden" ref={sectionRef}>
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 rounded-full blur-3xl opacity-30" />
      
      <div className="container-custom relative">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold tracking-widest text-sm uppercase contact-item opacity-0">
            Get in Touch
          </span>
          <h2 className="section-title contact-item opacity-0" style={{ animationDelay: '0.2s' }}>
            Contact Burka
          </h2>
          <p className="section-subtitle contact-item opacity-0" style={{ animationDelay: '0.4s' }}>
            Have questions about Burka Natural Water? We&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map((item, index) => (
              <div 
                key={index} 
                className="contact-item flex items-start gap-4 p-4 rounded-xl hover:bg-primary/5 transition-all duration-300 group opacity-0 hover:shadow-lg hover:-translate-y-1"
                style={{ animationDelay: `${item.delay}ms` }}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300 group-hover:scale-110">
                  <item.icon className="w-5 h-5 text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <div>
                  <div className="font-semibold text-dark group-hover:text-primary transition-colors duration-300">
                    {item.title}
                  </div>
                  <div className="text-gray-600">{item.details}</div>
                  <div className="text-sm text-gray-400">{item.sub}</div>
                </div>
              </div>
            ))}

            {/* Social Chat */}
            <div className="contact-item mt-6 p-4 bg-primary/5 rounded-xl flex items-center gap-4 opacity-0 hover:bg-primary/10 transition-all duration-300 hover:shadow-lg" style={{ animationDelay: '500ms' }}>
              <MessageCircle className="w-6 h-6 text-primary animate-pulse-slow" />
              <div>
                <div className="font-semibold text-dark">Live Chat</div>
                <div className="text-sm text-gray-500">Available 24/7 for support</div>
              </div>
              <button className="ml-auto bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary-light transition-all duration-300 hover:scale-105">
                Chat Now
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 contact-item opacity-0" style={{ animationDelay: '300ms' }}>
            <form onSubmit={handleSubmit} className="bg-gray-50 rounded-3xl p-8 space-y-6 hover:shadow-2xl transition-all duration-500">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-dark mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all duration-300 hover:shadow-md"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-dark mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all duration-300 hover:shadow-md"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-dark mb-2">
                  Subject <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all duration-300 hover:shadow-md"
                  placeholder="How can we help?"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-dark mb-2">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all duration-300 hover:shadow-md resize-none"
                  placeholder="Tell us about your inquiry..."
                />
              </div>
              
              <button 
                type="submit" 
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
                disabled={loading}
              >
                {/* Shimmer Effect */}
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : submitted ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    Send Message
                  </>
                )}
              </button>

              {submitted && (
                <div className="text-center text-green-600 text-sm animate-pulse flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  ✓ Your message has been sent successfully. We&apos;ll get back to you soon!
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}