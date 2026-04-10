import { motion } from 'framer-motion'
import { Trophy, Users, Award, MapPin, Calendar, Target, CheckCircle2 } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import { useInView } from 'react-intersection-observer'
import { useState, useEffect } from 'react'

const Counter = ({ value, title, suffix = '' }) => {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({ triggerOnce: true })

  useEffect(() => {
    if (inView) {
      let start = 0
      const end = parseInt(value)
      const duration = 2000
      const increment = end / (duration / 16)
      
      const timer = setInterval(() => {
        start += increment
        if (start >= end) {
          setCount(end)
          clearInterval(timer)
        } else {
          setCount(Math.floor(start))
        }
      }, 16)
      return () => clearInterval(timer)
    }
  }, [inView, value])

  return (
    <div ref={ref} className="text-center space-y-2">
      <div className="text-4xl md:text-5xl font-poppins font-bold text-primary">
        {count}{suffix}
      </div>
      <div className="text-gray-500 dark:text-gray-400 font-medium">{title}</div>
    </div>
  )
}

const About = () => {
  const timeline = [
    { year: '2023', title: 'The Beginning', description: 'PENSHOT was founded in Velliparamba with a vision to redefine the memento industry in Kozhikode.' },
    { year: '2024', title: 'Expansion', description: 'Moved to a larger studio and introduced state-of-the-art laser engraving and 3D design tech.' },
    { year: '2025', title: 'Design Studio Launch', description: 'Officially launched our specialized design services for bespoke corporate awards.' },
    { year: 'Present', title: 'Market Leaders', description: 'Recognized as the go-to studio for premium mementos and custom recognition products.' },
  ]

  return (
    <PageTransition>
      <div className="min-h-screen pb-20">
        {/* Hero Section */}
        <section className="relative py-24 px-6 overflow-hidden bg-gray-50 dark:bg-black/20">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm">
                Our Story
              </span>
              <h1 className="text-5xl md:text-7xl font-poppins font-bold leading-tight dark:text-white">
                Designing <span className="text-primary">Excellence</span> Since 2023
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                Located in the heart of Velliparamba, Kozhikode, PENSHOT is more than just a trophy shop. We are a dedicated design studio focused on crafting high-end recognition products that honor achievements with elegance.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex items-center space-x-3 text-gray-700 dark:text-gray-300">
                  <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center shadow-sm">
                    <MapPin className="text-primary w-6 h-6" />
                  </div>
                  <span className="font-medium">Velliparamba, Kozhikode</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-700 dark:text-gray-300">
                  <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center shadow-sm">
                    <Trophy className="text-primary w-6 h-6" />
                  </div>
                  <span className="font-medium">Premium Specialists</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop" 
                  alt="Our Studio" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-0" />
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl -z-0" />
            </motion.div>
          </div>
        </section>

        {/* Counters Section */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12">
            <Counter value="1200" title="Happy Clients" suffix="+" />
            <Counter value="5000" title="Products Delivered" suffix="+" />
            <Counter value="150" title="Custom Designs" suffix="+" />
            <Counter value="3" title="Years Experience" suffix="+" />
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-24 px-6 bg-gray-50 dark:bg-black/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20 space-y-4">
              <h2 className="text-4xl font-poppins font-bold dark:text-white">Our Journey</h2>
              <p className="text-gray-500 dark:text-gray-400">The growth and evolution of PENSHOT</p>
            </div>

            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-gray-200 dark:bg-gray-800 hidden md:block" />
              
              <div className="space-y-12 md:space-y-24">
                {timeline.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={`flex flex-col md:flex-row items-center gap-8 ${
                      idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    <div className="flex-1 text-center md:text-right w-full">
                      <div className={idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}>
                        <span className="text-primary font-bold text-2xl font-poppins">{item.year}</span>
                        <h3 className="text-2xl font-bold dark:text-white mt-2 mb-4">{item.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto md:ml-auto md:mr-0">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    
                    <div className="relative z-10 flex items-center justify-center">
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-xl shadow-primary/30">
                        {idx === timeline.length - 1 ? <Target className="w-6 h-6" /> : <Calendar className="w-6 h-6" />}
                      </div>
                    </div>
                    
                    <div className="flex-1 hidden md:block" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              whileHover={{ y: -10 }}
              className="p-12 rounded-[3rem] bg-primary text-white space-y-6 shadow-2xl"
            >
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-poppins font-bold">Our Mission</h3>
              <p className="text-white/80 text-lg leading-relaxed">
                To provide high-quality, creatively designed mementos that capture the essence of achievement and create lasting memories for individuals and organizations alike.
              </p>
              <ul className="space-y-4 pt-4">
                {['Quality Craftsmanship', 'Innovative Designs', 'Timely Delivery'].map((item) => (
                  <li key={item} className="flex items-center space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="p-12 rounded-[3rem] bg-gray-900 text-white space-y-6 shadow-2xl"
            >
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-poppins font-bold">Our Vision</h3>
              <p className="text-white/80 text-lg leading-relaxed">
                To become the premier destination for recognition products in the region, known for our bespoke artistry, technological innovation, and exceptional customer service.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="p-4 bg-white/5 rounded-2xl">
                  <p className="text-2xl font-bold text-primary">100%</p>
                  <p className="text-xs text-gray-400">Custom Work</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl">
                  <p className="text-2xl font-bold text-primary">Zero</p>
                  <p className="text-xs text-gray-400">Compromise</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}

export default About
