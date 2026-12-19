const siteUrl = 'https://paginasprofesionales.co'

type PageSeoOptions = {
  title: string
  description: string
  path: string
  image?: string
}

export const usePageSeo = ({
  title,
  description,
  path,
  image = '/meta/default.webp',
}: PageSeoOptions) => {
  const pageUrl = new URL(path, siteUrl).href
  const imageUrl = new URL(image, siteUrl).href

  useSeoMeta({
    title,
    description,
    ogType: 'website',
    ogSiteName: 'Paginas Profesionales',
    ogTitle: title,
    ogDescription: description,
    ogImage: imageUrl,
    ogImageAlt: title,
    ogUrl: pageUrl,
    ogLocale: 'es_CO',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: imageUrl,
    twitterCard: 'summary_large_image',
  })
}
