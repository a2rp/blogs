import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import blogNavigation from "../../data/blogNavigation.js";
import styles from "./styles.module.css";

const headerLinks = [
    { label: "Home", to: "/" },
    { label: "Search", to: "/search" },
    { label: "About", to: "/about" },
];

const getInitialTheme = () => {
    const savedTheme = window.localStorage.getItem("blogs-theme");
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;

    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [search, setSearch] = useState("");
    const [theme, setTheme] = useState(getInitialTheme);
    const menuOpenRef = useRef(false);
    const articleLinksRef = useRef(null);
    const { pathname } = useLocation();
    const normalizedSearch = search.trim().toLowerCase();

    useEffect(() => {
        menuOpenRef.current = isMenuOpen;
    }, [isMenuOpen]);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        window.localStorage.setItem("blogs-theme", theme);
    }, [theme]);

    useEffect(() => {
        let previousScrollY = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const difference = currentScrollY - previousScrollY;

            if (menuOpenRef.current || currentScrollY < 12) {
                setIsVisible(true);
            } else if (difference > 5) {
                setIsVisible(false);
            } else if (difference < -5) {
                setIsVisible(true);
            }

            previousScrollY = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (!isMenuOpen) return undefined;

        const closeOnEscape = (event) => {
            if (event.key === "Escape") setIsMenuOpen(false);
        };
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", closeOnEscape);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", closeOnEscape);
        };
    }, [isMenuOpen]);

    useEffect(() => {
        if (!isMenuOpen) return undefined;

        const activeLink = articleLinksRef.current?.querySelector('[aria-current="page"]');
        if (!activeLink) return undefined;

        const frame = window.requestAnimationFrame(() => {
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            activeLink.scrollIntoView({
                block: "center",
                behavior: reduceMotion ? "auto" : "smooth",
            });
        });

        return () => window.cancelAnimationFrame(frame);
    }, [isMenuOpen, pathname, normalizedSearch]);

    const visibleBlogs = blogNavigation.filter(({ title }) =>
        title.toLowerCase().includes(normalizedSearch),
    );

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <>
            <header className={`${styles.header} ${isVisible || isMenuOpen ? "" : styles.hidden}`}>
                <div className={styles.bar}>
                    <NavLink to="/" end className={styles.logoLink} aria-label="Blogs home" onClick={closeMenu}>
                        <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Blogs logo" />
                    </NavLink>

                    <div className={styles.headerActions}>
                        <nav className={styles.headerLinks} aria-label="Main navigation">
                            {headerLinks.map(({ label, to }) => (
                                <NavLink
                                    key={to}
                                    to={to}
                                    className={({ isActive }) =>
                                        `${styles.headerLink} ${isActive ? styles.headerLinkActive : ""}`
                                    }
                                >
                                    {label}
                                </NavLink>
                            ))}
                        </nav>

                        <button
                            type="button"
                            className={`${styles.menuButton} ${isMenuOpen ? styles.menuButtonOpen : ""}`}
                            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={isMenuOpen}
                            aria-controls="site-navigation-drawer"
                            onClick={() => setIsMenuOpen((open) => !open)}
                        >
                            {isMenuOpen ? (
                                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                                    <path d="m6 6 12 12M18 6 6 18" />
                                </svg>
                            ) : (
                                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                                    <path d="M4 7h16M4 12h16M4 17h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </header>

            <button
                type="button"
                className={`${styles.backdrop} ${isMenuOpen ? styles.backdropOpen : ""}`}
                aria-label="Close navigation menu"
                aria-hidden={!isMenuOpen}
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={closeMenu}
            />

            <aside
                id="site-navigation-drawer"
                className={`${styles.drawer} ${isMenuOpen ? styles.drawerOpen : ""}`}
                aria-label="Site navigation"
                aria-hidden={!isMenuOpen}
                inert={!isMenuOpen}
            >
                <nav className={styles.navigation}>
                    <div className={styles.articlesHeading}>Articles</div>
                    <label className={styles.searchLabel}>
                        <span className={styles.visuallyHidden}>Filter articles</span>
                        <input
                            type="search"
                            value={search}
                            placeholder="Find an article"
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </label>

                    <ul className={styles.articleLinks} ref={articleLinksRef}>
                        {visibleBlogs.map(({ slug, title, publishedDate, heroImage, heroImageAlt }) => (
                            <li key={slug}>
                                <NavLink
                                    to={`/blog/${slug}`}
                                    className={({ isActive }) =>
                                        `${styles.link} ${styles.articleLink} ${isActive ? "active" : ""}`
                                    }
                                    onClick={closeMenu}
                                >
                                    {heroImage && (
                                        <img
                                            className={styles.articleImage}
                                            src={`${import.meta.env.BASE_URL}${heroImage.replace(/^\/+/, "")}`}
                                            alt={heroImageAlt || ""}
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    )}
                                    <span className={styles.articleMeta}>
                                        <span className={styles.articleTitle}>{title}</span>
                                        <time>{publishedDate}</time>
                                    </span>
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    {visibleBlogs.length === 0 && (
                        <p className={styles.emptyState}>No articles match that search.</p>
                    )}

                    <div className={styles.themeToggleRow}>
                        <span className={styles.themeToggleLabel}>
                            {theme === "dark" ? "Dark theme" : "Light theme"}
                        </span>
                        <button
                            type="button"
                            className={styles.themeSwitch}
                            role="switch"
                            aria-label="Dark theme"
                            aria-checked={theme === "dark"}
                            onClick={() => setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark")}
                        >
                            <span className={styles.themeSwitchThumb} />
                        </button>
                    </div>
                </nav>
            </aside>
        </>
    );
};

export default Header;
