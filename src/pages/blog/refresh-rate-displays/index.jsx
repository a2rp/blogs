import post from "../../../data/posts/refresh-rate-displays.js";
import heroImage from "./images/refresh-rate.webp";
import styles from "../styles.module.css";

const Blog_refresh_rate_displays = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_refresh_rate_displays;
