import { lazy } from "react";
import { useParams } from "react-router-dom";
import NotFound from "../notFound/index.jsx";

// Vite turns each blog folder into a lazy importer keyed by its folder name.
const blogPageModules = import.meta.glob("./*/index.jsx");
const blogPages = Object.fromEntries(
    Object.entries(blogPageModules).map(([filePath, loadPage]) => {
        const slug = filePath.split("/")[1];
        return [slug, lazy(loadPage)];
    }),
);

const Blog = () => {
    const { slug } = useParams();
    const BlogPage = blogPages[slug];

    if (!BlogPage) {
        return <NotFound />;
    }

    return <BlogPage />;
};

export default Blog;
