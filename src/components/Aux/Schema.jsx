import { Helmet } from "react-helmet";

const Schema = () => (
  <Helmet>
    <script type="application/ld+json">
      {JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Isla Diamante",
        "url": "https://desarrollosdiamante.com/",
        "logo": "https://desarrollosdiamante.com/logo.png",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Cancún",
          "addressRegion": "QR",
          "addressCountry": "MX"
        }
      })}
    </script>
  </Helmet>
);

export default Schema;
