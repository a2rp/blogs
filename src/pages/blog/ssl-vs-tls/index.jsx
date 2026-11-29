import post from "../../../data/posts/ssl-vs-tls.js";
import heroImage from "./images/ssl-tls.webp";
import styles from "../styles.module.css";

const Blog_ssl_vs_tls = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_ssl_vs_tls;
