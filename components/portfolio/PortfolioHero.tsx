'use client'

import { motion } from 'framer-motion'

export default function PortfolioHero() {
  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-white via-leetec-50 to-navy-50">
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
          <p className="text-xl text-navy-700 leading-relaxed max-w-4xl mx-auto">
            Welcome to my portfolio! Here you'll find examples of my work in web development and graphics design. 
            I've built complete websites for universities, created management systems for companies, and designed 
            marketing materials for churches and schools. Each project shows how I combine technical skills with 
            creative design to solve real problems. From the Bugema University Hostel Management System that 
            helps students find accommodation, to the Jarlso Health & Safety System that keeps workplaces safe, 
            to the beautiful graphics I've created for Melfort Camp Meeting and other events - every project 
            tells a story of helping people and organizations succeed through technology and design.
          </p>
        </motion.div>
      </div>
    </section>
  )
}



