import post from "../../../data/posts/unicode-and-utf8.js";
import styles from "../styles.module.css";

const Blog_unicode_and_utf8 = () => {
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

export default Blog_unicode_and_utf8;
