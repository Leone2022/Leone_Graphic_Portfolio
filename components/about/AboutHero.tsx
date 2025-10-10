'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Download, MapPin, Calendar } from 'lucide-react'

export default function AboutHero() {
  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-white via-leetec-50 to-navy-50">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-4xl md:text-6xl font-display font-bold"
              >
                <span className="gradient-text">About</span>
                <br />
                <span className="text-navy-900">Leone Chirodza</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-xl text-navy-700 leading-relaxed"
              >
                I love building websites and creating graphics that help people and businesses succeed. 
                With experience in modern web technologies and design tools, I create solutions that 
                work well and look great. I believe good design makes technology more useful and accessible.
              </motion.p>
            </div>

            {/* Quick Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div className="flex items-center gap-3 text-navy-600">
                <MapPin className="w-5 h-5 text-leetec-500" />
                <span>Based in Harare Zimbabwe</span>
              </div>
              <div className="flex items-center gap-3 text-navy-600">
                <Calendar className="w-5 h-5 text-leetec-500" />
                <span>5+ Years Experience</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <a 
                href="/resume/CHIRODZA LEONE-softwareeng (4).pdf" 
                download="Leone-Chirodza-Resume.pdf"
                className="btn-primary inline-flex items-center gap-2"
              >
                <Download size={20} />
                Download Resume
              </a>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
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
            
            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-leetec-400 rounded-full opacity-30 animate-float"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-navy-400 rounded-full opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}



