'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Download } from 'lucide-react'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-leetec-50 to-navy-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-leetec-200 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-navy-200 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container-max section-padding relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-leetec-600 font-medium text-lg"
              >
                Hello, I'm Leone Chirodza
              </motion.p>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight"
              >
                <span className="text-leetec-500">Full-Stack Developer</span>
              </motion.h1>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-wrap gap-2 mb-4"
              >
                <span className="bg-leetec-100 text-leetec-700 px-3 py-1 rounded-full text-sm font-medium">React</span>
                <span className="bg-leetec-100 text-leetec-700 px-3 py-1 rounded-full text-sm font-medium">Next.js</span>
                <span className="bg-leetec-100 text-leetec-700 px-3 py-1 rounded-full text-sm font-medium">TypeScript</span>
                <span className="bg-leetec-100 text-leetec-700 px-3 py-1 rounded-full text-sm font-medium">HTML/CSS</span>
                <span className="bg-leetec-100 text-leetec-700 px-3 py-1 rounded-full text-sm font-medium">C#/.NET</span>
                <span className="bg-leetec-100 text-leetec-700 px-3 py-1 rounded-full text-sm font-medium">PHP</span>
                <span className="bg-leetec-100 text-leetec-700 px-3 py-1 rounded-full text-sm font-medium">SQL</span>
              </motion.div>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-xl text-navy-700 leading-relaxed max-w-2xl"
              >
                I develop scalable web applications using modern technologies. Recent projects include a university hostel management system handling 500+ students, a React dashboard that reduced data processing time by 40%, and production-ready applications serving real users. I also create compelling graphics and branding materials.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/portfolio" className="btn-primary inline-flex items-center gap-2">
                View My Work
                <ArrowRight size={20} />
              </Link>
              
              <a 
                href="/resume/leone-chirodza-resume.pdf" 
                download="Leone-Chirodza-Resume.pdf"
                className="btn-outline inline-flex items-center gap-2"
              >
                <Download size={20} />
                Download Resume (PDF)
              </a>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="pt-4 flex flex-col sm:flex-row gap-4"
            >
              <p className="text-navy-600 text-lg">
                📧 <a href="mailto:leonechirodza@gmail.com" className="text-leetec-600 hover:text-leetec-700 transition-colors">leonechirodza@gmail.com</a>
              </p>
              <p className="text-navy-600 text-lg">
                💻 <a href="https://github.com/Leone2022" target="_blank" rel="noopener noreferrer" className="text-leetec-600 hover:text-leetec-700 transition-colors">github.com/Leone2022</a>
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="grid grid-cols-3 gap-8 pt-8 border-t border-navy-200"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-navy-900">3+</div>
                <div className="text-sm text-navy-600">Production Apps</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-navy-900">4.62</div>
                <div className="text-sm text-navy-600">GPA (BSc SE)</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-navy-900">500+</div>
                <div className="text-sm text-navy-600">Users Served</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative w-full h-[400px] lg:h-[550px] rounded-2xl overflow-hidden shadow-2xl bg-white">
              {/* Leone Chirodza Profile Image */}
              <div className="relative w-full h-full">
                <Image
                  src="/images/leone-chirodza-profile.jpg"
                  alt="Leone Chirodza - Graphic Designer"
                  fill
                  className="object-cover object-top scale-105 profile-image"
                  priority
                  quality={100}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  unoptimized={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-display font-bold mb-1">Leone Chirodza</h3>
                  <p className="text-lg font-medium opacity-90">Full-Stack Developer</p>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-4 -right-4 w-20 h-20 bg-leetec-400 rounded-full opacity-70"
            ></motion.div>
            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-4 -left-4 w-16 h-16 bg-silver-400 rounded-full opacity-70"
            ></motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}



