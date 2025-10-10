'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ExternalLink, Github } from 'lucide-react'

const featuredProjects = [
  {
    id: 1,
    title: 'Bugema University Hostel Management System',
    description: 'Enterprise student accommodation system managing room allocation and payments for 500+ students',
    image: '/images/hostel-management-system.jpg',
    technologies: ['C#', 'ASP.NET', 'SQL Server', 'Bootstrap'],
    githubUrl: 'https://github.com/Leone2022/HostelManagementSystem',
    liveUrl: null,
    category: 'Full-Stack Development'
  },
  {
    id: 2,
    title: 'Jarlso Health & Safety Management System',
    description: 'Real-time incident reporting and safety compliance tracking for enterprise operations',
    image: '/images/health-safety-system.jpg',
    technologies: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
    githubUrl: 'https://github.com/Leone2022/FINAL_Jarlso_health_safety',
    liveUrl: null,
    category: 'Full-Stack Development'
  },
  {
    id: 3,
    title: 'Melfort Camp Meeting Speaker Schedule',
    description: 'React dashboard that reduced data processing time by 40% for event management',
    image: '/images/melfort-committee-app.jpg',
    technologies: ['React', 'TypeScript', 'Vercel'],
    githubUrl: 'https://github.com/Leone2022/melfort-committee-app',
    liveUrl: 'https://melfort-committee-rdlwz4twe-leones-projects-21d2c9cc.vercel.app/',
    category: 'Frontend Development'
  }
]

export default function FeaturedProjects() {
  return (
    <section className="py-20 bg-white">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-6">
            Featured Projects
          </h2>
          <p className="text-xl text-navy-700 max-w-3xl mx-auto">
            Production-ready applications that solve real problems and serve real users
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-navy-100 hover:border-leetec-200"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="bg-leetec-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-display font-bold text-navy-900 mb-3 group-hover:text-leetec-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-navy-700 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-leetec-50 text-leetec-700 px-2 py-1 rounded text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-navy-600 hover:text-leetec-600 transition-colors font-medium"
                  >
                    <Github size={16} />
                    Code
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-navy-600 hover:text-leetec-600 transition-colors font-medium"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/portfolio"
            className="btn-primary inline-flex items-center gap-2"
          >
            View All Projects
            <ExternalLink size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
