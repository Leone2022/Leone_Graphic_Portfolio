'use client'

import { motion } from 'framer-motion'
import { Heart, Lightbulb, Target, Users } from 'lucide-react'

const values = [
  {
    icon: Heart,
    title: 'Passion-Driven',
    description: 'Every project is approached with genuine enthusiasm and dedication to excellence.'
  },
  {
    icon: Lightbulb,
    title: 'Creative Innovation',
    description: 'Constantly exploring new ideas and pushing creative boundaries to deliver unique solutions.'
  },
  {
    icon: Target,
    title: 'Results-Focused',
    description: 'Beautiful design means nothing without measurable impact on your business goals.'
  },
  {
    icon: Users,
    title: 'Collaborative',
    description: 'The best results come from working closely together throughout the entire process.'
  }
]

export default function AboutStory() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Story Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl font-display font-bold gradient-text mb-6">
                My Design Journey
              </h2>
              <div className="space-y-6 text-navy-600 leading-relaxed">
                <p>
                  My journey into design began during my college years when I discovered 
                  the power of visual communication. What started as a hobby quickly became 
                  a passion, and I knew I had found my calling.
                </p>
                <p>
                  Over the past 5 years, I've had the privilege of working with startups, 
                  established businesses, and non-profit organizations. Each project has 
                  taught me something new and reinforced my belief that great design can 
                  truly make a difference.
                </p>
                <p>
                  I believe in the power of collaboration and always strive to understand 
                  not just what my clients want, but what their audience needs. This 
                  approach has led to successful partnerships and designs that deliver 
                  real business results.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-8 border-t border-navy-100">
              <div className="text-center">
                <div className="text-3xl font-bold text-navy-900 mb-2">50+</div>
                <div className="text-sm text-navy-600">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-navy-900 mb-2">30+</div>
                <div className="text-sm text-navy-600">Happy Clients</div>
              </div>
            </div>
          </motion.div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-navy-900 mb-8">
              What Drives Me
            </h3>
            
            {values.map((value, index) => {
              const IconComponent = value.icon
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-4 p-6 bg-navy-50 rounded-xl hover:bg-electric-50 transition-colors duration-300"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-electric-100 rounded-lg flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-electric-600" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-navy-900 mb-2">
                      {value.title}
                    </h4>
                    <p className="text-navy-600 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}



