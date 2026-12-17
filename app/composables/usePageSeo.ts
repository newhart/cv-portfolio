import { portfolio } from "~/data/portfolio";

type PageKey = "home" | "about" | "projects" | "contact";

export const siteUrl = portfolio.website.href;
export const ogImage = `${siteUrl}/og-image.png`;

// Title, description, canonical URL and social-sharing tags for one page.
export function usePageSeo(page: PageKey) {
  const { messages } = useLanguage();
  const route = useRoute();

  const title = () => messages.value.pages[`${page}Title`];
  const description = () => messages.value.pages[`${page}Description`];
  const url = () => `${siteUrl}${route.path === "/" ? "/" : route.path}`;

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogUrl: url,
    twitterTitle: title,
    twitterDescription: description,
  });

  useHead({
    link: [{ rel: "canonical", href: url }],
  });
}
