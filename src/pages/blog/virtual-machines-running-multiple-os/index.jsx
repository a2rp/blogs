import post from "../../../data/posts/virtual-machines-running-multiple-os.js";
import heroImage from "./images/virtual-machines.webp";
import styles from "../styles.module.css";

const Blog_virtual_machines_running_multiple_os = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_virtual_machines_running_multiple_os;
