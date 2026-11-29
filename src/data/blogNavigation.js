import blogs from "./blogs.js";

// Keep the drawer article links synchronized with the complete blog collection.
const articleUpdatedDates = import.meta.env.ARTICLE_UPDATED_DATES ?? {};

export const blogNavigation = blogs.map(({ slug, title, publishedDate, publishedAt, heroImage, heroImageAlt }) => ({
    slug,
    title,
    publishedDate,
    publishedAt,
    updatedAt: articleUpdatedDates[slug] || publishedAt,
    heroImage,
    heroImageAlt,
}));

export default blogNavigation;
