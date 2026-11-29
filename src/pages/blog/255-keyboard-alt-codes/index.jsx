import { useEffect, useRef } from "react";
import post from "../../../data/posts/255-keyboard-alt-codes.js";
import styles from "../styles.module.css";
import "../archiveStyles.css";

const ArchivedArticle = () => {
    const articleRef = useRef(null);
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL);

    useEffect(() => {
        const article = articleRef.current;
        const searchInput = article?.querySelector('.searchRow input[aria-label="Search Alt codes"]');
        const resetButton = article?.querySelector(".resetBtn");
        const chipRow = article?.querySelector(".chipRow");
        const chips = Array.from(chipRow?.querySelectorAll(".chip") ?? []);
        const rows = Array.from(article?.querySelectorAll(".tableWrap tbody tr") ?? []);

        if (!article || !searchInput || !resetButton || !chipRow || !chips.length || !rows.length) {
            return undefined;
        }

        let selectedCategory = "All";
        const resultCount = document.createElement("p");
        resultCount.className = "altCodeResultCount";
        resultCount.setAttribute("role", "status");
        resultCount.setAttribute("aria-live", "polite");
        chipRow.insertAdjacentElement("afterend", resultCount);

        const updateResults = () => {
            const query = searchInput.value.trim().toLocaleLowerCase();
            let visibleCount = 0;

            rows.forEach((row) => {
                const rowCategory = row.querySelector(".groupTag")?.textContent.trim() || "";
                const matchesCategory = selectedCategory === "All" || rowCategory === selectedCategory;
                const matchesSearch = !query || row.textContent.toLocaleLowerCase().includes(query);
                row.hidden = !(matchesCategory && matchesSearch);
                if (!row.hidden) visibleCount += 1;
            });

            resultCount.textContent = `Showing ${visibleCount} of ${rows.length} codes`;
        };

        chips.forEach((chip) => {
            chip.setAttribute("aria-pressed", String(chip.textContent.trim() === selectedCategory));
        });

        const handleChipClick = (event) => {
            const chip = event.target.closest(".chip");
            if (!chip || !chipRow.contains(chip)) return;

            selectedCategory = chip.textContent.trim();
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

        searchInput.addEventListener("input", updateResults);
        chipRow.addEventListener("click", handleChipClick);
        resetButton.addEventListener("click", handleReset);
        article.addEventListener("click", handleCopy);
        updateResults();

        return () => {
            searchInput.removeEventListener("input", updateResults);
            chipRow.removeEventListener("click", handleChipClick);
            resetButton.removeEventListener("click", handleReset);
            article.removeEventListener("click", handleCopy);
            resultCount.remove();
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
