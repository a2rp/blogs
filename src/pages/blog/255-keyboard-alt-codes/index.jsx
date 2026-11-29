import { useEffect, useRef } from "react";
import post from "../../../data/posts/255-keyboard-alt-codes.js";
import heroImage from "./images/255-keyboard-alt-codes.jpg";
import styles from "../styles.module.css";
import "../archiveStyles.css";

const ArchivedArticle = () => {
    const articleRef = useRef(null);
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    useEffect(() => {
        const article = articleRef.current;
        const searchInput = article?.querySelector('.searchRow input[aria-label="Search Alt codes"]');
        const resetButton = article?.querySelector(".resetBtn");
        const chipRow = article?.querySelector(".chipRow");
        const tableWrap = article?.querySelector(".tableWrap");
        const chips = Array.from(chipRow?.querySelectorAll(".chip") ?? []);
        const rows = Array.from(tableWrap?.querySelectorAll("tbody tr") ?? []);

        if (!article || !searchInput || !resetButton || !chipRow || !tableWrap || !chips.length || !rows.length) {
            return undefined;
        }

        let selectedCategory = "All";
        let currentPage = 1;
        let pageSize = 25;
        const resultCount = document.createElement("p");
        resultCount.className = "altCodeResultCount";
        resultCount.setAttribute("role", "status");
        resultCount.setAttribute("aria-live", "polite");
        chipRow.insertAdjacentElement("afterend", resultCount);

        const pagination = document.createElement("nav");
        pagination.className = "articlePagination";
        pagination.setAttribute("aria-label", "Alt code table pages");
        pagination.innerHTML = `
            <p class="paginationSummary" aria-live="polite"></p>
            <div class="paginationTools">
                <div class="paginationControls">
                    <button class="paginationPrevious" type="button">Previous</button>
                    <div class="paginationPages" role="group" aria-label="Choose a page"></div>
                    <button class="paginationNext" type="button">Next</button>
                </div>
                <label class="paginationSizeLabel">Rows per page
                    <select class="paginationSize" aria-label="Rows per page">
                        <option value="10">10</option>
                        <option value="25" selected>25</option>
                        <option value="50">50</option>
                        <option value="100">100</option>
                    </select>
                </label>
            </div>`;
        tableWrap.insertAdjacentElement("afterend", pagination);
        const previousButton = pagination.querySelector(".paginationPrevious");
        const nextButton = pagination.querySelector(".paginationNext");
        const pagesContainer = pagination.querySelector(".paginationPages");
        const pageSummary = pagination.querySelector(".paginationSummary");
        const pageSizeSelect = pagination.querySelector(".paginationSize");

        const updateResults = () => {
            const query = searchInput.value.trim().toLocaleLowerCase();
            const matchingRows = rows.filter((row) => {
                const rowCategory = row.querySelector(".groupTag")?.textContent.trim() || "";
                const matchesCategory = selectedCategory === "All" || rowCategory === selectedCategory;
                return matchesCategory && (!query || row.textContent.toLocaleLowerCase().includes(query));
            });

            const pageCount = Math.max(1, Math.ceil(matchingRows.length / pageSize));
            currentPage = Math.min(currentPage, pageCount);
            const startIndex = (currentPage - 1) * pageSize;
            const endIndex = Math.min(startIndex + pageSize, matchingRows.length);
            const currentRows = new Set(matchingRows.slice(startIndex, endIndex));

            rows.forEach((row) => {
                row.hidden = !currentRows.has(row);
            });

            resultCount.textContent = `Showing ${matchingRows.length} of ${rows.length} codes`;
            pageSummary.textContent = matchingRows.length
                ? `Showing ${startIndex + 1}–${endIndex} of ${matchingRows.length}`
                : "No matching codes";
            previousButton.disabled = currentPage <= 1;
            nextButton.disabled = currentPage >= pageCount;
            pagesContainer.replaceChildren();

            const pageNumbers = new Set([1, pageCount]);
            for (let page = Math.max(1, currentPage - 2); page <= Math.min(pageCount, currentPage + 2); page += 1) {
                pageNumbers.add(page);
            }

            let previousPageNumber = 0;
            [...pageNumbers].sort((a, b) => a - b).forEach((pageNumber) => {
                if (previousPageNumber && pageNumber - previousPageNumber > 1) {
                    const ellipsis = document.createElement("span");
                    ellipsis.className = "paginationEllipsis";
                    ellipsis.setAttribute("aria-hidden", "true");
                    ellipsis.textContent = "…";
                    pagesContainer.append(ellipsis);
                }

                const pageButton = document.createElement("button");
                pageButton.className = "paginationPageButton";
                pageButton.type = "button";
                pageButton.textContent = String(pageNumber);
                pageButton.setAttribute("aria-label", `Page ${pageNumber}`);
                pageButton.dataset.page = String(pageNumber);
                if (pageNumber === currentPage) {
                    pageButton.classList.add("active");
                    pageButton.setAttribute("aria-current", "page");
                }
                pagesContainer.append(pageButton);
                previousPageNumber = pageNumber;
            });
        };

        chips.forEach((chip) => {
            chip.setAttribute("aria-pressed", String(chip.textContent.trim() === selectedCategory));
        });

        const handleChipClick = (event) => {
            const chip = event.target.closest(".chip");
            if (!chip || !chipRow.contains(chip)) return;

            selectedCategory = chip.textContent.trim();
            currentPage = 1;
            chips.forEach((item) => {
                const isActive = item === chip;
                item.classList.toggle("active", isActive);
                item.setAttribute("aria-pressed", String(isActive));
            });
            updateResults();
        };

        const handleReset = () => {
            searchInput.value = "";
            selectedCategory = "All";
            currentPage = 1;
            chips.forEach((chip) => {
                const isActive = chip.textContent.trim() === selectedCategory;
                chip.classList.toggle("active", isActive);
                chip.setAttribute("aria-pressed", String(isActive));
            });
            updateResults();
            searchInput.focus();
        };

        const copyText = async (text) => {
            if (navigator.clipboard?.writeText && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
                return;
            }

            const temporaryInput = document.createElement("textarea");
            temporaryInput.value = text;
            temporaryInput.setAttribute("readonly", "");
            temporaryInput.style.position = "fixed";
            temporaryInput.style.opacity = "0";
            document.body.append(temporaryInput);
            temporaryInput.select();
            const copied = document.execCommand("copy");
            temporaryInput.remove();
            if (!copied) throw new Error("Clipboard copy was not available.");
        };

        const handleCopy = async (event) => {
            const button = event.target.closest(".copyBtn");
            if (!button || !article.contains(button)) return;

            const row = button.closest("tr");
            const symbol = row?.querySelector(".symbolCell .symbolBox")?.textContent
                ?? (row?.querySelector(".spaceTag") ? " " : "");
            if (!symbol) return;

            try {
                await copyText(symbol);
                button.textContent = "Copied";
                button.setAttribute("aria-label", `Copied ${symbol.trim() || "space"}`);
                window.setTimeout(() => {
                    if (!button.isConnected) return;
                    button.innerHTML = '<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" height="1em" width="1em" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>Copy';
                    button.setAttribute("aria-label", `Copy symbol for ${row.querySelector(".codeCell")?.textContent.trim()}`);
                }, 1400);
            } catch {
                button.textContent = "Copy unavailable";
            }
        };

        const handlePaginationClick = (event) => {
            if (event.target.closest(".paginationPrevious")) {
                currentPage = Math.max(1, currentPage - 1);
            } else if (event.target.closest(".paginationNext")) {
                currentPage += 1;
            } else {
                const pageButton = event.target.closest(".paginationPageButton");
                if (!pageButton) return;
                currentPage = Number(pageButton.dataset.page);
            }
            updateResults();
        };

        const handlePageSizeChange = () => {
            pageSize = Number(pageSizeSelect.value);
            currentPage = 1;
            updateResults();
        };

        const handleSearchInput = () => {
            currentPage = 1;
            updateResults();
        };

        searchInput.addEventListener("input", handleSearchInput);
        chipRow.addEventListener("click", handleChipClick);
        resetButton.addEventListener("click", handleReset);
        article.addEventListener("click", handleCopy);
        pagination.addEventListener("click", handlePaginationClick);
        pageSizeSelect.addEventListener("change", handlePageSizeChange);
        updateResults();

        return () => {
            searchInput.removeEventListener("input", handleSearchInput);
            chipRow.removeEventListener("click", handleChipClick);
            resetButton.removeEventListener("click", handleReset);
            article.removeEventListener("click", handleCopy);
            pagination.removeEventListener("click", handlePaginationClick);
            pageSizeSelect.removeEventListener("change", handlePageSizeChange);
            resultCount.remove();
            pagination.remove();
        };
    }, []);

    return (
        <article
            ref={articleRef}
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default ArchivedArticle;
