import blogs from "./blogs.js";

// Keep the drawer article links synchronized with the complete blog collection.
// updatedAt is sourced from Blogger where available; null means no update date was recorded.
export const blogNavigation = blogs.map(({ slug, title, publishedDate, publishedAt, updatedAt, heroImage, heroImageAlt }) => ({
    slug,
    title,
    publishedDate,
    publishedAt,
    updatedAt,
    heroImage,
    heroImageAlt,
}));

export default blogNavigation;
