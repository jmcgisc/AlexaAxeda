const SeoJsonLd = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Isla Diamante Cancún",
        "url": "https://desarrollosdiamante.com",
        "logo": "https://desarrollosdiamante.com/Diamante-icono.png",
        "sameAs": [
          "https://www.facebook.com/isladiamantecancun",
          "https://www.instagram.com/isladiamantecancun"
        ]
      })
    }}
  />
);

export default SeoJsonLd;
