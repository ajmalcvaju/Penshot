import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, ExternalLink, ShieldCheck, Globe } from 'lucide-react'
import PageTransition from '../components/PageTransition'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission logic
    console.log('Form Submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
  }

  const openWhatsApp = () => {
    const text = `Hello PENSHOT, I'm interested in your services. My name is ${formData.name}.`
    window.open(`https://wa.me/919048111222?text=${encodeURIComponent(text)}`, '_blank')
  }

  const contactInfo = [
    { icon: MapPin, title: 'Visit Our Studio', content: 'Velliparamba, Kozhikode, Kerala 673008', link: 'https://goo.gl/maps/xyz' },
    { icon: Phone, title: 'Call Us Directly', content: '+91 9048 111 222', link: 'tel:+919048111222' },
    { icon: Mail, title: 'Email Support', content: 'hello@penshot.com', link: 'mailto:hello@penshot.com' },
    { icon: Clock, title: 'Business Hours', content: 'Mon–Sat: 10 AM – 8 PM', link: null },
  ]

  return (
    <PageTransition>
      <div className="min-h-screen py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20 space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-poppins font-bold dark:text-white"
            >
              Let's <span className="text-primary">Connect</span>
            </motion.h1>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Whether you need a custom award or a bulk order for an event, we're here to help you create something extraordinary.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white dark:bg-gray-900 p-8 md:p-12 rounded-[3rem] shadow-2xl border border-gray-100 dark:border-gray-800"
            >
              <h2 className="text-3xl font-poppins font-bold dark:text-white mb-8">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-2">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary/20 dark:text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 0000 000 000"
                      className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary/20 dark:text-white"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary/20 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-2">Message</label>
                  <textarea
                    name="message"
                    required
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary/20 dark:text-white"
                  ></textarea>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-primary text-white px-8 py-5 rounded-2xl font-bold text-lg hover:bg-primary-light transition-all shadow-xl shadow-primary/20 flex items-center justify-center group"
                  >
                    Send Message <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                  <button
                    type="button"
                    onClick={openWhatsApp}
                    className="bg-green-500 text-white px-8 py-5 rounded-2xl font-bold text-lg hover:bg-green-600 transition-all shadow-xl shadow-green-500/20 flex items-center justify-center"
                  >
                    <MessageSquare className="mr-2 w-6 h-6" />
                    WhatsApp
                  </button>
                </div>
              </form>
            </motion.div>

            {/* Info Cards */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-12"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {contactInfo.map((info, idx) => (
                  <motion.a
                    key={idx}
                    href={info.link}
                    target={info.link && info.link.startsWith('http') ? '_blank' : undefined}
                    className={`p-8 rounded-[2rem] bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 group hover:border-primary transition-all duration-300 ${!info.link && 'pointer-events-none'}`}
                  >
                    <div className="w-14 h-14 bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-primary transition-colors">
                      <info.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-xl font-poppins font-bold dark:text-white mb-2">{info.title}</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{info.content}</p>
                    {info.link && (
                      <div className="mt-4 flex items-center text-primary text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                        Go To <ExternalLink className="ml-1 w-3 h-3" />
                      </div>
                    )}
                  </motion.a>
                ))}
              </div>

              {/* Map Placeholder / Embed */}
              <div className="rounded-[3rem] overflow-hidden h-80 bg-gray-100 dark:bg-gray-800 relative shadow-inner group">
                {/* Simulated Map Embed */}
                <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/75.83,11.25,12,0/800x400?access_token=pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJja2p6eHh4eHgwMDAwMnZ0eHh4eHh4eHh4In0')] bg-cover bg-center grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="w-12 h-12 bg-primary rounded-full animate-ping absolute -inset-0 opacity-20" />
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center relative z-10 shadow-2xl">
                      <MapPin className="text-white w-6 h-6" />
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 right-6 p-6 glass rounded-2xl flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-primary">Location</p>
                    <p className="font-bold dark:text-white">Velliparamba, Kozhikode</p>
                  </div>
                  <a href="https://goo.gl/maps/xyz" target="_blank" className="bg-primary text-white p-3 rounded-xl shadow-lg shadow-primary/30">
                    <Globe className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Trust Badge */}
              <div className="p-8 rounded-[2rem] bg-primary/5 border border-primary/10 flex items-center space-x-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <ShieldCheck className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold dark:text-white">Safe & Secure Ordering</h4>
                  <p className="text-sm text-gray-500">We prioritize your data privacy and order security.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating WhatsApp Button */}
        <motion.a
          href="https://wa.me/919048111222"
          target="_blank"
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          whileHover={{ scale: 1.1 }}
          className="fixed bottom-10 right-10 w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 z-50 group"
        >
          <MessageSquare className="w-8 h-8 group-hover:rotate-12 transition-transform" />
          <span className="absolute right-full mr-4 bg-white dark:bg-gray-900 px-4 py-2 rounded-xl text-gray-700 dark:text-white text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-gray-100 dark:border-gray-800">
            Chat with us!
          </span>
        </motion.a>
      </div>
    </PageTransition>
  )
}

export default Contact
