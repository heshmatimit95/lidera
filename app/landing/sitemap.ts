import type { MetadataRoute } from 'next';

// فقط صفحه‌ی لندینگ. صفحه‌های ورود و فرم هر تور (?slug=...) عمداً در نقشه‌ی سایت نیستند.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://lidera-demo.ir/',
      lastModified: new Date('2026-12-05'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}