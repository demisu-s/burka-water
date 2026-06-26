'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, MessageCircle } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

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
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'hello@burkawater.com',
      sub: 'We respond within 24 hours',
    },
    {
      icon: MapPin,
      title: 'Address',
      details: '456 Spring Valley Road',
      sub: 'Mountain View, CA 94043',
    },
    {
      icon: Clock,
      title: 'Office Hours',
      details: 'Monday - Friday',
      sub: '9:00 AM - 6:00 PM',
    },
  ]

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold tracking-widest text-sm uppercase">
            Get in Touch
          </span>
          <h2 className="section-title">Contact Burka</h2>
          <p className="section-subtitle">
            Have questions about Burka Natural Water? We&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map((item, index) => (
              <div 
                key={index} 
                className="flex items-start gap-4 p-4 rounded-xl hover:bg-primary/5 transition-colors group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition">
                  <item.icon className="w-5 h-5 text-primary group-hover:text-white" />
                </div>
                <div>
                  <div className="font-semibold text-dark">{item.title}</div>
                  <div className="text-gray-600">{item.details}</div>
                  <div className="text-sm text-gray-400">{item.sub}</div>
                </div>
              </div>
            ))}

            {/* Social Chat */}
            <div className="mt-6 p-4 bg-primary/5 rounded-xl flex items-center gap-4">
              <MessageCircle className="w-6 h-6 text-primary" />
              <div>
                <div className="font-semibold text-dark">Live Chat</div>
                <div className="text-sm text-gray-500">Available 24/7 for support</div>
              </div>
              <button className="ml-auto bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary-light transition">
                Chat Now
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="bg-gray-50 rounded-3xl p-8 space-y-6">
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
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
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
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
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
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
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
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition resize-none"
                  placeholder="Tell us about your inquiry..."
                />
              </div>
              
              <button 
                type="submit" 
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading}
              >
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
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>

              {submitted && (
                <div className="text-center text-green-600 text-sm animate-pulse">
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