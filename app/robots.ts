import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/welcome'],
    },
    sitemap: 'https://scalewithalap.com/sitemap.xml',
  }
}
