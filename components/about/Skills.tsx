'use client'

import { motion } from 'framer-motion'

const skillCategories = [
  {
    title: 'Design Software',
    skills: [
      { name: 'Adobe Creative Suite', level: 95 },
      { name: 'Figma', level: 90 },
      { name: 'Sketch', level: 85 },
      { name: 'InVision', level: 80 }
    ]
  },
  {
    title: 'Design Skills',
    skills: [
      { name: 'Brand Identity', level: 95 },
      { name: 'UI/UX Design', level: 90 },
      { name: 'Typography', level: 92 },
      { name: 'Color Theory', level: 88 }
    ]
  },
  {
    title: 'Technical Skills',
    skills: [
      { name: 'HTML/CSS', level: 85 },
      { name: 'Responsive Design', level: 90 },
      { name: 'Prototyping', level: 88 },
      { name: 'Print Production', level: 85 }
    ]
  }
]

export default function Skills() {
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
            Skills & Expertise
          </h2>
          <p className="text-xl text-navy-600 max-w-3xl mx-auto">
            A comprehensive skill set built through years of experience and 
            continuous learning in the ever-evolving design landscape.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <h3 className="text-xl font-semibold text-navy-900 mb-6">
                {category.title}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: categoryIndex * 0.2 + skillIndex * 0.1 
                    }}
                    viewport={{ once: true }}
                    className="space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-navy-700 font-medium">
                        {skill.name}
                      </span>
                      <span className="text-sm text-navy-500">
                        {skill.level}%
                      </span>
                    </div>
                    
                    <div className="w-full bg-navy-100 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ 
                          duration: 1, 
                          delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.3,
                          ease: "easeOut"
                        }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-electric-400 to-electric-600 h-2 rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}



