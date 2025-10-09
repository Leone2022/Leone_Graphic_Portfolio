'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, Briefcase } from 'lucide-react'

const experiences = [
  {
    title: 'Software Engineering Intern',
    company: 'Jarlso Telecom Solutions',
    location: 'Kampala, Uganda',
    period: 'May 2024 - August 2024',
    description: 'Developed production-ready applications and provided technical solutions for enterprise clients during intensive internship program.',
    achievements: [
      'Built production Health & Safety Management System using PHP and MySQL',
      'Developed two WordPress websites with custom functionality for client projects',
      'Gained hands-on experience with enterprise software development practices'
    ]
  },
  {
    title: 'Graphics Designer & Social Media Marketing',
    company: 'Merryland High School',
    location: 'Uganda',
    period: '2022 - 2025',
    description: 'Lead graphics designer and social media marketing specialist responsible for creating comprehensive visual materials and managing digital presence for the school.',
    achievements: [
      'Designed certificates, business cards, and banners for school events',
      'Created personal ministry posters and promotional materials',
      'Managed social media marketing campaigns to increase school visibility'
    ]
  },
  {
    title: 'Freelance Web Developer & Graphics Designer',
    company: 'Various Clients',
    location: 'Zimbabwe & Uganda',
    period: '2022 - 2025',
    description: 'Independent developer and designer providing creative solutions and web development services for diverse clients across different industries.',
    achievements: [
      'Built React-based Melfort Camp Meeting Speaker Schedule App with TypeScript',
      'Developed flyers and marketing materials for Brb Homes (Airbnb business)',
      'Created posters and promotional materials for Highlands SDA Church events'
    ]
  }
]

export default function Experience() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-6">
            Professional Experience
          </h2>
          <p className="text-xl text-navy-600 max-w-3xl mx-auto">
            My career journey combines software engineering expertise with creative design skills, 
            providing unique solutions that bridge technical excellence and visual appeal.
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-navy-50 rounded-2xl p-8 relative"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Timeline & Basic Info */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-leetec-600 font-medium">
                    <Briefcase size={20} />
                    <span>{exp.title}</span>
                  </div>
                  
                  <h3 className="text-2xl font-semibold text-navy-900">
                    {exp.company}
                  </h3>
                  
                  <div className="space-y-2 text-navy-600">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{exp.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="lg:col-span-2 space-y-6">
                  <p className="text-navy-700 leading-relaxed">
                    {exp.description}
                  </p>
                  
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-3">
                      Key Achievements:
                    </h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-leetec-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-navy-600">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Timeline Connector */}
              {index < experiences.length - 1 && (
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                  <div className="w-8 h-8 bg-leetec-400 rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}



