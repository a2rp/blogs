import post from "../../../data/posts/quick-format-vs-full-format.js";
import heroImage from "./images/quick-format.webp";
import styles from "../styles.module.css";

const Blog_quick_format_vs_full_format = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_quick_format_vs_full_format;
