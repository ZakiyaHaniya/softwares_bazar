import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, url, image, schema, type = 'business.business' }) => {
  // --- DEFAULT VALUES ---
  const defaultTitle = "Softwares Bazar – Smart Software & Digital Solutions";
  const defaultDesc = "Softwares Bazar offers reliable software, website & digital marketing solutions to grow your business faster. Affordable plans. Get started today!";
  const siteUrl = "https://softwaresbazar.com";
  const defaultImage = "https://softwaresbazar.com/src/assets/logo.png";
  const twitterHandle = "@softwaresbazar";
  const siteName = "Softwares Bazar";

  // --- DYNAMIC VALUES ---
  // If a specific title is provided, use it. Otherwise use default.
  const metaTitle = title || defaultTitle;
  const metaDesc = description || defaultDesc;
  
  // Handle URL construction cleanly (avoids double slashes)
  const metaUrl = url ? `${siteUrl}/${url}/`.replace(/([^:]\/)\/+/g, "$1") : `${siteUrl}/`;
  const metaImage = image || defaultImage;

  // --- SCHEMA.ORG (JSON-LD) ---
  // Use the specific schema passed from the page, or fallback to a default Organization schema
  const jsonLd = schema || {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Softwares Bazar",
    "description": metaDesc,
    "url": metaUrl,
    "logo": metaImage,
    "image": metaImage,
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-8291589861",
      "contactType": "customer service"
    }
  };

  return (
    <Helmet>
      {/* 1. Standard Tags */}
      <title>{metaTitle}</title>
      <meta name="description" content={metaDesc} />
      <link rel="canonical" href={metaUrl} />
      <link rel="alternate" hreflang="en-us" href={metaUrl} />

      {/* 2. Open Graph (Facebook/LinkedIn) */}
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:url" content={metaUrl} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={metaImage} />

      {/* 3. Instagram / Twitter Cards */}
      <meta name="instagram:card" content="summary_large_image" />
      <meta name="instagram:title" content={metaTitle} />
      <meta name="instagram:description" content={metaDesc} />
      <meta name="instagram:site" content="SoftwaresBazar" />
      <meta name="instagram:creator" content="SoftwaresBazar" />
      <meta name="instagram:image" content={metaImage} />
      
      {/* Twitter specific */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDesc} />
      <meta name="twitter:site" content={twitterHandle} />
      <meta name="twitter:image" content={metaImage} />

      {/* 4. Structured Data (JSON-LD) */}
      <script type="application/ld+json">
        {JSON.stringify(jsonLd)}
      </script>
    </Helmet>
  );
};

export default SEO;