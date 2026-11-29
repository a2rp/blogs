import post from "../../../data/posts/fat32-ntfs-exfat-understanding-file-systems.js";
import heroImage from "./images/file-systems.webp";
import styles from "../styles.module.css";

const Blog_fat32_ntfs_exfat_understanding_file_systems = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_fat32_ntfs_exfat_understanding_file_systems;
