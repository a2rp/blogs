import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import post from "../../../data/posts/1000-most-common-words-in-english.js";
import styles from "../styles.module.css";
import "../archiveStyles.css";

const DEFAULT_PAGE_SIZE = 24;
const PAGE_SIZE_OPTIONS = [24, 48, 96, 1000];
const WORDS_MARKER = "<!--COMMON_WORDS_PAGINATION-->";

const getVisiblePages = (pageCount, currentPage) => {
    if (pageCount <= 7) return Array.from({ length: pageCount }, (_, index) => index + 1);
    if (currentPage <= 4) return [1, 2, 3, 4, 5, "ellipsis", pageCount];
    if (currentPage >= pageCount - 3) return [1, "ellipsis", pageCount - 4, pageCount - 3, pageCount - 2, pageCount - 1, pageCount];
    return [1, "ellipsis", currentPage - 1, currentPage, currentPage + 1, "ellipsis", pageCount];
};

const prepareArticle = (html) => {
    const document = new DOMParser().parseFromString(html, "text/html");
    const wrapper = document.querySelector(".topicWrapper");
    const wordGrid = wrapper?.querySelector(".wordGrid");
    const wordSection = wordGrid?.closest("section");
    const searchInput = wrapper?.querySelector('.searchRow input[aria-label="Search by rank, word, or meaning"]');
    const searchSection = searchInput?.closest("section");

    if (!wrapper || !wordGrid || !wordSection || !searchInput || !searchSection) return null;

    const words = [...wordGrid.querySelectorAll(":scope > .wordCard")].map((card, index) => ({
        rank: Number(card.querySelector(".rankBadge")?.textContent.match(/\d+/)?.[0] ?? index + 1),
        word: card.querySelector(".wordContent h3")?.textContent.trim() ?? "",
        meaning: card.querySelector(".tooltipCard p")?.innerHTML.trim() ?? "",
        meaningText: card.querySelector(".tooltipCard p")?.textContent.toLocaleLowerCase() ?? "",
    }));

    const wordsCopy = wordSection.cloneNode(true);
    wordsCopy.querySelector(".wordGrid").replaceWith(document.createComment("COMMON_WORDS_PAGINATION"));
    const [beforeWords, afterWords] = wordsCopy.innerHTML.split(WORDS_MARKER);

    return {
        className: wrapper.className,
        words,
        sections: [...wrapper.children].map((section) => ({
            className: section.className,
            isWordList: section === wordSection,
            isSearch: section === searchSection,
            html: section === wordSection || section === searchSection ? null : section.innerHTML,
            beforeWords: section === wordSection ? beforeWords : null,
            afterWords: section === wordSection ? afterWords : null,
            searchHeading: section === searchSection ? section.querySelector(".sectionHead")?.outerHTML ?? "" : null,
        })),
    };
};

const WordPagination = ({ pageCount, currentPage, onPageChange, startIndex, resultCount, pageSize, onPageSizeChange }) => (
    <nav className="articlePagination" aria-label="Common words pages">
        <p className="paginationSummary" aria-live="polite">
            Showing {startIndex + 1}–{Math.min(startIndex + pageSize, resultCount)} of {resultCount} words
        </p>
        <div className="paginationTools">
            <div className="paginationControls">
                <button className="paginationPrevious" type="button" disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)}>
                    Previous
                </button>
                <div className="paginationPages" role="group" aria-label="Choose a page">
                    {getVisiblePages(pageCount, currentPage).map((page, index) => page === "ellipsis" ? (
                        <span className="paginationEllipsis" key={`ellipsis-${index}`} aria-hidden="true">…</span>
                    ) : (
                        <button
                            className={page === currentPage ? "active" : ""}
                            type="button"
                            key={page}
                            aria-label={`Go to page ${page}`}
                            aria-current={page === currentPage ? "page" : undefined}
                            onClick={() => onPageChange(page)}
                        >
                            {page}
                        </button>
                    ))}
                </div>
                <button className="paginationNext" type="button" disabled={currentPage === pageCount} onClick={() => onPageChange(currentPage + 1)}>
                    Next
                </button>
            </div>
            <label className="paginationSizeLabel">
                Words per page
                <select className="paginationSize" value={pageSize} onChange={(event) => onPageSizeChange(Number(event.target.value))} aria-label="Words per page">
                    {PAGE_SIZE_OPTIONS.map((size) => <option key={size} value={size}>{size === 1000 ? "All 1,000" : size}</option>)}
                </select>
            </label>
        </div>
    </nav>
);

const ArchivedArticle = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL);
    const article = useMemo(() => prepareArticle(articleHtml), [articleHtml]);
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get("q") ?? "";
    const requestedPage = Math.max(1, Number.parseInt(searchParams.get("page") ?? "1", 10) || 1);
    const requestedPageSize = Number.parseInt(searchParams.get("perPage") ?? String(DEFAULT_PAGE_SIZE), 10);
    const pageSize = PAGE_SIZE_OPTIONS.includes(requestedPageSize) ? requestedPageSize : DEFAULT_PAGE_SIZE;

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

    const searchTerm = query.trim().toLocaleLowerCase();
    const searchTokens = searchTerm.split(/\s+/).filter(Boolean);
    const filteredWords = article.words.filter((word) => {
        if (!searchTokens.length) return true;

        const rankMatches = /^\d+$/.test(searchTerm) && String(word.rank).includes(searchTerm);
        const wordMatches = word.word.toLocaleLowerCase().startsWith(searchTerm);
        const meaningTokens = word.meaningText.match(/[\p{L}\p{N}']+/gu) ?? [];
        const meaningMatches = searchTokens.every((token) => meaningTokens.some((meaningToken) => (
            token.length < 3 ? meaningToken === token : meaningToken.startsWith(token)
        )));

        return rankMatches || wordMatches || meaningMatches;
    });
    const pageCount = Math.max(1, Math.ceil(filteredWords.length / pageSize));
    const currentPage = Math.min(requestedPage, pageCount);
    const startIndex = (currentPage - 1) * pageSize;
    const visibleWords = filteredWords.slice(startIndex, startIndex + pageSize);

    return (
        <article className={styles.page} aria-label={post.title}>
            <div className={article.className}>
                {article.sections.map((section, sectionIndex) => (
                    <section className={section.className} key={`${section.className}-${sectionIndex}`}>
                        {section.isSearch ? (
                            <>
                                <div dangerouslySetInnerHTML={{ __html: section.searchHeading }} />
                                <div className="searchRow">
                                    <div className="searchBox">
                                        <svg className="searchIcon" width="1em" height="1em" stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                                        <input
                                            type="search"
                                            placeholder="Search by rank, word, or meaning..."
                                            aria-label="Search by rank, word, or meaning"
                                            value={query}
                                            onChange={(event) => updateUrl({ q: event.target.value, page: null }, { replace: true })}
                                        />
                                    </div>
                                    <button className="clearBtn" type="button" onClick={() => updateUrl({ q: null, page: null }, { replace: true })}>Reset</button>
                                </div>
                                <p className="helperText" aria-live="polite">
                                    {filteredWords.length === 0 ? "No words match your search" : `Showing ${filteredWords.length} of ${article.words.length} words`}
                                </p>
                            </>
                        ) : section.isWordList ? (
                            <>
                                <div dangerouslySetInnerHTML={{ __html: section.beforeWords }} />
                                {visibleWords.length ? (
                                    <div className="wordGrid" id="ranked-word-list">
                                        {visibleWords.map((word) => (
                                            <article className="wordCard" key={word.rank} tabIndex="0">
                                                <div className="rankBadge" aria-label={`Rank ${word.rank}`}>#{word.rank}</div>
                                                <div className="wordContent">
                                                    <h3>{word.word}</h3>
                                                    <p className="wordHint">Hover or focus to view meaning</p>
                                                </div>
                                                <div className="tooltipCard">
                                                    <div className="tooltipHead"><strong>{word.word}</strong><span>Rank #{word.rank}</span></div>
                                                    <p dangerouslySetInnerHTML={{ __html: word.meaning }} />
                                                </div>
                                            </article>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="emptyState">No words match this search. Try another word or rank.</p>
                                )}
                                {filteredWords.length > 0 && (
                                    <WordPagination
                                        pageCount={pageCount}
                                        currentPage={currentPage}
                                        onPageChange={(page) => updateUrl({ page: page <= 1 ? null : page })}
                                        startIndex={startIndex}
                                        resultCount={filteredWords.length}
                                        pageSize={pageSize}
                                        onPageSizeChange={(size) => updateUrl({ perPage: size === DEFAULT_PAGE_SIZE ? null : size, page: null })}
                                    />
                                )}
                                <div dangerouslySetInnerHTML={{ __html: section.afterWords }} />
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
