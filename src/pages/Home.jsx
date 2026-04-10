import { motion } from 'framer-motion'
import { ArrowRight, Trophy, Award, Star, ShieldCheck, ChevronRight, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition'
import MagneticButton from '../components/MagneticButton'

const Home = () => {
  const categories = [
    { id: 1, title: 'Trophies', icon: Trophy, count: '500+ Designs', image: 'https://images.unsplash.com/photo-1579548122064-c4b216cbf390?q=80&w=500&auto=format&fit=crop' },
    { id: 2, title: 'Medals', icon: Award, count: '200+ Designs', image: 'https://images.unsplash.com/photo-1612831455359-970e23a1e4e9?q=80&w=500&auto=format&fit=crop' },
    { id: 3, title: 'Custom Awards', icon: Star, count: 'Bespoke Works', image: 'https://images.unsplash.com/photo-1589187151003-0dd3b9794958?q=80&w=500&auto=format&fit=crop' },
    { id: 4, title: 'Acrylic Mementos', icon: ShieldCheck, count: 'Modern Style', image: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=500&auto=format&fit=crop' },
  ]

  const featuredProducts = [
    { id: 1, name: 'Crystal Excellence Trophy', category: 'Trophies', price: '₹1,200', image: 'https://images.unsplash.com/photo-1579548122064-c4b216cbf390?q=80&w=400&auto=format&fit=crop' },
    { id: 2, name: 'Golden Victory Medal', category: 'Medals', price: '₹350', image: 'https://images.unsplash.com/photo-1612831455359-970e23a1e4e9?q=80&w=400&auto=format&fit=crop' },
    { id: 3, name: 'Modern Acrylic Plaque', category: 'Acrylic', price: '₹850', image: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=400&auto=format&fit=crop' },
    { id: 4, name: 'Brass Corporate Award', category: 'Custom', price: '₹2,500', image: 'https://images.unsplash.com/photo-1589187151003-0dd3b9794958?q=80&w=400&auto=format&fit=crop' },
  ]

  const testimonials = [
    { id: 1, name: 'Rahul Sharma', role: 'Event Organizer', content: 'The quality of the trophies was exceptional. PENSHOT really knows how to make an event special.', avatar: 'https://i.pravatar.cc/150?u=1' },
    { id: 2, name: 'Anita Joseph', role: 'School Principal', content: 'We ordered 500 medals for our sports day. Everything was delivered on time and looked premium.', avatar: 'https://i.pravatar.cc/150?u=2' },
    { id: 3, name: 'Vikram Singh', role: 'CEO, TechCorp', content: 'Their custom acrylic awards are modern and sophisticated. Highly recommend for corporate needs.', avatar: 'https://i.pravatar.cc/150?u=3' },
  ]

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center px-6 overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
                Premium Mementos & Design
              </span>
              <h1 className="text-5xl md:text-7xl font-poppins font-bold leading-tight dark:text-white">
                Crafting <span className="text-primary italic">Memories</span> That Last <span className="text-accent relative inline-block">Forever<motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ delay: 1, duration: 0.8 }} className="absolute bottom-2 left-0 h-2 bg-accent/20 -z-10" /></span>
              </h1>
              <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-lg leading-relaxed">
                We specialize in creating exquisite trophies, medals, and bespoke awards that celebrate achievement and honor excellence.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <MagneticButton>
                <Link
                  to="/products"
                  className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg flex items-center group hover:bg-primary-light transition-all shadow-xl hover:shadow-primary/40"
                >
                  View Products
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link
                  to="/contact"
                  className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white border-2 border-gray-200 dark:border-gray-800 px-8 py-4 rounded-full font-bold text-lg hover:border-primary transition-all"
                >
                  Contact Us
                </Link>
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-center space-x-6 pt-4"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?u=${i}`}
                    className="w-10 h-10 rounded-full border-2 border-white dark:border-black"
                    alt="Customer"
                  />
                ))}
              </div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Trusted by <span className="text-primary font-bold">1000+</span> customers in Kozhikode
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1589187151003-0dd3b9794958?q=80&w=800&auto=format&fit=crop"
                alt="Award Design"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-8 left-8">
                <p className="text-white font-poppins font-bold text-2xl">Premium Crystal Awards</p>
                <p className="text-white/80 text-sm">Bespoke Designs for Every Occasion</p>
              </div>
            </div>
            
            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-10 -right-10 w-32 h-32 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4 flex flex-col items-center justify-center z-20 border border-gray-100 dark:border-gray-700"
            >
              <Trophy className="w-10 h-10 text-primary mb-2" />
              <p className="text-[10px] font-bold uppercase tracking-widest dark:text-white">Gold Class</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -bottom-10 -left-10 glass p-6 rounded-2xl shadow-xl z-20"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white">
                  <Play className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <p className="font-bold text-sm dark:text-white">Watch Process</p>
                  <p className="text-xs text-gray-500">2:30 Min Video</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 px-6 bg-gray-50 dark:bg-black/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-poppins font-bold dark:text-white">Our Specialties</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Explore our wide range of recognition products designed to celebrate excellence and honor achievements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                <div className="h-48 overflow-hidden">
                  <img src={cat.image} alt={cat.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-8">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                    <cat.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-poppins font-bold mb-2 dark:text-white">{cat.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">{cat.count}</p>
                  <Link to={`/products?cat=${cat.title.toLowerCase()}`} className="text-primary font-bold flex items-center text-sm group-hover:underline">
                    Explore Now <ChevronRight className="ml-1 w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-poppins font-bold dark:text-white">Popular Choices</h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-md">
                Our most sought-after designs that have become favorites among our clients.
              </p>
            </div>
            <Link to="/products" className="hidden md:flex items-center text-primary font-bold hover:translate-x-1 transition-transform">
              See All Products <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-3xl aspect-[4/5] bg-gray-100 dark:bg-gray-800 mb-6">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/90 px-3 py-1 rounded-full text-xs font-bold dark:text-white">
                    {product.category}
                  </div>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6">
                    <button className="bg-white text-black px-6 py-3 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      View Details
                    </button>
                  </div>
                </div>
                <h4 className="font-poppins font-bold text-lg dark:text-white group-hover:text-primary transition-colors">{product.name}</h4>
                <p className="text-gray-500 dark:text-gray-400 font-medium">{product.price}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link to="/products" className="inline-flex items-center text-primary font-bold">
              See All Products <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-primary dark:bg-primary-dark rounded-[3rem] mx-4 my-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-20 text-white/5 font-poppins font-black text-[15rem] leading-none pointer-events-none">
          TRUST
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-poppins font-bold text-white mb-4">What Our Clients Say</h2>
            <p className="text-white/70 max-w-xl mx-auto italic">
              "We believe that every achievement deserves a grand celebration."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-white/30" />
                  <div>
                    <h4 className="font-bold text-white">{t.name}</h4>
                    <p className="text-white/60 text-xs">{t.role}</p>
                  </div>
                </div>
                <p className="text-white/80 leading-relaxed">"{t.content}"</p>
                <div className="flex mt-6 text-yellow-400">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-current" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-poppins font-bold dark:text-white leading-tight"
          >
            Ready to <span className="text-primary">Celebrate</span> Your Success?
          </motion.h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Let's create something extraordinary together. Contact us for custom designs and bulk orders.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/contact"
              className="bg-primary text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-primary-light transition-all shadow-xl hover:shadow-primary/30"
            >
              Get a Free Quote
            </Link>
            <a
              href="https://wa.me/919048111222"
              className="bg-green-500 text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-green-600 transition-all shadow-xl flex items-center justify-center"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}

export default Home
