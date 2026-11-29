import { useMemo, useState } from "react";
import post from "../../../data/posts/101-romantic-ideas.js";
import styles from "../styles.module.css";
import "../archiveStyles.css";

const IDEAS_PER_PAGE = 12;
const PAGINATION_MARKER = "<!--ROMANTIC_IDEAS_PAGINATION-->";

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
    const ideaGrid = topicWrapper?.querySelector(".ideaGrid");
    const ideaSection = ideaGrid?.closest("section");

    if (!topicWrapper || !ideaGrid || !ideaSection) return null;

    const ideas = [...ideaGrid.querySelectorAll(":scope > .ideaCard")].map((card, index) => ({
        number: Number(card.querySelector(".ideaNumber")?.textContent.match(/\d+/)?.[0] ?? index + 1),
        title: card.querySelector("h3")?.textContent.trim() ?? `Idea ${index + 1}`,
        description: card.querySelector("p")?.innerHTML.trim() ?? "",
    }));

    const sectionCopy = ideaSection.cloneNode(true);
    sectionCopy.querySelector(".ideaGrid").replaceWith(document.createComment("ROMANTIC_IDEAS_PAGINATION"));
    const [beforeIdeas, afterIdeas] = sectionCopy.innerHTML.split(PAGINATION_MARKER);

    return {
        className: topicWrapper.className,
        ideas,
        sections: [...topicWrapper.children].map((section) => ({
            className: section.className,
            isIdeas: section === ideaSection,
            html: section === ideaSection ? null : section.innerHTML,
            beforeIdeas: section === ideaSection ? beforeIdeas : null,
            afterIdeas: section === ideaSection ? afterIdeas : null,
        })),
    };
};

const RomanticIdeas = ({ ideas }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const pageCount = Math.ceil(ideas.length / IDEAS_PER_PAGE);
    const firstIndex = (currentPage - 1) * IDEAS_PER_PAGE;
    const visibleIdeas = ideas.slice(firstIndex, firstIndex + IDEAS_PER_PAGE);
    const visiblePages = getVisiblePages(pageCount, currentPage);

    return (
        <>
            <div className="ideaGrid" id="romantic-ideas-list">
                {visibleIdeas.map((idea) => (
                    <article className="ideaCard" key={idea.number}>
                        <div className="ideaTop">
                            <span className="ideaNumber">Idea #{idea.number}</span>
                        </div>
                        <h3>{idea.title}</h3>
                        <p dangerouslySetInnerHTML={{ __html: idea.description }} />
                    </article>
                ))}
            </div>

            {pageCount > 1 && (
                <nav className="articlePagination" aria-label="Romantic ideas pages">
                    <p className="paginationSummary" aria-live="polite">
                        Showing {firstIndex + 1}–{Math.min(firstIndex + IDEAS_PER_PAGE, ideas.length)} of {ideas.length} ideas
                    </p>
                    <div className="paginationControls">
                        <button
                            className="paginationPrevious"
                            type="button"
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                        >
                            Previous
                        </button>
                        <div className="paginationPages" aria-label="Choose a page">
                        {visiblePages.map((page, index) => page === "ellipsis" ? (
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
                        <button
                            className="paginationNext"
                            type="button"
                            disabled={currentPage === pageCount}
                            onClick={() => setCurrentPage((page) => Math.min(pageCount, page + 1))}
                        >
                            Next
                        </button>
                    </div>
                </nav>
            )}
        </>
    );
};

const ArchivedArticle = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL);
    const article = useMemo(() => prepareArticle(articleHtml), [articleHtml]);

    if (!article) {
        return <article className={styles.page} aria-label={post.title} dangerouslySetInnerHTML={{ __html: articleHtml }} />;
    }

    return (
        <article className={styles.page} aria-label={post.title}>
            <div className={article.className}>
                {article.sections.map((section, index) => (
                    <section className={section.className} key={`${section.className}-${index}`}>
                        {section.isIdeas ? (
                            <>
                                <div dangerouslySetInnerHTML={{ __html: section.beforeIdeas }} />
                                <RomanticIdeas ideas={article.ideas} />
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
