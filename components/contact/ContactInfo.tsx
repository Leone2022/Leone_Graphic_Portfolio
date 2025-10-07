'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Instagram, Linkedin, ExternalLink } from 'lucide-react'

const contactDetails = [
  {
    icon: Mail,
    title: 'Email',
    value: 'leonechirodza@gmail.com',
    href: 'mailto:leonechirodza@gmail.com',
    description: 'Send me an email anytime'
  },
  {
    icon: Phone,
    title: 'Phone',
    value: '+27 72 868 9669',
    href: 'tel:+27728689669',
    description: 'Call me during business hours'
  },
  {
    icon: Phone,
    title: 'WhatsApp',
    value: '+256 77 169 1101',
    href: 'https://wa.me/256771691101',
    description: 'Message me on WhatsApp'
  },
  {
    icon: Phone,
    title: 'Zimbabwe',
    value: '+263 784 031 310',
    href: 'tel:+263784031310',
    description: 'Zimbabwe number'
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Harare Zimbabwe',
    href: '#',
    description: 'Available in multiple locations'
  }
]

const socialLinks = [
  {
    name: 'Instagram',
    icon: Instagram,
    href: 'https://instagram.com/leonechirodza',
    color: 'hover:text-pink-500'
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    href: 'https://linkedin.com/in/leonechirodza',
    color: 'hover:text-blue-600'
  },
  {
    name: 'Facebook',
    icon: ExternalLink,
    href: 'https://facebook.com/leonechirodza',
    color: 'hover:text-blue-500'
  }
]

const faqs = [
  {
    question: 'What\'s your typical project timeline?',
    answer: 'Project timelines vary depending on scope, but most branding projects take 2-4 weeks, while web design projects typically take 4-8 weeks.'
  },
  {
    question: 'Do you work with international clients?',
    answer: 'Absolutely! I work with clients worldwide and am comfortable with remote collaboration across different time zones.'
  },
  {
    question: 'What\'s your design process like?',
    answer: 'I follow a collaborative approach: discovery, research, concept development, design execution, and refinement based on your feedback.'
  }
]

export default function ContactInfo() {
  return (
    <section className="section-padding bg-navy-50">
      <div className="max-w-2xl mx-auto lg:mx-0 lg:max-w-none lg:pl-8">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Contact Details */}
          <div>
            <h2 className="text-3xl font-display font-bold text-navy-900 mb-8">
              Get In Touch
            </h2>
            
            <div className="space-y-6">
              {contactDetails.map((detail, index) => {
                const IconComponent = detail.icon
                return (
                  <motion.div
                    key={detail.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-4 p-4 bg-white rounded-xl hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-electric-100 rounded-lg flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-electric-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy-900 mb-1">
                        {detail.title}
                      </h3>
                      {detail.href !== '#' ? (
                        <a
                          href={detail.href}
                          className="text-electric-600 hover:text-electric-700 font-medium transition-colors duration-300"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        <span className="text-electric-600 font-medium">
                          {detail.value}
                        </span>
                      )}
                      <p className="text-sm text-navy-600 mt-1">
                        {detail.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xl font-semibold text-navy-900 mb-4">
              Follow Me
            </h3>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`p-3 bg-white rounded-lg text-navy-600 ${social.color} transition-colors duration-300 hover:shadow-md`}
                    aria-label={social.name}
                  >
                    <IconComponent size={24} />
                  </motion.a>
                )
              })}
            </div>
          </div>

          {/* FAQ Section */}
          <div>
            <h3 className="text-xl font-semibold text-navy-900 mb-6">
              Frequently Asked Questions
            </h3>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl p-6"
                >
                  <h4 className="font-semibold text-navy-900 mb-2">
                    {faq.question}
                  </h4>
                  <p className="text-navy-600 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-electric-500 to-navy-600 rounded-2xl p-8 text-white text-center"
          >
            <h3 className="text-2xl font-display font-bold mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="mb-6 opacity-90">
              Let's discuss your vision and create something amazing together.
            </p>
            <a
              href="mailto:hello@leone.design"
              className="bg-white text-navy-900 px-6 py-3 rounded-lg font-medium hover:bg-navy-50 transition-colors duration-300 inline-flex items-center gap-2"
            >
              <Mail size={20} />
              Start a Conversation
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}



