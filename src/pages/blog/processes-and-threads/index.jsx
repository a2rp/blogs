import post from "../../../data/posts/processes-and-threads.js";
import heroImage from "./images/processes-threads.webp";
import styles from "../styles.module.css";

const Blog_processes_and_threads = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_processes_and_threads;
