'use client'

import { motion } from 'framer-motion'

export default function PortfolioHero() {
  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-white via-accent-50 to-primary-50">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold gradient-text mb-6">
            My Portfolio
          </h1>
          <p className="text-xl text-navy-700 leading-relaxed max-w-2xl mx-auto">
            A curated collection of my design work spanning branding, web design, 
            packaging, and illustration. Each project tells a unique story and 
            showcases creative problem-solving.
          </p>
        </motion.div>
      </div>
    </section>
  )
}



