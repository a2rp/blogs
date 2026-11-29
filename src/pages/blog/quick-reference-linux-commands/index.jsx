import { useEffect, useRef } from "react";
import post from "../../../data/posts/quick-reference-linux-commands.js";
import styles from "../styles.module.css";
import "../archiveStyles.css";

const ArchivedArticle = () => {
    const articleRef = useRef(null);
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL);

    useEffect(() => {
        const article = articleRef.current;
        const chipRow = article?.querySelector(".chipRow");
        const searchInput = article?.querySelector('.searchRow input[aria-label="Search Linux commands"]');
        const cards = [...(article?.querySelectorAll(".commandGrid .commandCard") ?? [])];
        const chips = [...(chipRow?.querySelectorAll(".chip") ?? [])];

        if (!article || !chipRow || !searchInput || !cards.length || !chips.length) return undefined;

        let selectedCategory = "All";
        const resultCount = document.createElement("p");
        resultCount.className = "altCodeResultCount";
        resultCount.setAttribute("role", "status");
        resultCount.setAttribute("aria-live", "polite");
        chipRow.insertAdjacentElement("afterend", resultCount);

        const matchingCountCard = [...article.querySelectorAll(".heroMeta .metaCard")].find((card) =>
            card.textContent.includes("Commands matching current filters"),
        );
        const matchingCount = matchingCountCard?.querySelector("strong");

        const updateResults = () => {
            const query = searchInput.value.trim().toLocaleLowerCase();
            let visibleCount = 0;

            cards.forEach((card) => {
                const category = card.querySelector(".categoryTag")?.textContent.trim() ?? "";
                const matchesCategory = selectedCategory === "All" || category === selectedCategory;
                const matchesQuery = !query || card.textContent.toLocaleLowerCase().includes(query);
                const isVisible = matchesCategory && matchesQuery;

                card.hidden = !isVisible;
                if (!isVisible) card.style.display = "none";
                else card.style.removeProperty("display");
                if (isVisible) visibleCount += 1;
            });

            resultCount.textContent = visibleCount
                ? `Showing ${visibleCount} of ${cards.length} commands`
                : "No commands match these filters. Try another search or choose All.";
            if (matchingCount) matchingCount.textContent = String(visibleCount);
        };

        const handleChipClick = (event) => {
            const clickedChip = event.target.closest(".chip");
            if (!clickedChip || !chipRow.contains(clickedChip)) return;

            selectedCategory = clickedChip.textContent.trim();
            chips.forEach((chip) => {
                const isActive = chip === clickedChip;
                chip.classList.toggle("active", isActive);
                chip.setAttribute("aria-pressed", String(isActive));
            });
            updateResults();
        };

        chips.forEach((chip) => chip.setAttribute("aria-pressed", String(chip.textContent.trim() === selectedCategory)));
        chipRow.addEventListener("click", handleChipClick);
        searchInput.addEventListener("input", updateResults);
        updateResults();

        return () => {
            chipRow.removeEventListener("click", handleChipClick);
            searchInput.removeEventListener("input", updateResults);
            resultCount.remove();
        };
    }, []);

    return <article ref={articleRef} className={styles.page} aria-label={post.title} dangerouslySetInnerHTML={{ __html: articleHtml }} />;
};

export default ArchivedArticle;
