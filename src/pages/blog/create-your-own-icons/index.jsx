import post from "../../../data/posts/create-your-own-icons.js";
import heroImage from "./images/create-your-own-icons.jpg";
import styles from "../styles.module.css";
import "../archiveStyles.css";

const ArchivedArticle = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);
    return <article className={styles.page} aria-label={post.title} dangerouslySetInnerHTML={{ __html: articleHtml }} />;
};

export default ArchivedArticle;
