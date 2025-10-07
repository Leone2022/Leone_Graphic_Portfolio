'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Ongora Justine',
    role: 'ICT Department',
    company: 'Merryland High School',
    content: 'Leone created exceptional flyer designs for our school events. The modern typography and engaging visuals perfectly captured our school spirit and significantly improved event attendance.',
    rating: 5,
    avatar: '/images/leone-chirodza-profile.jpg'
  },
  {
    id: 2,
    name: 'Last Huse',
    role: 'Director',
    company: 'Advert Hope High School',
    content: 'Working with Leone on our certificate designs was an absolute pleasure. His attention to detail and creative vision exceeded our expectations. The elegant layouts and sophisticated branding are outstanding.',
    rating: 5,
    avatar: '/images/leone-chirodza-profile.jpg'
  },
  {
    id: 3,
    name: 'Busi Ncube',
    role: 'Consultant',
    company: 'Entrepreneur',
    content: 'The logo design Leone created for Leetec Graphics is absolutely stunning. His professional approach and clean typography perfectly represent our brand identity. Highly recommended!',
    rating: 5,
    avatar: '/images/leone-chirodza-profile.jpg'
  }
]

export default function Testimonials() {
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
            What Clients Say
          </h2>
          <p className="text-xl text-navy-600 max-w-3xl mx-auto">
            Don't just take my word for it. Here's what some of my amazing 
            clients have to say about working together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-navy-50 rounded-2xl p-8 relative card-hover"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6">
                <Quote className="w-8 h-8 text-electric-300" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-electric-400 text-electric-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-navy-700 leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-electric-400 to-navy-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-navy-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-navy-600">
                    {testimonial.role}
                  </div>
                  <div className="text-xs text-electric-600 font-medium">
                    {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}



