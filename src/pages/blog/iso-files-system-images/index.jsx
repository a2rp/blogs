import post from "../../../data/posts/iso-files-system-images.js";
import heroImage from "./images/iso-files.webp";
import styles from "../styles.module.css";

const Blog_iso_files_system_images = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_iso_files_system_images;
