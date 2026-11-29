import post from "../../../data/posts/list-of-all-short-forms-and-full-form-of-the-abbreviations.js";
import heroImage from "./images/list-of-all-short-forms-and-full-form-of-the-abbreviations.jpg";
import styles from "../styles.module.css";
import "../archiveStyles.css";

const ArchivedArticle = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);
    return <article className={styles.page} aria-label={post.title} dangerouslySetInnerHTML={{ __html: articleHtml }} />;
};

export default ArchivedArticle;
