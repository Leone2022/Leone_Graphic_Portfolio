'use client'

import { motion } from 'framer-motion'
import { Palette, Monitor, Package, PenTool, Smartphone, Printer } from 'lucide-react'

const services = [
  {
    icon: Palette,
    title: 'Brand Identity',
    description: 'Complete brand identity design including logos, color palettes, typography, and brand guidelines.',
    features: ['Logo Design', 'Brand Guidelines', 'Color Schemes', 'Typography']
  },
  {
    icon: Monitor,
    title: 'Web Design',
    description: 'Modern, responsive web design that delivers exceptional user experiences across all devices.',
    features: ['UI/UX Design', 'Responsive Design', 'Prototyping', 'User Research']
  },
  {
    icon: Package,
    title: 'Package Design',
    description: 'Eye-catching packaging design that stands out on shelves and communicates brand values.',
    features: ['Product Packaging', 'Label Design', 'Box Design', 'Sustainable Solutions']
  },
  {
    icon: Printer,
    title: 'Print Design',
    description: 'Professional print materials from business cards to large format displays and everything in between.',
    features: ['Business Cards', 'Brochures', 'Posters', 'Marketing Materials']
  }
]

export default function Services() {
  return (
    <section className="section-padding bg-navy-50">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-6">
            Services
          </h2>
          <p className="text-xl text-navy-600 max-w-3xl mx-auto">
            I offer a comprehensive range of design services to help your brand 
            stand out and connect with your target audience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg card-hover group"
              >
                <div className="mb-6">
                  <div className="w-16 h-16 bg-canva-100 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-canva-500 transition-colors duration-300">
                    <IconComponent className="w-8 h-8 text-canva-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  
                  <h3 className="text-2xl font-semibold text-navy-900 mb-3">
                    {service.title}
                  </h3>
                  
                  <p className="text-navy-600 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="space-y-2">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-canva-400 rounded-full"></div>
                      <span className="text-sm text-navy-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}



