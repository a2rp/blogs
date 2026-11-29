import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import post from "../../../data/posts/101-romantic-ideas.js";
import heroImage from "./images/101-romantic-ideas.jpg";
import styles from "../styles.module.css";
import "../archiveStyles.css";

const IDEAS_PER_PAGE = 12;
const PAGE_SIZE_OPTIONS = [12, 24, 48, 101];
const IDEAS_MARKER = "<!--ROMANTIC_IDEAS_PAGINATION-->";
const SEARCH_BOX_MARKER = "<!--ROMANTIC_IDEAS_SEARCH_BOX-->";
const COUNT_MARKER = "<!--ROMANTIC_IDEAS_SEARCH_COUNT-->";

const getVisiblePages = (pageCount, currentPage) => {
    if (pageCount <= 7) return Array.from({ length: pageCount }, (_, index) => index + 1);
    if (currentPage <= 4) return [1, 2, 3, 4, 5, "ellipsis", pageCount];
    if (currentPage >= pageCount - 3) {
        return [1, "ellipsis", pageCount - 4, pageCount - 3, pageCount - 2, pageCount - 1, pageCount];
    }
    return [1, "ellipsis", currentPage - 1, currentPage, currentPage + 1, "ellipsis", pageCount];
};

const prepareArticle = (articleHtml) => {
    const document = new DOMParser().parseFromString(articleHtml, "text/html");
    const topicWrapper = document.querySelector(".topicWrapper");
    const ideaGrid = topicWrapper?.querySelector(".ideasGrid, .ideaGrid");
    const ideaSection = ideaGrid?.closest("section");
    const searchInput = topicWrapper?.querySelector(".searchBox input");
    const searchSection = searchInput?.closest("section");

    if (!topicWrapper || !ideaGrid || !ideaSection || !searchInput || !searchSection) return null;

    const ideas = [...ideaGrid.querySelectorAll(":scope > .ideaCard")].map((card, index) => ({
        number: Number(card.querySelector(".ideaNumber")?.textContent.match(/\d+/)?.[0] ?? index + 1),
        title: card.querySelector("h3")?.textContent.trim() ?? `Idea ${index + 1}`,
        description: card.querySelector("p")?.innerHTML.trim() ?? "",
        searchableText: `${card.textContent} ${index + 1}`.toLowerCase(),
    }));

    const ideasCopy = ideaSection.cloneNode(true);
    ideasCopy.querySelector(".ideasGrid, .ideaGrid").replaceWith(document.createComment("ROMANTIC_IDEAS_PAGINATION"));
    const [beforeIdeas, afterIdeas] = ideasCopy.innerHTML.split(IDEAS_MARKER);

    const searchCopy = searchSection.cloneNode(true);
    searchCopy.querySelector(".searchBox").replaceWith(document.createComment("ROMANTIC_IDEAS_SEARCH_BOX"));
    searchCopy.querySelector(".helperText")?.replaceWith(document.createComment("ROMANTIC_IDEAS_SEARCH_COUNT"));
    const [beforeSearchBox, afterSearchBox] = searchCopy.innerHTML.split(SEARCH_BOX_MARKER);
    const [afterSearchBoxStart, afterCount] = afterSearchBox.split(COUNT_MARKER);

    return {
        className: topicWrapper.className,
        ideas,
        sections: [...topicWrapper.children].map((section) => ({
            className: section.className,
            isIdeas: section === ideaSection,
            isSearch: section === searchSection,
            html: section === ideaSection || section === searchSection ? null : section.innerHTML,
            beforeIdeas: section === ideaSection ? beforeIdeas : null,
            afterIdeas: section === ideaSection ? afterIdeas : null,
            beforeSearchBox: section === searchSection ? beforeSearchBox : null,
            afterSearchBox: section === searchSection ? afterSearchBoxStart : null,
            afterCount: section === searchSection ? afterCount : null,
        })),
    };
};

const IdeaPagination = ({ pageCount, currentPage, setCurrentPage, firstIndex, resultCount, pageSize, setPageSize }) => {
    const pages = getVisiblePages(pageCount, currentPage);

    return (
        <nav className="articlePagination" aria-label="Romantic ideas pages">
            <p className="paginationSummary" aria-live="polite">
                Showing {firstIndex + 1}–{Math.min(firstIndex + IDEAS_PER_PAGE, resultCount)} of {resultCount} ideas
            </p>
            <div className="paginationControls">
                <button className="paginationPrevious" type="button" disabled={currentPage === 1} onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}>
                    Previous
                </button>
                <div className="paginationPages" aria-label="Choose a page">
                    {pages.map((page, index) => page === "ellipsis" ? (
                        <span className="paginationEllipsis" key={`ellipsis-${index}`} aria-hidden="true">…</span>
                    ) : (
                        <button
                            className={page === currentPage ? "active" : ""}
                            type="button"
                            key={page}
                            aria-label={`Go to page ${page}`}
                            aria-current={page === currentPage ? "page" : undefined}
                            onClick={() => setCurrentPage(page)}
                        >
                            {page}
                        </button>
                    ))}
                </div>
                <button className="paginationNext" type="button" disabled={currentPage === pageCount} onClick={() => setCurrentPage((page) => Math.min(pageCount, page + 1))}>
                    Next
                </button>
            </div>
            <label className="paginationSizeLabel">
                Ideas per page
                <select className="paginationSize" value={pageSize} onChange={(event) => setPageSize(Number(event.target.value))} aria-label="Ideas per page">
                    {PAGE_SIZE_OPTIONS.map((size) => <option key={size} value={size}>{size === 101 ? "All 101" : size}</option>)}
                </select>
            </label>
        </nav>
    );
};

const ArchivedArticle = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);
    const article = useMemo(() => prepareArticle(articleHtml), [articleHtml]);
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get("q") ?? "";
    const requestedPage = Math.max(1, Number.parseInt(searchParams.get("page") ?? "1", 10) || 1);
    const requestedPageSize = Number.parseInt(searchParams.get("perPage") ?? String(IDEAS_PER_PAGE), 10);
    const pageSize = PAGE_SIZE_OPTIONS.includes(requestedPageSize) ? requestedPageSize : IDEAS_PER_PAGE;

    const updateUrl = (updates, options) => {
        setSearchParams((currentParams) => {
            const nextParams = new URLSearchParams(currentParams);
            Object.entries(updates).forEach(([key, value]) => {
                if (value === null || value === "") nextParams.delete(key);
                else nextParams.set(key, String(value));
            });
            return nextParams;
        }, options);
    };

    if (!article) {
        return <article className={styles.page} aria-label={post.title} dangerouslySetInnerHTML={{ __html: articleHtml }} />;
    }

    const filteredIdeas = article.ideas.filter((idea) => idea.searchableText.includes(query.trim().toLowerCase()));
    const pageCount = Math.max(1, Math.ceil(filteredIdeas.length / pageSize));
    const currentPage = Math.min(requestedPage, pageCount);
    const firstIndex = (currentPage - 1) * pageSize;
    const visibleIdeas = filteredIdeas.slice(firstIndex, firstIndex + pageSize);

    const setCurrentPage = (nextPage) => {
        const page = typeof nextPage === "function" ? nextPage(currentPage) : nextPage;
        updateUrl({ page: page <= 1 ? null : page });
    };

    const setPageSize = (size) => {
        updateUrl({ perPage: size === IDEAS_PER_PAGE ? null : size, page: null });
    };

    return (
        <article className={styles.page} aria-label={post.title}>
            <div className={article.className}>
                {article.sections.map((section, index) => (
                    <section className={section.className} key={`${section.className}-${index}`}>
                        {section.isSearch ? (
                            <>
                                <div dangerouslySetInnerHTML={{ __html: section.beforeSearchBox }} />
                                <div className="searchBox">
                                    <svg className="searchIcon" width="1em" height="1em" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                                    <input
                                        type="search"
                                        placeholder="Search by number, title, or keyword..."
                                        aria-label="Search romantic ideas"
                                        value={query}
                                        onChange={(event) => {
                                            updateUrl({ q: event.target.value, page: null }, { replace: true });
                                        }}
                                    />
                                </div>
                                <div dangerouslySetInnerHTML={{ __html: section.afterSearchBox }} />
                                <p className="helperText" aria-live="polite">
                                    {filteredIdeas.length === 0 ? "No ideas match your search" : `Showing ${filteredIdeas.length} of ${article.ideas.length} ideas`}
                                </p>
                                <div dangerouslySetInnerHTML={{ __html: section.afterCount }} />
                            </>
                        ) : section.isIdeas ? (
                            <>
                                <div dangerouslySetInnerHTML={{ __html: section.beforeIdeas }} />
                                {visibleIdeas.length > 0 ? (
                                    <div className="ideasGrid" id="romantic-ideas-list">
                                        {visibleIdeas.map((idea) => (
                                            <article className="ideaCard" key={idea.number}>
                                                <div className="ideaTop"><span className="ideaNumber">Idea #{idea.number}</span></div>
                                                <h3>{idea.title}</h3>
                                                <p dangerouslySetInnerHTML={{ __html: idea.description }} />
                                            </article>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="helperText">Try another word or idea number.</p>
                                )}
                                {filteredIdeas.length > 0 && (
                                    <IdeaPagination
                                        pageCount={pageCount}
                                        currentPage={currentPage}
                                        setCurrentPage={setCurrentPage}
                                        firstIndex={firstIndex}
                                        resultCount={filteredIdeas.length}
                                        pageSize={pageSize}
                                        setPageSize={setPageSize}
                                    />
                                )}
                                <div dangerouslySetInnerHTML={{ __html: section.afterIdeas }} />
                            </>
                        ) : (
                            <div dangerouslySetInnerHTML={{ __html: section.html }} />
                        )}
                    </section>
                ))}
            </div>
        </article>
    );
};

export default ArchivedArticle;
