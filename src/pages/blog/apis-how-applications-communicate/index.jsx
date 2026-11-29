import post from "../../../data/posts/apis-how-applications-communicate.js";
import heroImage from "./images/apis.webp";
import styles from "../styles.module.css";

const Blog_apis_how_applications_communicate = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_apis_how_applications_communicate;
