import post from "../../../data/posts/encryption-vs-hashing.js";
import styles from "../styles.module.css";

const Blog_encryption_vs_hashing = () => {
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

export default Blog_encryption_vs_hashing;
