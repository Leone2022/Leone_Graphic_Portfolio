'use client'

import { motion } from 'framer-motion'
import { Heart, Lightbulb, Target, Users } from 'lucide-react'

const values = [
  {
    icon: Heart,
    title: 'Passionate',
    description: 'I love what I do and always put my best effort into every project.'
  },
  {
    icon: Lightbulb,
    title: 'Always Learning',
    description: 'I keep learning new technologies and techniques to build better solutions.'
  },
  {
    icon: Target,
    title: 'Results-Focused',
    description: 'I build things that work well and help businesses achieve their goals.'
  },
  {
    icon: Users,
    title: 'Easy to Work With',
    description: 'I work closely with clients to make sure they get exactly what they need.'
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
                My Development Journey
              </h2>
              <div className="space-y-6 text-navy-600 leading-relaxed">
                <p>
                  I started learning about computers and programming at Bugema University where I studied 
                  Software Engineering. I graduated with a GPA of 4.62 and learned how to build websites 
                  and applications using different programming languages and tools.
                </p>
                <p>
                  During my internship at Jarlso Telecom Solutions, I worked on real projects using PHP 
                  and MySQL. This gave me experience building systems that companies actually use. 
                  I also learned that combining technical skills with good design makes everything work better.
                </p>
                <p>
                  I believe technology should solve real problems and make life easier. Whether I'm building 
                  a website with React or creating graphics for a church event, I always focus on making 
                  things that people can easily understand and use.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-8 border-t border-navy-100">
              <div className="text-center">
                <div className="text-3xl font-bold text-navy-900 mb-2">3+</div>
                <div className="text-sm text-navy-600">Production Apps</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-navy-900 mb-2">5+</div>
                <div className="text-sm text-navy-600">Technologies</div>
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
                  className="flex gap-4 p-6 bg-navy-50 rounded-xl hover:bg-leetec-50 transition-colors duration-300"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-leetec-100 rounded-lg flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-leetec-600" />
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



