import { useEffect, useRef } from "react";
import post from "../../../data/posts/basic-computer-terminology.js";
import heroImage from "./images/basic-computer-terminology.jpg";
import styles from "../styles.module.css";
import "../archiveStyles.css";

const ArchivedArticle = () => {
    const articleRef = useRef(null);
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    useEffect(() => {
        const article = articleRef.current;
        const alphabetRow = article?.querySelector(".alphabetRow");
        const termCards = [...(article?.querySelectorAll(".termCard") ?? [])];
        if (!article || !alphabetRow || !termCards.length) return undefined;

        let pulseTimer;
        let pulseFrame;
        let allButton = alphabetRow.querySelector('.alphaChip[data-letter="all"]');

        if (!allButton) {
            allButton = document.createElement("button");
            allButton.type = "button";
            allButton.className = "alphaChip";
            allButton.dataset.letter = "all";
            allButton.textContent = "All";
            allButton.setAttribute("aria-label", "Show all glossary terms");
            allButton.title = "Jump to the complete glossary";
            alphabetRow.prepend(allButton);
        }

        const buttons = [...alphabetRow.querySelectorAll(".alphaChip")];
        buttons.forEach((button) => {
            const isAll = button === allButton;
            button.setAttribute("aria-pressed", String(isAll));
            if (isAll) button.classList.add("active");
        });

        const handleAlphabetClick = (event) => {
            const button = event.target.closest(".alphaChip");
            if (!button || !alphabetRow.contains(button)) return;

            const letter = button === allButton ? "all" : button.textContent.trim().toLocaleLowerCase();
            const target = letter === "all"
                ? termCards[0]
                : termCards.find((card) => card.querySelector("h3")?.textContent.trim().toLocaleLowerCase().startsWith(letter));

            buttons.forEach((item) => {
                const isActive = item === button;
                item.classList.toggle("active", isActive);
                item.setAttribute("aria-pressed", String(isActive));
            });

            if (!target) return;
            target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
            window.clearTimeout(pulseTimer);
            window.cancelAnimationFrame(pulseFrame);
            target.classList.remove("termPulse");
            pulseFrame = window.requestAnimationFrame(() => target.classList.add("termPulse"));
            pulseTimer = window.setTimeout(() => target.classList.remove("termPulse"), 950);
        };

        alphabetRow.addEventListener("click", handleAlphabetClick);
        return () => {
            alphabetRow.removeEventListener("click", handleAlphabetClick);
            window.clearTimeout(pulseTimer);
            window.cancelAnimationFrame(pulseFrame);
        };
    }, []);

    return <article ref={articleRef} className={styles.page} aria-label={post.title} dangerouslySetInnerHTML={{ __html: articleHtml }} />;
};

export default ArchivedArticle;
