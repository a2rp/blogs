import post from "../../../data/posts/bios-and-uefi-how-a-computer-starts.js";
import heroImage from "./images/bios-uefi.webp";
import styles from "../styles.module.css";

const Blog_bios_and_uefi_how_a_computer_starts = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_bios_and_uefi_how_a_computer_starts;
