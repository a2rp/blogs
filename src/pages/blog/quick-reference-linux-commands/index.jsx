import { useEffect, useMemo, useRef, useState } from "react";
import post from "../../../data/posts/quick-reference-linux-commands.js";
import styles from "../styles.module.css";
import "../archiveStyles.css";

const ArchivedArticle = () => {
    const articleRef = useRef(null);
    const [query, setQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL);
    const articleMarkup = useMemo(() => ({ __html: articleHtml }), [articleHtml]);

    useEffect(() => {
        const article = articleRef.current;
        const chipRow = article?.querySelector(".chipRow");
        const searchInput = article?.querySelector('.searchRow input[aria-label="Search Linux commands"]');
        const cards = [...(article?.querySelectorAll(".commandGrid .commandCard") ?? [])];
        const chips = [...(chipRow?.querySelectorAll(".chip") ?? [])];

        if (!article || !chipRow || !searchInput || !cards.length || !chips.length) return undefined;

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
            const searchTerm = query.trim().toLocaleLowerCase();
            let visibleCount = 0;

            cards.forEach((card) => {
                const category = card.querySelector(".categoryTag")?.textContent.trim() ?? "";
                const matchesCategory = selectedCategory === "All" || category === selectedCategory;
                const matchesQuery = !searchTerm || card.textContent.toLocaleLowerCase().includes(searchTerm);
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

        chips.forEach((chip) => {
            const isActive = chip.textContent.trim() === selectedCategory;
            chip.classList.toggle("active", isActive);
            chip.setAttribute("aria-pressed", String(isActive));
        });
        updateResults();

        return () => {
            resultCount.remove();
        };
    }, [query, selectedCategory]);

    const handleInput = (event) => {
        if (event.target.matches('.searchRow input[aria-label="Search Linux commands"]')) {
            setQuery(event.target.value);
        }
    };

    const handleClick = (event) => {
        const chip = event.target.closest(".chip");
        const chipRow = articleRef.current?.querySelector(".chipRow");
        if (chip && chipRow?.contains(chip)) setSelectedCategory(chip.textContent.trim());
    };

    return (
        <article
            ref={articleRef}
            className={styles.page}
            aria-label={post.title}
            onInput={handleInput}
            onClick={handleClick}
            dangerouslySetInnerHTML={articleMarkup}
        />
    );
};

export default ArchivedArticle;
