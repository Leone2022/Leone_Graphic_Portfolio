# Leone - Graphic Designer Portfolio

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS featuring a navy blue and electric blue color scheme.

## Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Portfolio Gallery**: Interactive portfolio with category filtering
- **Contact Form**: Functional contact form with validation
- **TypeScript**: Full TypeScript support for better development experience
- **Performance**: Optimized for speed and SEO

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Forms**: React Hook Form
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd leone-portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
leone-portfolio/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── portfolio/         # Portfolio page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # React components
│   ├── about/             # About page components
│   ├── contact/           # Contact page components
│   ├── home/              # Homepage components
│   ├── layout/            # Layout components
│   └── portfolio/         # Portfolio components
├── data/                  # Static data
│   └── projects.ts        # Portfolio projects data
├── types/                 # TypeScript type definitions
│   └── index.ts           # Main types
└── public/                # Static assets
```

## Customization

### Colors

The color scheme is defined in `tailwind.config.js`. The main colors are:

- **Navy**: Primary dark color (navy-50 to navy-950)
- **Electric**: Accent color (electric-50 to electric-950)

### Content

- **Projects**: Edit `data/projects.ts` to add/modify portfolio projects
- **Personal Info**: Update contact information in footer and contact components
- **Images**: Replace placeholder images with actual project images

### Styling

- **Global Styles**: Modify `app/globals.css`
- **Component Styles**: Use Tailwind classes in components
- **Custom Components**: Defined in `app/globals.css` under `@layer components`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms

Build the project:
```bash
npm run build
```

The built files will be in the `.next` folder.

## Performance Features

- **Image Optimization**: Next.js Image component with lazy loading
- **Code Splitting**: Automatic code splitting by Next.js
- **SEO Optimization**: Meta tags and structured data
- **Responsive Images**: Optimized images for different screen sizes

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for portfolio purposes. Feel free to use as inspiration for your own portfolio.

## Contact

For questions or collaboration opportunities:

- Email: hello@leone.design
- LinkedIn: [leone-designer](https://linkedin.com/in/leone-designer)
- Portfolio: [leone.design](https://leone.design)



