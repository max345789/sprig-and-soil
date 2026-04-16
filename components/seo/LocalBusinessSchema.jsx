export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Sprig & Soil",
    "description": "Fresh microgreens grown and delivered weekly to Pattambi, Valanchery, Pallipuram, and Pulamanthole in Kerala, India.",
    "url": "https://sprigandsoil.in",
    "telephone": "+910000000000",
    "priceRange": "₹₹",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Pattambi",
      "addressRegion": "Kerala",
      "postalCode": "679303",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "10.8117",
      "longitude": "76.1987"
    },
    "areaServed": [
      { "@type": "City", "name": "Pattambi" },
      { "@type": "City", "name": "Valanchery" },
      { "@type": "City", "name": "Pallipuram" },
      { "@type": "City", "name": "Pulamanthole" }
    ],
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
      "opens": "09:00",
      "closes": "18:00"
    },
    "sameAs": [
      "https://www.instagram.com/sprigandsoil",
      "https://wa.me/910000000000"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Microgreen Subscription Boxes",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "Starter Microgreen Box",
            "description": "Weekly delivery of 2-3 fresh microgreen varieties, harvested within 48 hours."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "Family Microgreen Box",
            "description": "Weekly delivery of 4-5 fresh microgreen varieties for larger households."
          }
        }
      ]
    }
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
