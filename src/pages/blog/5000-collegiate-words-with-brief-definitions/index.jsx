import { useMemo } from "react";
import post from "../../../data/posts/5000-collegiate-words-with-brief-definitions.js";
import heroImage from "./images/5000-collegiate-words-with-brief-definitions.jpg";
import GlossaryBrowser from "../../../components/glossaryBrowser/index.jsx";
import collegiateWords from "./words.js";
import styles from "../styles.module.css";
import "../archiveStyles.css";

const prepareGlossaryArticle = (articleHtml) => {
    const document = new DOMParser().parseFromString(articleHtml, "text/html");
    const controlsSection = document.querySelector(".searchRow")?.closest("section");
    const glossarySection = [...document.querySelectorAll(".topicWrapper > section")].find((section) =>
        section.querySelector(".groupStack .wordGrid .wordCard"),
    );

    if (!controlsSection || !glossarySection) return null;

    const entriesCountCard = [...document.querySelectorAll(".statsRow .statCard")].find((card) =>
        card.textContent.includes("Entries currently added here"),
    );
    if (entriesCountCard) {
        entriesCountCard.querySelector("strong").textContent = collegiateWords.length.toLocaleString();
        entriesCountCard.querySelector("span:not(.statIcon)").textContent = "Entries in this glossary";
    }

    const matchingCountCard = [...document.querySelectorAll(".statsRow .statCard")].find((card) =>
        card.textContent.includes("Entries matching current filters"),
    );
    matchingCountCard?.remove();

    const internalEditorNote = [...document.querySelectorAll(".topicWrapper > section")].find((section) =>
        section.querySelector("h2")?.textContent.trim() === "How to complete the full archive version",
    );
    internalEditorNote?.remove();

    controlsSection.remove();
    glossarySection.remove();

    return {
        html: document.body.innerHTML,
        words: collegiateWords,
    };
};

const ArchivedArticle = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);
    const preparedArticle = useMemo(() => prepareGlossaryArticle(articleHtml), [articleHtml]);

    if (!preparedArticle) {
        return <article className={styles.page} aria-label={post.title} dangerouslySetInnerHTML={{ __html: articleHtml }} />;
    }

    return (
        <article className={styles.page} aria-label={post.title}>
            <div dangerouslySetInnerHTML={{ __html: preparedArticle.html }} />
            <GlossaryBrowser words={preparedArticle.words} />
        </article>
    );
};

export default ArchivedArticle;
