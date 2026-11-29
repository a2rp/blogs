import post from "../../../data/posts/ram-vs-storage-why-computers-need-both.js";
import heroImage from "./images/ram-storage.webp";
import styles from "../styles.module.css";

const Blog_ram_vs_storage_why_computers_need_both = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_ram_vs_storage_why_computers_need_both;
