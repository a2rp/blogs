import post from "../../../data/posts/iso-files-system-images.js";
import styles from "../styles.module.css";

const Blog_iso_files_system_images = () => {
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

export default Blog_iso_files_system_images;
