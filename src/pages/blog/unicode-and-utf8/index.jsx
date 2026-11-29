import post from "../../../data/posts/unicode-and-utf8.js";
import heroImage from "./images/unicode.webp";
import styles from "../styles.module.css";

const Blog_unicode_and_utf8 = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_unicode_and_utf8;
