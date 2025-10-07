'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Mail } from 'lucide-react'

export default function CallToAction() {
  return (
    <section className="section-padding bg-gradient-to-br from-navy-900 to-navy-950 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-electric-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-electric-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Ready to Start Your
            <span className="block text-electric-400">Next Project?</span>
          </h2>
          
          <p className="text-xl text-navy-300 leading-relaxed mb-12 max-w-2xl mx-auto">
            Let's collaborate to create something amazing together. 
            I'm always excited to work on new challenges and bring fresh ideas to life.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link 
              href="/contact" 
              className="bg-electric-500 hover:bg-electric-600 text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-electric-400 focus:ring-offset-2 focus:ring-offset-navy-900 inline-flex items-center gap-2 text-lg"
            >
              <Mail size={24} />
              Get In Touch
              <ArrowRight size={24} />
            </Link>
            
            <Link 
              href="/portfolio" 
              className="border-2 border-white/30 text-white hover:bg-white hover:text-navy-900 px-8 py-4 rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-navy-900 inline-flex items-center gap-2 text-lg"
            >
              View Portfolio
            </Link>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-16 pt-12 border-t border-navy-700"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-electric-400 font-semibold mb-2">Email</div>
                <div className="text-navy-300">leonechirodza@gmail.com</div>
              </div>
              <div>
                <div className="text-electric-400 font-semibold mb-2">Phone</div>
                <div className="text-navy-300">+27 72 868 9669</div>
                <div className="text-navy-300">+256 77 169 1101 (WhatsApp)</div>
                <div className="text-navy-300">+263 784 031 310 (Zimbabwe)</div>
              </div>
              <div>
                <div className="text-electric-400 font-semibold mb-2">Location</div>
                <div className="text-navy-300">Harare Zimbabwe</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}



