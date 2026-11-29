import { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import styles from "./styles.module.css";

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
const DEFAULT_PAGE_SIZE = 25;
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const getPageTokens = (currentPage, pageCount) => {
    if (pageCount <= 7) return Array.from({ length: pageCount }, (_, index) => index + 1);

    const pages = new Set([1, pageCount, currentPage - 1, currentPage, currentPage + 1]);
    const sortedPages = [...pages].filter((page) => page > 0 && page <= pageCount).sort((a, b) => a - b);

    return sortedPages.flatMap((page, index) => {
        const previousPage = sortedPages[index - 1];
        return [
            ...(previousPage && page - previousPage > 1 ? [`ellipsis-${previousPage}`] : []),
            page,
        ];
    });
};

const SearchIcon = () => (
    <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m16 16 4 4" />
    </svg>
);

const GlossaryBrowser = ({ words }) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get("q") ?? "";
    const requestedLetter = (searchParams.get("letter") ?? "All").toUpperCase();
    const activeLetter = requestedLetter === "ALL" ? "All" : ALPHABET.includes(requestedLetter) ? requestedLetter : "All";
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

    const availableLetters = useMemo(
        () => new Set(words.map(({ word }) => word.charAt(0).toUpperCase())),
        [words],
    );

    const filteredWords = useMemo(() => {
        const searchTerm = query.trim().toLocaleLowerCase();

        return words.filter(({ word, definition, partOfSpeech }) => {
            const matchesLetter = activeLetter === "All" || word.toUpperCase().startsWith(activeLetter);
            const searchableText = `${word} ${definition} ${partOfSpeech}`.toLocaleLowerCase();
            return matchesLetter && (!searchTerm || searchableText.includes(searchTerm));
        });
    }, [activeLetter, query, words]);

    const pageCount = Math.max(1, Math.ceil(filteredWords.length / pageSize));
    const currentPage = Math.min(requestedPage, pageCount);
    const visibleWords = filteredWords.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    const firstVisible = filteredWords.length ? (currentPage - 1) * pageSize + 1 : 0;
    const lastVisible = Math.min(currentPage * pageSize, filteredWords.length);
    const groupedWords = visibleWords.reduce((groups, entry) => {
        const letter = entry.word.charAt(0).toUpperCase();
        groups.set(letter, [...(groups.get(letter) ?? []), entry]);
        return groups;
    }, new Map());

    useEffect(() => {
        const urlPage = searchParams.get("page");
        const normalizedPage = currentPage > 1 ? String(currentPage) : null;
        const urlPageSize = searchParams.get("perPage");
        const normalizedPageSize = pageSize !== DEFAULT_PAGE_SIZE ? String(pageSize) : null;
        if (urlPage === normalizedPage && urlPageSize === normalizedPageSize) return;

        setSearchParams((currentParams) => {
            const nextParams = new URLSearchParams(currentParams);
            if (normalizedPage) nextParams.set("page", normalizedPage);
            else nextParams.delete("page");
            if (normalizedPageSize) nextParams.set("perPage", normalizedPageSize);
            else nextParams.delete("perPage");
            return nextParams;
        }, { replace: true });
    }, [currentPage, pageSize, searchParams, setSearchParams]);

    const resetFilters = () => {
        updateUrl({ q: null, letter: null, page: null, perPage: null }, { replace: true });
    };

    const updateSearch = (event) => {
        updateUrl({ q: event.target.value, page: null }, { replace: true });
    };

    const selectLetter = (letter) => {
        updateUrl({ letter: letter === "All" ? null : letter, page: null });
    };

    const changePageSize = (event) => {
        const size = Number(event.target.value);
        updateUrl({ perPage: size === DEFAULT_PAGE_SIZE ? null : size, page: null });
    };

    return (
        <>
            <section className={`${styles.panel} sc-hLiVSx jpsBiI`} aria-labelledby="glossary-controls-title">
                <div className="sectionHead">
                    <span className="iconWrap" aria-hidden="true"><SearchIcon /></span>
                    <h2 id="glossary-controls-title">Explore the glossary</h2>
                </div>

                <div className={styles.searchRow}>
                    <label className={styles.searchBox}>
                        <SearchIcon />
                        <span className={styles.visuallyHidden}>Search words and definitions</span>
                        <input
                            type="search"
                            value={query}
                            onChange={updateSearch}
                            placeholder="Search by word or definition..."
                        />
                    </label>
                    <button className={styles.resetButton} type="button" onClick={resetFilters}>
                        Reset filters
                    </button>
                </div>

                <div className={styles.alphabetRow} aria-label="Filter by first letter">
                    <button
                        type="button"
                        className={`${styles.letterButton} ${activeLetter === "All" ? styles.active : ""}`}
                        aria-pressed={activeLetter === "All"}
                        onClick={() => selectLetter("All")}
                    >
                        All
                    </button>
                    {ALPHABET.split("").map((letter) => {
                        const isAvailable = availableLetters.has(letter);
                        return (
                            <button
                                key={letter}
                                type="button"
                                className={`${styles.letterButton} ${activeLetter === letter ? styles.active : ""}`}
                                aria-pressed={activeLetter === letter}
                                disabled={!isAvailable}
                                onClick={() => selectLetter(letter)}
                            >
                                {letter}
                            </button>
                        );
                    })}
                </div>
            </section>

            <section className={`${styles.panel} sc-eTTVfI exOaoA`} aria-labelledby="glossary-results-title">
                <div className={styles.resultsHeading}>
                    <div className="sectionHead">
                        <span className="iconWrap" aria-hidden="true">
                            <svg viewBox="0 0 24 24"><path d="M4 5h16l-6.5 7.5V19l-3 1v-7.5L4 5Z" /></svg>
                        </span>
                        <h2 id="glossary-results-title">Glossary view</h2>
                    </div>
                    <label className={styles.pageSizeLabel}>
                        <span>Words per page</span>
                        <select value={pageSize} onChange={changePageSize}>
                            {PAGE_SIZE_OPTIONS.map((size) => <option key={size} value={size}>{size}</option>)}
                        </select>
                    </label>
                </div>

                <p className={styles.resultSummary} aria-live="polite">
                    {filteredWords.length
                        ? `Showing ${firstVisible}–${lastVisible} of ${filteredWords.length} matching words`
                        : "No words match these filters. Try another search or reset the filters."}
                </p>

                {filteredWords.length > 0 && (
                    <div className="groupStack">
                        {[...groupedWords.entries()].map(([letter, entries]) => (
                            <section className="letterSection" key={letter} aria-label={`Words starting with ${letter}`}>
                                <div className="letterHeader">
                                    <span className="letterBadge">{letter}</span>
                                    <h3>Words starting with {letter}</h3>
                                </div>
                                <div className="wordGrid">
                                    {entries.map((entry) => (
                                        <article className="wordCard" key={`${entry.word}-${entry.partOfSpeech}`}>
                                            <div className="wordTop">
                                                <h4>{entry.word}</h4>
                                                {entry.partOfSpeech && <span className="partTag">{entry.partOfSpeech}</span>}
                                            </div>
                                            <p>{entry.definition}</p>
                                        </article>
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>
                )}

                {pageCount > 1 && (
                    <nav className={styles.pagination} aria-label="Glossary pages">
                        <button type="button" onClick={() => updateUrl({ page: currentPage - 1 <= 1 ? null : currentPage - 1 })} disabled={currentPage === 1}>
                            Previous
                        </button>
                        <div className={styles.pageNumbers}>
                            {getPageTokens(currentPage, pageCount).map((token) => (
                                typeof token === "number" ? (
                                    <button
                                        key={token}
                                        type="button"
                                        className={token === currentPage ? styles.active : ""}
                                        aria-current={token === currentPage ? "page" : undefined}
                                        aria-label={`Page ${token}`}
                                        onClick={() => updateUrl({ page: token === 1 ? null : token })}
                                    >
                                        {token}
                                    </button>
                                ) : <span key={token} className={styles.ellipsis} aria-hidden="true">…</span>
                            ))}
                        </div>
                        <button type="button" onClick={() => updateUrl({ page: currentPage + 1 })} disabled={currentPage === pageCount}>
                            Next
                        </button>
                    </nav>
                )}
            </section>

            <p className={styles.archiveNote}>
                This archive currently includes {words.length.toLocaleString()} entries from the original 5,000-word list.
            </p>
        </>
    );
};

export default GlossaryBrowser;
