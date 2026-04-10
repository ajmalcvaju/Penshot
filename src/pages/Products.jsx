import { useState, useMemo } from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { Search, Filter, Trophy, Award, Star, ShieldCheck, ShoppingCart, ArrowRight } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import { Link } from 'react-router-dom'

const ProductCard = ({ product }) => {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg'])

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-[450px] w-full rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden group"
    >
      <div
        style={{
          transform: 'translateZ(75px)',
          transformStyle: 'preserve-3d',
        }}
        className="absolute inset-4 rounded-2xl bg-gray-50 dark:bg-gray-800 overflow-hidden shadow-inner"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        <div className="absolute top-4 right-4 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-widest">
          {product.category}
        </div>
      </div>

      <div
        style={{
          transform: 'translateZ(50px)',
        }}
        className="absolute bottom-8 left-8 right-8 space-y-2"
      >
        <h3 className="text-xl font-poppins font-bold text-white leading-tight">
          {product.name}
        </h3>
        <p className="text-white/70 text-sm font-medium">
          {product.price}
        </p>
        <div className="flex items-center justify-between pt-4">
          <Link
            to="/contact"
            className="bg-white text-black px-6 py-2 rounded-full font-bold text-xs hover:bg-primary hover:text-white transition-all duration-300"
          >
            Get Quote
          </Link>
          <button className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-accent hover:text-white transition-all">
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const products = [
    { id: 1, name: 'Crystal Excellence Trophy', category: 'Trophies', price: '₹1,200', image: 'https://images.unsplash.com/photo-1579548122064-c4b216cbf390?q=80&w=600&auto=format&fit=crop' },
    { id: 2, name: 'Golden Victory Medal', category: 'Medals', price: '₹350', image: 'https://images.unsplash.com/photo-1612831455359-970e23a1e4e9?q=80&w=600&auto=format&fit=crop' },
    { id: 3, name: 'Modern Acrylic Plaque', category: 'Acrylic', price: '₹850', image: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=600&auto=format&fit=crop' },
    { id: 4, name: 'Brass Corporate Award', category: 'Custom', price: '₹2,500', image: 'https://images.unsplash.com/photo-1589187151003-0dd3b9794958?q=80&w=600&auto=format&fit=crop' },
    { id: 5, name: 'Glass Star Award', category: 'Trophies', price: '₹1,500', image: 'https://images.unsplash.com/photo-1594913785162-e678519965d7?q=80&w=600&auto=format&fit=crop' },
    { id: 6, name: 'Bronze Merit Medal', category: 'Medals', price: '₹250', image: 'https://images.unsplash.com/photo-1591123720164-de1348028a82?q=80&w=600&auto=format&fit=crop' },
    { id: 7, name: 'Wood & Metal Plaque', category: 'Custom', price: '₹3,200', image: 'https://images.unsplash.com/photo-1578355272714-b71a0d7b0fcc?q=80&w=600&auto=format&fit=crop' },
    { id: 8, name: 'Premium Cup Trophy', category: 'Trophies', price: '₹4,500', image: 'https://images.unsplash.com/photo-1603739903239-8b6e64c3b185?q=80&w=600&auto=format&fit=crop' },
  ]

  const categories = ['All', 'Trophies', 'Medals', 'Acrylic', 'Custom']

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchTerm, selectedCategory])

  return (
    <PageTransition>
      <div className="min-h-screen pt-10 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12 text-center space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-poppins font-bold dark:text-white"
            >
              Our <span className="text-primary">Collection</span>
            </motion.h1>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Browse through our premium selection of mementos and awards. Every piece is crafted with precision and passion.
            </p>
          </div>

          {/* Filters & Search */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-full py-4 pl-12 pr-6 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all dark:text-white shadow-sm"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-3 rounded-full font-bold text-sm transition-all ${
                    selectedCategory === cat
                      ? 'bg-primary text-white shadow-lg shadow-primary/30'
                      : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-800 hover:border-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-2xl font-poppins font-bold dark:text-white mb-2">No products found</h3>
              <p className="text-gray-500">Try adjusting your search or category filters.</p>
              <button
                onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
                className="mt-6 text-primary font-bold flex items-center mx-auto hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}

          {/* Need Custom? Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-24 p-12 rounded-[3rem] bg-gray-900 text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-12 opacity-10">
              <Star className="w-64 h-64 rotate-12" />
            </div>
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-4xl font-poppins font-bold">Need a Custom Design?</h2>
                <p className="text-gray-400 text-lg">
                  We specialize in creating unique, one-of-a-kind awards tailored to your specific vision and brand. Our designers will work with you from concept to creation.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <div className="flex items-center space-x-2 text-primary font-bold">
                    <ShieldCheck className="w-5 h-5" />
                    <span>Quality Guaranteed</span>
                  </div>
                  <div className="flex items-center space-x-2 text-primary font-bold">
                    <Star className="w-5 h-5" />
                    <span>Unique Designs</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-center lg:justify-end">
                <Link
                  to="/contact"
                  className="bg-primary text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-primary-light transition-all shadow-xl hover:shadow-primary/30 flex items-center"
                >
                  Start Custom Order <ArrowRight className="ml-2 w-6 h-6" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}

export default Products
