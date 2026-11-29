import { useMemo } from "react";
import post from "../../../data/posts/5000-collegiate-words-with-brief-definitions.js";
import GlossaryBrowser from "../../../components/glossaryBrowser/index.jsx";
import styles from "../styles.module.css";
import "../archiveStyles.css";

const prepareGlossaryArticle = (articleHtml) => {
    const document = new DOMParser().parseFromString(articleHtml, "text/html");
    const controlsSection = document.querySelector(".searchRow")?.closest("section");
    const glossarySection = [...document.querySelectorAll(".topicWrapper > section")].find((section) =>
        section.querySelector(".groupStack .wordGrid .wordCard"),
    );

    if (!controlsSection || !glossarySection) return null;

    const words = [...glossarySection.querySelectorAll(".wordCard")]
        .map((card) => ({
            word: card.querySelector(".wordTop h4")?.textContent.trim() ?? "",
            partOfSpeech: card.querySelector(".partTag")?.textContent.trim() ?? "",
            definition: card.querySelector("p")?.textContent.trim() ?? "",
        }))
        .filter((entry) => entry.word && entry.definition);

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
        words,
    };
};

const ArchivedArticle = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL);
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
