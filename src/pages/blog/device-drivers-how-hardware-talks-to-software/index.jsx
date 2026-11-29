import post from "../../../data/posts/device-drivers-how-hardware-talks-to-software.js";
import heroImage from "./images/drivers.webp";
import styles from "../styles.module.css";

const Blog_device_drivers_how_hardware_talks_to_software = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_device_drivers_how_hardware_talks_to_software;
