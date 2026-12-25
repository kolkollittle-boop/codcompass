import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/app-ads.txt'],
        disallow: [
          '/api/',
          '/admin/',
          '/login',
          '/signup',
          '/dashboard/',
          '/auth/',
          '/checkout/',
        ],
      },
      {
        userAgent: 'GPTBot',
        allow: '/',
      },
      {
        userAgent: 'Google-Extended',
        allow: '/',
      },
      {
        userAgent: 'PerplexityBot',
        allow: '/',
      },
      {
        userAgent: 'ClaudeBot',
        allow: '/',
      },
      {
        userAgent: 'Cohere-Web',
        allow: '/',
      },
    ],
    sitemap: 'https://www.codcompass.com/sitemap.xml',
  };
}
