'use client'

import React from 'react'
import Hero from '@/components/home/Hero'
import FeaturedProjects from '@/components/home/FeaturedProjects'
import FeaturedWork from '@/components/home/FeaturedWork'
import Services from '@/components/home/Services'
import Testimonials from '@/components/home/Testimonials'
import CallToAction from '@/components/home/CallToAction'

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <Services />
      <Testimonials />
      <CallToAction />
    </>
  )
}
