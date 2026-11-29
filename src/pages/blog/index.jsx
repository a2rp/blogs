import { lazy } from "react";
import { useParams } from "react-router-dom";
import ArticleDates from "../../components/articleDates/index.jsx";
import BlogPagination from "../../components/blogPagination/index.jsx";
import BlogShareEnhancer from "../../components/blogShareEnhancer/index.jsx";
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

    return (
        <>
            <BlogPage />
            <BlogPagination slug={slug} placement="top" />
            <BlogShareEnhancer slug={slug} />
            <ArticleDates slug={slug} />
            <BlogPagination slug={slug} />
        </>
    );
};

export default Blog;
