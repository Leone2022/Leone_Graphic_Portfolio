/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  assetPrefix: process.env.NODE_ENV === 'production' ? '/Leone_Graphic_Portfolio' : '',
  basePath: process.env.NODE_ENV === 'production' ? '/Leone_Graphic_Portfolio' : '',
}

module.exports = nextConfig