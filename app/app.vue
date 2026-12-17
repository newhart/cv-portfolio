<script setup lang="ts">
import { portfolio } from "~/data/portfolio";
const { language } = useLanguage();

// Structured data: tells search engines who the site is about.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: portfolio.fullName,
      alternateName: portfolio.displayName,
      jobTitle: portfolio.role,
      url: siteUrl,
      image: ogImage,
      email: `mailto:${portfolio.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Antananarivo",
        addressCountry: "MG",
      },
      worksFor: { "@type": "Organization", name: "BIGDEV" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "CNTEMAD" },
      knowsAbout: portfolio.skillGroups.flatMap((group) => group.items),
      sameAs: [portfolio.github.href, portfolio.linkedin.href],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: `${portfolio.fullName} — Portfolio`,
      url: siteUrl,
      inLanguage: "fr",
      author: { "@id": `${siteUrl}/#person` },
    },
  ],
};

useHead(() => ({
  htmlAttrs: { lang: language.value === "FR" ? "fr" : "en" },
  titleTemplate: (title) =>
    title ? `${title}` : `${portfolio.fullName} — ${portfolio.role}`,
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify(structuredData),
    },
  ],
}));

useSeoMeta({
  author: portfolio.fullName,
  ogType: "website",
  ogSiteName: portfolio.fullName,
  ogLocale: "fr_FR",
  ogImage,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: `${portfolio.fullName} — ${portfolio.role}`,
  twitterCard: "summary_large_image",
  twitterImage: ogImage,
});
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
