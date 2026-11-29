import post from "../../../data/posts/windows-xp-services-configuration-turn-off-disable-unnecessary-services-to-optimize-performance.js";
import heroImage from "./images/windows-xp-services-configuration-turn-off-disable-unnecessary-services-to-optimize-performance.jpg";
import styles from "../styles.module.css";
import "../archiveStyles.css";

const ArchivedArticle = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);
    return <article className={styles.page} aria-label={post.title} dangerouslySetInnerHTML={{ __html: articleHtml }} />;
};

export default ArchivedArticle;
