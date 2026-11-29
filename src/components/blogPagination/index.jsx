import { useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import { NavLink } from "react-router-dom";
import blogNavigation from "../../data/blogNavigation.js";
import styles from "./styles.module.css";

const orderedArticles = [...blogNavigation].sort((first, second) => {
    const firstDate = first.publishedAt || "9999-12-31";
    const secondDate = second.publishedAt || "9999-12-31";
    return firstDate.localeCompare(secondDate);
});

const ArticleControl = ({ article, direction }) => {
    const isPrevious = direction === "previous";
    const label = isPrevious ? "Previous article" : "Next article";

    if (!article) {
        return (
            <span className={`${styles.control} ${styles.disabled}`} aria-disabled="true">
                <span className={styles.direction}>
                    {isPrevious ? "← Previous article" : "Next article →"}
                </span>
                <span className={styles.title}>You’re at the {isPrevious ? "first" : "latest"} article</span>
            </span>
        );
    }

    return (
        <NavLink
            className={`${styles.control} ${isPrevious ? styles.previous : styles.next}`}
            to={`/blog/${article.slug}`}
            aria-label={`${label}: ${article.title}`}
        >
            {article.heroImage && (
                <img
                    className={styles.thumbnail}
                    src={`${import.meta.env.BASE_URL}${article.heroImage}`}
                    alt={article.heroImageAlt || ""}
                    loading="lazy"
                    decoding="async"
                    onError={(event) => event.currentTarget.remove()}
                />
            )}
            <span className={styles.content}>
                <span className={styles.direction}>
                    {isPrevious ? "← Previous article" : "Next article →"}
                </span>
                <span className={styles.title}>{article.title}</span>
                {article.publishedDate && article.publishedDate !== "Date not recorded" && (
                    <span className={styles.date}>{article.publishedDate}</span>
                )}
            </span>
        </NavLink>
    );
};

const BlogPagination = ({ slug, placement = "bottom" }) => {
    const [portalTarget] = useState(() =>
        typeof document === "undefined" ? null : document.createElement("div"),
    );
    const currentIndex = orderedArticles.findIndex((article) => article.slug === slug);

    useLayoutEffect(() => {
        if (placement !== "top" || !portalTarget) return undefined;

        const hero = document.querySelector(".topicWrapper > section:first-child");
        if (!hero) return undefined;

        hero.after(portalTarget);

        return () => portalTarget.remove();
    }, [placement, portalTarget, slug]);

    if (currentIndex === -1) return null;

    const pagination = (
        <nav
            className={`${styles.pagination} ${placement === "top" ? styles.top : ""}`}
            aria-label={placement === "top" ? "Adjacent articles" : "Browse articles"}
        >
            <ArticleControl article={orderedArticles[currentIndex - 1]} direction="previous" />
            <ArticleControl article={orderedArticles[currentIndex + 1]} direction="next" />
        </nav>
    );

    return placement === "top"
        ? portalTarget && createPortal(pagination, portalTarget)
        : pagination;
};

export default BlogPagination;
