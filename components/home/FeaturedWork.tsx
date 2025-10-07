'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Project } from '@/types'

const featuredProjects: Project[] = [
  {
    id: '1',
    title: 'Corporate Event Flyer',
    description: 'Eye-catching flyer design for corporate events with modern typography and engaging visuals.',
    category: 'print',
    image: '/images/flyer-placeholder.jpg',
    tags: ['Flyer Design', 'Print', 'Corporate'],
    year: 2025,
    client: 'Ongora Justine ICT Merryland High School'
  },
  {
    id: '2',
    title: 'Corporate Logo Design',
    description: 'Professional logo design featuring clean typography and sophisticated brand identity.',
    category: 'branding',
    image: '/images/logo-placeholder.jpg',
    tags: ['Logo Design', 'Branding', 'Identity'],
    year: 2025,
    client: 'Leetec Graphics'
  },
  {
    id: '3',
    title: 'Professional Certificate Design',
    description: 'Elegant certificate design for professional achievements with sophisticated layout and branding.',
    category: 'print',
    image: '/images/certificate-placeholder.jpg',
    tags: ['Certificate', 'Print', 'Professional'],
    year: 2025,
    client: 'Advert Hope, Director - Busi Ncube, Consultant'
  }
]

export default function FeaturedWork() {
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
            Featured Work
          </h2>
          <p className="text-xl text-navy-600 max-w-3xl mx-auto">
            A selection of my recent projects showcasing creative solutions 
            across various design disciplines.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg card-hover">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-medium text-canva-600 bg-canva-50 px-3 py-1 rounded-full">
                      {project.category.replace('-', ' ').toUpperCase()}
                    </span>
                    <span className="text-xs text-navy-400">{project.year}</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-navy-900 mb-2 group-hover:text-canva-600 transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-navy-600 text-sm mb-4 overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-navy-500 bg-navy-50 px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link href="/portfolio" className="btn-primary inline-flex items-center gap-2">
            View All Projects
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
