export type PortfolioProject = {
  title: string
  description: string
  image: string
  imageAlt: string
  technologies: string[]
  demo: string
  github?: string
}

export const featuredProjects: PortfolioProject[] = [
  {
    title: 'Nicho dental',
    description: 'Sitio especializado en irrigadores dentales, con guías, comparativas y reseñas de productos.',
    image: '/images/portfolio/portfolio-1.webp',
    imageAlt: 'Página de inicio de Nicho con una selección de irrigadores dentales.',
    technologies: ['Nuxt', 'Node.js', 'SCSS', 'SEO'],
    demo: 'https://oral-irrigators-alejandro-yunes-projects.vercel.app/',
    github: 'https://github.com/alejandroyunes/nuxt-dental-irrigator',
  },
  {
    title: 'Dr. Puerta',
    description: 'Sitio para la clínica del Dr. Puerta, con información sobre cirugía plástica facial, el médico y sus procedimientos.',
    image: '/images/portfolio/portfolio-3.webp',
    imageAlt: 'Página de inicio del Dr. Puerta dedicada a cirugía plástica facial.',
    technologies: ['Nuxt', 'TypeScript', 'SCSS', 'SEO'],
    demo: 'https://www.drpuerta.com/',
    github: 'https://github.com/alejandroyunes/nuxt-dr-puerta',
  },
]

export const moreProjects: PortfolioProject[] = [
  {
    title: 'Estrella Immobilien',
    description: 'Landing page para una inmobiliaria, con propiedades en venta y alquiler.',
    image: '/images/portfolio/portfolio-4.webp',
    imageAlt: 'Página de inicio de Estrella Immobilien con una fotografía de una vivienda.',
    technologies: ['Vue', 'TypeScript', 'StyleX', 'Vercel'],
    demo: 'https://vue-scss-inmobiliaria.vercel.app/',
    github: 'https://github.com/alejandroyunes/inmobiliaria-vue-scss',
  },
  {
    title: 'Musical',
    description: 'Landing page para artistas y grupos musicales.',
    image: '/images/portfolio/portfolio-5.webp',
    imageAlt: 'Sección de servicios de Musical con fotografías de un estudio de grabación y músicos.',
    technologies: ['Vue', 'TypeScript', 'StyleX', 'Vercel'],
    demo: 'https://vue-scss-music.vercel.app/',
    github: 'https://github.com/alejandroyunes/vue-scss-music',
  },
  {
    title: 'Energías renovables',
    description: 'Landing page para una empresa de energías renovables.',
    image: '/images/portfolio/portfolio-6.webp',
    imageAlt: 'Sección de servicios de una empresa de energías renovables con imágenes de paneles solares.',
    technologies: ['Vue', 'TypeScript', 'StyleX', 'Vercel'],
    demo: 'https://vue-scss-solar.vercel.app/',
    github: 'https://github.com/alejandroyunes/vue-solar',
  },
  {
    title: 'Punk rock',
    description: 'Landing page para una banda colombiana de punk rock, con eventos y merchandising.',
    image: '/images/portfolio/portfolio-7.webp',
    imageAlt: 'Página de eventos y merchandising de una banda de punk rock.',
    technologies: ['React', 'TypeScript', 'Styled Components', 'Vercel'],
    demo: 'https://punkies-tailwind.vercel.app/',
    github: 'https://github.com/alejandroyunes/punkies-tail',
  },
  {
    title: 'Reservas por hora',
    description: 'Caso de estudio de una aplicación para gestionar reservas por hora y usuarios.',
    image: '/images/portfolio/portfolio-8.webp',
    imageAlt: 'Interfaz de una aplicación de reservas con una línea de tiempo y una lista de usuarios.',
    technologies: ['React', 'TypeScript', 'Tailwind', 'Vercel'],
    demo: 'https://scheduler-gamma-three.vercel.app/',
    github: 'https://github.com/alejandroyunes/scheduler',
  },
]
