'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Award, BookOpen, Calendar } from 'lucide-react'

const education = [
  {
    degree: 'Bachelor of Science in Software Engineering',
    school: 'Bugema University',
    location: 'Uganda',
    period: 'August 2022 - November 2025',
    honors: 'In Progress',
    description: 'Comprehensive software engineering education covering programming, system design, and software development methodologies.'
  },
  {
    degree: 'Bachelor of Theology',
    school: 'Bugema University',
    location: 'Uganda',
    period: 'Completed: May 2022',
    honors: 'First Class Honors - GPA 4.81/5.0',
    description: 'Advanced theological studies with focus on pastoral ministry, biblical interpretation, and spiritual leadership.'
  },
  {
    degree: 'High School Certificate',
    school: 'Central Secondary School, Brits',
    location: 'South Africa',
    period: 'Completed: November 2018',
    honors: null,
    description: 'Secondary education foundation with comprehensive academic preparation.'
  }
]

const certifications = [
  {
    name: 'Pastor\'s Leadership Certificate',
    issuer: 'Bugema University',
    year: '2022',
    description: 'Team leadership and communication skills, pastoral ministry training'
  },
  {
    name: 'CCNA Cisco Certification',
    issuer: 'Cisco Academy',
    year: '2022',
    description: 'Network fundamentals and IT infrastructure expertise'
  }
]

export default function Education() {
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
            Education & Certifications
          </h2>
          <p className="text-xl text-navy-600 max-w-3xl mx-auto">
            Continuous learning and professional development have been key to 
            staying current with design trends and technologies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-navy-900 flex items-center gap-3">
              <GraduationCap className="text-electric-500" />
              Education
            </h3>
            
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-navy-900">
                        {edu.degree}
                      </h4>
                      <p className="text-electric-600 font-medium">{edu.school}</p>
                      <p className="text-sm text-navy-500">{edu.location}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm text-navy-500 mb-1">
                        <Calendar size={14} />
                        {edu.period}
                      </div>
                      {edu.honors && (
                        <div className="flex items-center gap-1 text-sm text-electric-600">
                          <Award size={14} />
                          {edu.honors}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-navy-600 text-sm leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-navy-900 flex items-center gap-3">
              <BookOpen className="text-electric-500" />
              Certifications
            </h3>
            
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-lg"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-navy-900">
                        {cert.name}
                      </h4>
                      <p className="text-electric-600 font-medium">{cert.issuer}</p>
                    </div>
                    <span className="text-sm text-navy-500 bg-navy-100 px-3 py-1 rounded-full">
                      {cert.year}
                    </span>
                  </div>
                  
                  <p className="text-navy-600 text-sm leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}



