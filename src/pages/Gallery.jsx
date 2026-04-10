import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn, LayoutGrid, Maximize2 } from 'lucide-react'
import PageTransition from '../components/PageTransition'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  const images = [
    { id: 1, title: 'Brass Excellence Trophy', category: 'Trophies', image: 'https://images.unsplash.com/photo-1579548122064-c4b216cbf390?q=80&w=600&auto=format&fit=crop' },
    { id: 2, title: 'Golden Victory Medal Set', category: 'Medals', image: 'https://images.unsplash.com/photo-1612831455359-970e23a1e4e9?q=80&w=600&auto=format&fit=crop' },
    { id: 3, title: 'Corporate Acrylic Plaque', category: 'Awards', image: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=600&auto=format&fit=crop' },
    { id: 4, title: 'Bespoke Glass Star', category: 'Custom', image: 'https://images.unsplash.com/photo-1594913785162-e678519965d7?q=80&w=600&auto=format&fit=crop' },
    { id: 5, title: 'Sports Merit Medals', category: 'Medals', image: 'https://images.unsplash.com/photo-1591123720164-de1348028a82?q=80&w=600&auto=format&fit=crop' },
    { id: 6, title: 'Wood & Metal Hybrid', category: 'Awards', image: 'https://images.unsplash.com/photo-1578355272714-b71a0d7b0fcc?q=80&w=600&auto=format&fit=crop' },
    { id: 7, title: 'Crystal Championship Cup', category: 'Trophies', image: 'https://images.unsplash.com/photo-1603739903239-8b6e64c3b185?q=80&w=600&auto=format&fit=crop' },
    { id: 8, title: 'Modern Achievement Award', category: 'Awards', image: 'https://images.unsplash.com/photo-1589187151003-0dd3b9794958?q=80&w=600&auto=format&fit=crop' },
    { id: 9, title: 'Special Recognition Plaque', category: 'Custom', image: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=600&auto=format&fit=crop' },
  ]

  return (
    <PageTransition>
      <div className="min-h-screen py-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-poppins font-bold dark:text-white"
            >
              Our <span className="text-primary">Work</span>
            </motion.h1>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              A visual showcase of our finest creations, highlighting our attention to detail and commitment to excellence.
            </p>
          </div>

          {/* Masonry Grid Layout */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
            {images.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative group cursor-pointer overflow-hidden rounded-[2rem] bg-gray-100 dark:bg-gray-900 border border-gray-100 dark:border-gray-800"
                onClick={() => setSelectedImage(item)}
              >
                <motion.img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <div className="space-y-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-primary font-bold text-xs uppercase tracking-widest bg-white/90 px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                    <h3 className="text-white text-xl font-poppins font-bold">{item.title}</h3>
                    <div className="flex items-center text-white/70 text-sm pt-2">
                      <Maximize2 className="w-4 h-4 mr-2" />
                      View Project
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Lightbox Popup */}
          <AnimatePresence>
            {selectedImage && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6 md:p-12"
                onClick={() => setSelectedImage(null)}
              >
                <motion.button
                  className="absolute top-8 right-8 text-white w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
                  onClick={() => setSelectedImage(null)}
                >
                  <X className="w-6 h-6" />
                </motion.button>

                <motion.div
                  initial={{ scale: 0.8, opacity: 0, y: 40 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.8, opacity: 0, y: 40 }}
                  className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="rounded-3xl overflow-hidden shadow-2xl">
                    <img
                      src={selectedImage.image}
                      alt={selectedImage.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="space-y-8 text-white">
                    <div className="space-y-4">
                      <span className="text-primary font-bold text-sm uppercase tracking-[0.2em]">
                        {selectedImage.category}
                      </span>
                      <h2 className="text-4xl md:text-5xl font-poppins font-bold leading-tight">
                        {selectedImage.title}
                      </h2>
                    </div>
                    
                    <p className="text-gray-400 text-lg leading-relaxed">
                      Every award we create is a testament to the effort and excellence it represents. This piece was custom designed to reflect the prestige and significance of the achievement.
                    </p>
                    
                    <div className="grid grid-cols-2 gap-8 py-8 border-y border-white/10">
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-bold mb-2">Materials</p>
                        <p className="text-sm">Premium Acrylic, Brass Inlay</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-bold mb-2">Process</p>
                        <p className="text-sm">Laser Cut, Hand Polished</p>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => setSelectedImage(null)}
                      className="bg-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-primary-light transition-all shadow-xl shadow-primary/20"
                    >
                      Close Project
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PageTransition>
  )
}

export default Gallery
