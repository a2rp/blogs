import post from "../../../data/posts/cors-cross-origin-resource-sharing.js";
import heroImage from "./images/cors.webp";
import styles from "../styles.module.css";

const Blog_cors_cross_origin_resource_sharing = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_cors_cross_origin_resource_sharing;
