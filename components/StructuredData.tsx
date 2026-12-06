import React from 'react';
import { priceData } from '../sections/Services';
import { BOOKING_URL, BUSINESS, SITE_URL } from '../site';

const sentenceCase = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

/**
 * Разметка schema.org для Яндекса и Google: адрес, часы, телефон, цены.
 * Цены берутся из прайса (sections/Services.tsx), поэтому не устаревают.
 */
export const StructuredData: React.FC = () => {
  const allPrices = priceData.flatMap((s) => s.prices);
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BarberShop',
    name: BUSINESS.name,
    slogan: BUSINESS.slogan,
    url: SITE_URL,
    image: `${SITE_URL}og-image.jpg`,
    logo: `${SITE_URL}apple-touch-icon.png`,
    telephone: BUSINESS.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.street,
      addressLocality: 'Москва',
      addressCountry: 'RU',
    },
    hasMap: BUSINESS.mapUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '10:00',
        closes: '22:00',
      },
    ],
    priceRange: `${Math.min(...allPrices)}–${Math.max(...allPrices)} ₽`,
    currenciesAccepted: 'RUB',
    sameAs: BUSINESS.socials,
    potentialAction: {
      '@type': 'ReserveAction',
      target: BOOKING_URL,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Услуги барбершопа',
      itemListElement: priceData.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: sentenceCase(s.name) },
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: Math.min(...s.prices),
          maxPrice: Math.max(...s.prices),
          priceCurrency: 'RUB',
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
};
