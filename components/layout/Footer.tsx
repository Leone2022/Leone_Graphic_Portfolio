import Link from 'next/link'
import { Mail, Phone, MapPin, Instagram, Linkedin, ExternalLink, Github } from 'lucide-react'
import { SocialLink } from '@/types'

const socialLinks: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com/Leone2022', icon: 'Github' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/leonechirodza', icon: 'Linkedin' },
  { name: 'Instagram', url: 'https://instagram.com/leonechirodza', icon: 'Instagram' },
]

const getSocialIcon = (iconName: string) => {
  switch (iconName) {
    case 'Github':
      return <Github size={20} />
    case 'Linkedin':
      return <Linkedin size={20} />
    case 'Instagram':
      return <Instagram size={20} />
    case 'ExternalLink':
      return <ExternalLink size={20} />
    default:
      return null
  }
}

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand & Description */}
          <div className="space-y-4">
            <h3 className="text-2xl font-display font-bold gradient-text">
              Leone Chirodza
            </h3>
            <p className="text-navy-300 leading-relaxed">
              Full-Stack Web Developer and Graphics Designer passionate about creating 
              innovative solutions that combine technical excellence with visual appeal.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-leetec-500">
              Get in Touch
            </h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-navy-300">
                <Mail size={18} className="text-leetec-500" />
                <span>leonechirodza@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3 text-navy-300">
                <Phone size={18} className="text-leetec-500" />
                <div>
                  <div>+263 78 403 1310</div>
                  <div>Harare, Zimbabwe</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-navy-300">
                <MapPin size={18} className="text-leetec-500" />
                <span>Harare Zimbabwe</span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-leetec-500">
              Follow Me
            </h4>
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-navy-800 rounded-lg hover:bg-leetec-500 transition-colors duration-300 group"
                  aria-label={link.name}
                >
                  <span className="text-navy-300 group-hover:text-white transition-colors duration-300">
                    {getSocialIcon(link.icon)}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-navy-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-navy-400 text-sm">
            © {new Date().getFullYear()} Leone Chirodza. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <Link
              href="/privacy"
              className="text-navy-400 hover:text-leetec-500 transition-colors duration-300"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-navy-400 hover:text-leetec-500 transition-colors duration-300"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}



