'use client'

import { motion } from 'framer-motion'

const skillCategories = [
  {
    title: 'Frontend Development',
    skills: [
      { name: 'React & TypeScript', level: 95 },
      { name: 'JavaScript (ES6+)', level: 90 },
      { name: 'HTML5 & CSS3', level: 92 },
      { name: 'Responsive Design', level: 88 }
    ]
  },
  {
    title: 'Backend Development',
    skills: [
      { name: 'C# & ASP.NET Framework', level: 90 },
      { name: 'PHP & MySQL', level: 85 },
      { name: 'RESTful API Development', level: 88 },
      { name: 'SQL Server 2019', level: 82 }
    ]
  },
  {
    title: 'Design & Tools',
    skills: [
      { name: 'Adobe Illustrator & Photoshop', level: 90 },
      { name: 'WordPress Development', level: 85 },
      { name: 'Git & GitHub', level: 88 },
      { name: 'Visual Studio', level: 92 }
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
            A comprehensive technical skill set built through hands-on development experience 
            and continuous learning in modern web technologies and software engineering.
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
                        className="bg-gradient-to-r from-leetec-400 to-leetec-600 h-2 rounded-full"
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



