import post from "../../../data/posts/system-restore.js";
import heroImage from "./images/system-restore.webp";
import styles from "../styles.module.css";

const Blog_system_restore = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_system_restore;
