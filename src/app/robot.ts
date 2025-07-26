import type { MetadataRoute } from 'next'
 
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: 'Googlebot',
        allow: ['/','/shop','/shop/*','/product'],
        disallow: ['/customer_dashboard/*'],
      },
      {
        userAgent: ['Applebot', 'Bingbot'],
        disallow: ['/'],
      },
    ],
    sitemap: 'https://next-ecommerce-five-wheat.vercel.app/sitemap.xml',
  }
}