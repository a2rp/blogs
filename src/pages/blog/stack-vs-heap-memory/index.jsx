import post from "../../../data/posts/stack-vs-heap-memory.js";
import styles from "../styles.module.css";

const Blog_stack_vs_heap_memory = () => {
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

export default Blog_stack_vs_heap_memory;
