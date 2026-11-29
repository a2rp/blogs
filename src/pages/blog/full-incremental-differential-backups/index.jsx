import post from "../../../data/posts/full-incremental-differential-backups.js";
import heroImage from "./images/backups.webp";
import styles from "../styles.module.css";

const Blog_full_incremental_differential_backups = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_full_incremental_differential_backups;
