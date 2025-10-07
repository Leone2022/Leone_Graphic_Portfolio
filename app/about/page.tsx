'use client'

import React from 'react'
import AboutHero from '@/components/about/AboutHero'
import AboutStory from '@/components/about/AboutStory'
import Skills from '@/components/about/Skills'
import Experience from '@/components/about/Experience'
import Education from '@/components/about/Education'

export default function About() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <Skills />
      <Experience />
      <Education />
    </>
  )
}
