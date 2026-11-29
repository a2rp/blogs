import post from "../../../data/posts/stack-vs-heap-memory.js";
import heroImage from "./images/stack-heap.webp";
import styles from "../styles.module.css";

const Blog_stack_vs_heap_memory = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_stack_vs_heap_memory;
