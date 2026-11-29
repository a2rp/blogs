import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import post from "../../../data/posts/quick-reference-linux-commands.js";
import heroImage from "./images/quick-reference-linux-commands.jpg";
import styles from "../styles.module.css";
import "../archiveStyles.css";

const categories = ["All", "System", "Scheduling", "Power", "Processes", "Mail", "Users", "Privileges", "Monitoring"];

const ArchivedArticle = () => {
    const articleRef = useRef(null);
    const [query, setQuery] = useState("");
    const [searchParams, setSearchParams] = useSearchParams();
    const categoryParam = searchParams.get("category");
    const selectedCategory = categories.find((category) => category.toLowerCase() === categoryParam?.toLowerCase()) ?? "All";
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);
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
        if (!chip || !chipRow?.contains(chip)) return;

        const category = categories.find((item) => item.toLowerCase() === chip.textContent.trim().toLowerCase());
        if (!category) return;

        setSearchParams((currentParams) => {
            const nextParams = new URLSearchParams(currentParams);
            if (category === "All") nextParams.delete("category");
            else nextParams.set("category", category.toLowerCase());
            return nextParams;
        });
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
