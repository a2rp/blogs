import post from "../../../data/posts/open-source-software.js";
import heroImage from "./images/open-source.webp";
import styles from "../styles.module.css";

const Blog_open_source_software = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_open_source_software;
