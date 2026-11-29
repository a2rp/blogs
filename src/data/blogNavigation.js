import blogs from "./blogs.js";

// Keep the drawer article links synchronized with the complete blog collection.
export const blogNavigation = blogs.map(({ slug, title, publishedDate }) => ({ slug, title, publishedDate }));

export default blogNavigation;
