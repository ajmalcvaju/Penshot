import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock, Send } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { title: 'Explore', links: [
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products' },
      { name: 'About', path: '/about' },
      { name: 'Gallery', path: '/gallery' },
    ] },
    { title: 'Categories', links: [
      { name: 'Trophies', path: '/products?cat=trophies' },
      { name: 'Medals', path: '/products?cat=medals' },
      { name: 'Custom Awards', path: '/products?cat=custom' },
      { name: 'Acrylic Mementos', path: '/products?cat=acrylic' },
    ] },
    { title: 'Help', links: [
      { name: 'Contact Us', path: '/contact' },
      { name: 'FAQs', path: '/faq' },
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Terms of Service', path: '/terms' },
    ] },
  ]

  return (
    <footer className="bg-gray-50 dark:bg-black pt-20 pb-10 px-6 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand Info */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <span className="font-poppins font-bold text-xl tracking-tight dark:text-white">
              PENSHOT
            </span>
          </Link>
          <p className="text-gray-600 dark:text-gray-400 max-w-xs leading-relaxed">
            Crafting memories that last forever. Premium trophies, medals, and custom design awards in Kozhikode.
          </p>
          <div className="flex space-x-4">
            {[Facebook, Instagram, Twitter].map((Icon, idx) => (
              <motion.a
                key={idx}
                href="#"
                whileHover={{ y: -5, color: '#1f6f5f' }}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 shadow-sm"
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Links */}
        {footerLinks.map((section, idx) => (
          <div key={idx} className="space-y-6">
            <h4 className="font-poppins font-bold text-lg dark:text-white">{section.title}</h4>
            <ul className="space-y-4">
              {section.links.map((link, lIdx) => (
                <li key={lIdx}>
                  <Link
                    to={link.path}
                    className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact Info */}
        <div className="space-y-6">
          <h4 className="font-poppins font-bold text-lg dark:text-white">Visit Us</h4>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 text-gray-600 dark:text-gray-400">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <span className="text-sm">Velliparamba, Kozhikode, Kerala, India</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
              <Phone className="w-5 h-5 text-primary shrink-0" />
              <span className="text-sm">+91 9048 111 222</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
              <Mail className="w-5 h-5 text-primary shrink-0" />
              <span className="text-sm">hello@penshot.com</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
              <Clock className="w-5 h-5 text-primary shrink-0" />
              <span className="text-sm">Mon–Sat: 10 AM – 8 PM</span>
            </div>
          </div>
          
          <div className="pt-4">
            <p className="text-sm font-medium mb-4 dark:text-gray-300">Newsletter</p>
            <div className="relative">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-full px-5 py-3 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 dark:text-white"
              />
              <button className="absolute right-2 top-1.5 w-9 h-9 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary-light transition-all">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <p className="text-sm text-gray-500 dark:text-gray-500">
          © {currentYear} PENSHOT – Mementos & Design Studio. All rights reserved.
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-500 flex items-center">
          Designed with <span className="text-accent mx-1">❤</span> by PENSHOT Team
        </p>
      </div>
    </footer>
  )
}

export default Footer
