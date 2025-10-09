'use client'

import { motion } from 'framer-motion'
import { Code, Database, Monitor, Palette, Server, Smartphone } from 'lucide-react'

const services = [
  {
    icon: Monitor,
    title: 'Website Development',
    description: 'I build modern websites that work well on all devices using React, TypeScript, and other modern tools.',
    features: ['React & TypeScript', 'Mobile-Friendly', 'Fast Loading', 'Easy to Use']
  },
  {
    icon: Server,
    title: 'Backend Systems',
    description: 'I create the behind-the-scenes systems that power websites using C#/ASP.NET and PHP.',
    features: ['C# & ASP.NET', 'PHP & MySQL', 'Database Design', 'API Development']
  },
  {
    icon: Code,
    title: 'Complete Websites',
    description: 'I build entire websites from start to finish, including both the front and back end.',
    features: ['Full Website', 'Database Setup', 'User Management', 'Hosting Setup']
  },
  {
    icon: Palette,
    title: 'Graphics Design',
    description: 'I create logos, flyers, posters, and other marketing materials that look professional.',
    features: ['Logos', 'Flyers & Posters', 'Business Cards', 'Social Media Graphics']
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
            I help businesses grow with websites and graphics that work well and look great. 
            From simple websites to complex systems, I make sure everything works perfectly.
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
                  <div className="w-16 h-16 bg-leetec-100 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-leetec-500 transition-colors duration-300">
                    <IconComponent className="w-8 h-8 text-leetec-600 group-hover:text-white transition-colors duration-300" />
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
                      <div className="w-2 h-2 bg-leetec-400 rounded-full"></div>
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



