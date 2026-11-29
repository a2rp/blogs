import { NavLink, useLocation } from "react-router-dom";
import blogNavigation from "../../data/blogNavigation.js";
import BlogPagination from "../blogPagination/index.jsx";
import styles from "./styles.module.css";

const getReadableSlug = (slug) => {
    try {
        return decodeURIComponent(slug)
            .split("-")
            .filter(Boolean)
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");
    } catch {
        return "Article";
    }
};

const Breadcrumbs = ({ items, homeLabel = "Home", ariaLabel = "Breadcrumb" }) => {
    const { pathname } = useLocation();
    const normalizedPath = pathname.replace(/\/+$/, "") || "/";
    const articleMatch = normalizedPath.match(/^\/blog\/([^/]+)$/);
    const articleSlug = articleMatch?.[1];
    const articleTitle = blogNavigation.find(({ slug }) => slug === articleSlug)?.title;

    const crumbs = items ?? (() => {
        if (normalizedPath === "/") return [{ label: homeLabel }];
        if (normalizedPath === "/about") return [{ label: homeLabel, to: "/" }, { label: "About" }];
        if (normalizedPath === "/search") return [{ label: homeLabel, to: "/" }, { label: "Articles" }];
        if (articleSlug) {
            return [
                { label: homeLabel, to: "/" },
                { label: "Articles", to: "/search" },
                { label: articleTitle || getReadableSlug(articleSlug) },
            ];
        }
        return [{ label: homeLabel, to: "/" }, { label: "Page not found" }];
    })();

    if (normalizedPath === "/" || !crumbs.length) return null;

    return (
        <>
            <nav className={styles.breadcrumbs} aria-label={ariaLabel}>
                <ol className={styles.list}>
                    {crumbs.map(({ label, to }, index) => {
                        const isCurrentPage = index === crumbs.length - 1;

                        return (
                            <li className={styles.item} key={`${label}-${index}`}>
                                {isCurrentPage || !to ? (
                                    <span className={styles.current} aria-current="page">
                                        {label}
                                    </span>
                                ) : (
                                    <NavLink className={styles.link} to={to} end>
                                        {label}
                                    </NavLink>
                                )}
                                {!isCurrentPage && (
                                    <span className={styles.separator} aria-hidden="true">/</span>
                                )}
                            </li>
                        );
                    })}
                </ol>
            </nav>
            {articleSlug && <BlogPagination slug={articleSlug} placement="top" />}
        </>
    );
};

export default Breadcrumbs;
