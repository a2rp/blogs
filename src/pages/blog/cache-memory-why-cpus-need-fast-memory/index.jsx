import post from "../../../data/posts/cache-memory-why-cpus-need-fast-memory.js";
import heroImage from "./images/cache-memory.webp";
import styles from "../styles.module.css";

const Blog_cache_memory_why_cpus_need_fast_memory = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_cache_memory_why_cpus_need_fast_memory;
