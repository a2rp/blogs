import post from "../../../data/posts/thermal-throttling.js";
import styles from "../styles.module.css";

const Blog_thermal_throttling = () => {
    const articleHtml = post.contentHtml.replaceAll(
        "{{BASE_URL}}",
        import.meta.env.BASE_URL,
    );

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_thermal_throttling;
