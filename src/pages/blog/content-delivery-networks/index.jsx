import post from "../../../data/posts/content-delivery-networks.js";
import heroImage from "./images/cdn.webp";
import styles from "../styles.module.css";

const Blog_content_delivery_networks = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_content_delivery_networks;
