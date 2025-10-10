'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Github, Linkedin } from 'lucide-react'
import { NavigationItem } from '@/types'

const navigation: NavigationItem[] = [
  { name: 'Home', href: '/' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg'
            : 'bg-white/90 backdrop-blur-sm'
        }`}
      >
        <nav className="container-max px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className="text-lg sm:text-xl font-display font-bold gradient-text hover:scale-105 transition-transform duration-300"
            >
              Leone Chirodza
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`font-medium transition-colors duration-300 hover:text-leetec-500 ${
                    pathname === item.href
                      ? 'text-leetec-500'
                      : 'text-navy-900'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              
              {/* Social Links */}
              <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-navy-200">
                <a
                  href="https://github.com/Leone2022"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-600 hover:text-leetec-500 transition-colors duration-300"
                  aria-label="GitHub Profile"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://linkedin.com/in/leone-chirodza"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-600 hover:text-leetec-500 transition-colors duration-300"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-navy-900 hover:text-leetec-500 transition-colors duration-300 z-50"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-30"
            onClick={() => setIsOpen(false)}
          ></div>
          
          {/* Mobile Menu */}
          <div className="fixed top-0 right-0 h-full w-72 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-4 bg-leetec-500 text-white">
                <span className="text-lg font-semibold">Menu</span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-white hover:text-leetec-100 transition-colors duration-300"
                >
                  <X size={24} />
                </button>
              </div>
              
              {/* Navigation Links */}
              <nav className="flex-1 p-4 bg-white">
                <div className="space-y-2">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`block py-4 px-4 rounded-lg font-medium transition-all duration-300 border-l-4 ${
                        pathname === item.href
                          ? 'text-leetec-600 bg-leetec-50 border-leetec-500'
                          : 'text-navy-900 hover:text-leetec-600 hover:bg-leetec-50 border-transparent hover:border-leetec-300'
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </nav>
              
              {/* Footer */}
              <div className="p-4 bg-navy-50 border-t border-navy-100">
                <p className="text-sm text-navy-600 text-center">
                  Full-Stack Web & Graphics Designer
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}



