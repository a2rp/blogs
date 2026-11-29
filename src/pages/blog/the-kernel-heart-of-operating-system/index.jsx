import post from "../../../data/posts/the-kernel-heart-of-operating-system.js";
import heroImage from "./images/kernel.webp";
import styles from "../styles.module.css";

const Blog_the_kernel_heart_of_operating_system = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_the_kernel_heart_of_operating_system;
