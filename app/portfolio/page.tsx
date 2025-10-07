'use client'

import React from 'react'
import PortfolioGallery from '@/components/portfolio/PortfolioGallery'
import PortfolioHero from '@/components/portfolio/PortfolioHero'

export default function Portfolio() {
  return (
    <>
      <PortfolioHero />
      <PortfolioGallery />
    </>
  )
}
