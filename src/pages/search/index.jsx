import { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import blogs from "../../data/index.js";
import styles from "./styles.module.css";

const PAGE_SIZE_OPTIONS = [6, 9, 12];

const getTopic = (post) => {
    const match = post.contentHtml.match(
        /<span class="badge">[\s\S]*?<\/svg>([\s\S]*?)<\/span>/,
    );

    return match?.[1]?.replace(/<[^>]+>/g, "").trim() || "General technology";
};

const getSearchText = (post) =>
    `${post.title} ${post.excerpt} ${getTopic(post)} ${post.contentHtml.replace(/<[^>]+>/g, " ")}`
        .replace(/&amp;/g, "&")
        .replace(/&#39;|&#x27;/g, "'")
        .toLocaleLowerCase();

const Search = () => {
    const [query, setQuery] = useState("");
    const [topic, setTopic] = useState("all");
    const [sortBy, setSortBy] = useState("newest");
    const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);
    const [currentPage, setCurrentPage] = useState(1);

    const topics = useMemo(
        () => [...new Set(blogs.map(getTopic))].sort((a, b) => a.localeCompare(b)),
        [],
    );

    const filteredBlogs = useMemo(() => {
        const normalizedQuery = query.trim().toLocaleLowerCase();
        const matches = blogs.filter((post) => {
            const matchesQuery = !normalizedQuery || getSearchText(post).includes(normalizedQuery);
            const matchesTopic = topic === "all" || getTopic(post) === topic;
            return matchesQuery && matchesTopic;
        });

        return [...matches].sort((first, second) => {
            if (sortBy === "oldest") return (first.publishedAt || "").localeCompare(second.publishedAt || "");
            if (sortBy === "title") return first.title.localeCompare(second.title);
            return (second.publishedAt || "").localeCompare(first.publishedAt || "");
        });
    }, [query, sortBy, topic]);

    const totalPages = Math.max(1, Math.ceil(filteredBlogs.length / pageSize));
    const visiblePage = Math.min(currentPage, totalPages);
    const firstResult = filteredBlogs.length ? (visiblePage - 1) * pageSize + 1 : 0;
    const lastResult = Math.min(visiblePage * pageSize, filteredBlogs.length);
    const visibleBlogs = filteredBlogs.slice(firstResult - 1, lastResult);

    const resetPage = (update) => (event) => {
        update(event.target.value);
        setCurrentPage(1);
    };

    const changePage = (page) => {
        setCurrentPage(Math.max(1, Math.min(page, totalPages)));
        document.querySelector("[data-search-results]")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1)
        .filter((page) => page === 1 || page === totalPages || Math.abs(page - visiblePage) <= 1);

    return (
        <div className={styles.page}>
            <header className={styles.intro}>
                <span className={styles.eyebrow}>The reading room</span>
                <h1>Find your next good read.</h1>
                <p>Search practical guides on computers, software, security, and the web.</p>
            </header>

            <section className={styles.searchPanel} aria-label="Search and filter articles">
                <label className={styles.searchBox}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-4-4" />
                    </svg>
                    <input
                        type="search"
                        value={query}
                        onChange={resetPage(setQuery)}
                        placeholder="Search topics, keywords, or articles..."
                        aria-label="Search articles"
                    />
                    {query && (
                        <button className={styles.clearSearch} type="button" onClick={() => { setQuery(""); setCurrentPage(1); }} aria-label="Clear search">
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m18 6-12 12M6 6l12 12" /></svg>
                        </button>
                    )}
                </label>

                <div className={styles.filters}>
                    <label className={styles.selectField}>
                        <span>Topic</span>
                        <select value={topic} onChange={resetPage(setTopic)}>
                            <option value="all">All topics</option>
                            {topics.map((item) => <option key={item} value={item}>{item}</option>)}
                        </select>
                    </label>
                    <label className={styles.selectField}>
                        <span>Sort by</span>
                        <select value={sortBy} onChange={resetPage(setSortBy)}>
                            <option value="newest">Newest first</option>
                            <option value="oldest">Oldest first</option>
                            <option value="title">Title: A to Z</option>
                        </select>
                    </label>
                    <label className={styles.selectField}>
                        <span>Per page</span>
                        <select value={pageSize} onChange={(event) => { setPageSize(Number(event.target.value)); setCurrentPage(1); }}>
                            {PAGE_SIZE_OPTIONS.map((size) => <option key={size} value={size}>{size} articles</option>)}
                        </select>
                    </label>
                </div>
            </section>

            <section className={styles.results} data-search-results aria-labelledby="results-heading">
                <div className={styles.resultsHeader}>
                    <div>
                        <h2 id="results-heading">Explore articles</h2>
                        <p aria-live="polite">
                            {filteredBlogs.length
                                ? `Showing ${firstResult}–${lastResult} of ${filteredBlogs.length} ${filteredBlogs.length === 1 ? "article" : "articles"}`
                                : "No articles match your search"}
                        </p>
                    </div>
                    {(query || topic !== "all") && (
                        <button className={styles.resetButton} type="button" onClick={() => { setQuery(""); setTopic("all"); setCurrentPage(1); }}>
                            Clear filters
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m18 6-12 12M6 6l12 12" /></svg>
                        </button>
                    )}
                </div>

                {visibleBlogs.length ? (
                    <div className={styles.articleGrid}>
                        {visibleBlogs.map((post) => (
                            <article className={styles.articleCard} key={post.id}>
                                <NavLink className={styles.imageLink} to={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
                                    <img src={`${import.meta.env.BASE_URL}${post.heroImage}`} alt={post.heroImageAlt || ""} loading="lazy" />
                                    <span className={styles.imageArrow} aria-hidden="true">↗</span>
                                </NavLink>
                                <div className={styles.cardContent}>
                                    <div className={styles.cardMeta}>
                                        <span className={styles.topicTag}>{getTopic(post)}</span>
                                        <time dateTime={post.publishedAt || undefined}>{post.publishedDate}</time>
                                    </div>
                                    <h3><NavLink to={`/blog/${post.slug}`}>{post.title}</NavLink></h3>
                                    <p>{post.excerpt}</p>
                                    <NavLink className={styles.readMore} to={`/blog/${post.slug}`}>
                                        Read article <span aria-hidden="true">→</span>
                                    </NavLink>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className={styles.emptyState}>
                        <span className={styles.emptyIcon} aria-hidden="true">
                            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4M8.5 11h5" /></svg>
                        </span>
                        <h3>No matching articles yet</h3>
                        <p>Try a shorter keyword or choose a different topic.</p>
                        <button type="button" onClick={() => { setQuery(""); setTopic("all"); setCurrentPage(1); }}>Show all articles</button>
                    </div>
                )}

                {totalPages > 1 && (
                    <nav className={styles.pagination} aria-label="Article pages">
                        <button type="button" onClick={() => changePage(visiblePage - 1)} disabled={visiblePage === 1} aria-label="Previous page">
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
                            <span>Previous</span>
                        </button>
                        <div className={styles.pageNumbers}>
                            {pageNumbers.map((page, index) => (
                                <span className={styles.pageNumberGroup} key={page}>
                                    {index > 0 && page - pageNumbers[index - 1] > 1 && <span className={styles.ellipsis}>…</span>}
                                    <button type="button" className={page === visiblePage ? styles.activePage : ""} onClick={() => changePage(page)} aria-current={page === visiblePage ? "page" : undefined} aria-label={`Page ${page}`}>
                                        {page}
                                    </button>
                                </span>
                            ))}
                        </div>
                        <button type="button" onClick={() => changePage(visiblePage + 1)} disabled={visiblePage === totalPages} aria-label="Next page">
                            <span>Next</span>
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
                        </button>
                    </nav>
                )}
            </section>
        </div>
    );
};

export default Search;
