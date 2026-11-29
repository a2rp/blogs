import post from "../../../data/posts/bootloaders-and-startup.js";
import heroImage from "./images/bootloaders.webp";
import styles from "../styles.module.css";

const Blog_bootloaders_and_startup = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_bootloaders_and_startup;
