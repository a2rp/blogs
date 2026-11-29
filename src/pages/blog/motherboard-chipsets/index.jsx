import post from "../../../data/posts/motherboard-chipsets.js";
import heroImage from "./images/motherboard.webp";
import styles from "../styles.module.css";

const Blog_motherboard_chipsets = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_motherboard_chipsets;
