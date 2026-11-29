import post from "../../../data/posts/dns-how-domain-names-work.js";
import heroImage from "./images/dns.webp";
import styles from "../styles.module.css";

const Blog_dns_how_domain_names_work = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_dns_how_domain_names_work;
