import post from "../../../data/posts/source-code-to-machine-code.js";
import heroImage from "./images/source-to-machine-code.webp";
import styles from "../styles.module.css";

const Blog_source_code_to_machine_code = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_source_code_to_machine_code;
