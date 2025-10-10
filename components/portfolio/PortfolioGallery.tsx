'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { ExternalLink, Calendar, User } from 'lucide-react'
import { ProjectCategory } from '@/types'
import { projects } from '@/data/projects'

const categories: { label: string; value: ProjectCategory }[] = [
  { label: 'All Work', value: 'all' },
  { label: 'Web Development', value: 'web-development' },
  { label: 'Graphics Design', value: 'graphics-design' },
  { label: 'Branding', value: 'branding' },
  { label: 'Web Design', value: 'web-design' },
  { label: 'Print', value: 'print' },
  { label: 'Illustration', value: 'illustration' },
  { label: 'Packaging', value: 'packaging' },
  { label: 'Flyers', value: 'flyers' },
]

export default function PortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all')
  const [selectedProject, setSelectedProject] = useState<string | null>(null)

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeCategory)

  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setActiveCategory(category.value)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.value
                  ? 'bg-leetec-500 text-white shadow-lg'
                  : 'bg-navy-50 text-navy-700 hover:bg-navy-100'
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project.id)}
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg card-hover">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <div className="text-white">
                        <div className="flex items-center gap-2 mb-2">
                          <ExternalLink size={16} />
                          <span className="text-sm">View Project</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-medium text-canva-600 bg-canva-50 px-3 py-1 rounded-full">
                        {project.category.replace('-', ' ').toUpperCase()}
                      </span>
                      <span className="text-xs text-navy-400 flex items-center gap-1">
                        <Calendar size={12} />
                        {project.year}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-navy-900 mb-2 group-hover:text-canva-600 transition-colors duration-300">
                      {project.title}
                    </h3>
                    
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const project = projects.find(p => p.id === selectedProject)
                  if (!project) return null

                  return (
                    <div className="p-8">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <h2 className="text-3xl font-display font-bold text-navy-900 mb-2">
                            {project.title}
                          </h2>
                          <p className="text-navy-600">{project.description}</p>
                        </div>
                        <button
                          onClick={() => setSelectedProject(null)}
                          className="text-navy-400 hover:text-navy-600 text-2xl"
                        >
                          ×
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                          <h4 className="font-semibold text-navy-900 mb-2">Project Details</h4>
                          <div className="space-y-2 text-sm">
                            <div><span className="font-medium">Year:</span> {project.year}</div>
                            {project.client && (
                              <div><span className="font-medium">Client:</span> {project.client}</div>
                            )}
                            <div><span className="font-medium">Category:</span> {project.category.replace('-', ' ')}</div>
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold text-navy-900 mb-2">Tags</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-xs text-canva-600 bg-canva-50 px-2 py-1 rounded"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {project.images && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {project.images.map((image, index) => (
                            <div key={index} className="relative h-64 rounded-lg overflow-hidden">
                              <Image
                                src={image}
                                alt={`${project.title} - Image ${index + 1}`}
                                fill
                                className="object-cover"
                              />
                            </div>
                          ))}
                        </div>
                      )}

                      {project.url && (
                        <div className="mt-6 pt-6 border-t border-navy-100">
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary inline-flex items-center gap-2"
                          >
                            <ExternalLink size={20} />
                            View Live Project
                          </a>
                        </div>
                      )}
                    </div>
                  )
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
