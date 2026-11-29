import post from "../../../data/posts/cookies-vs-sessions-how-websites-remember-you.js";
import heroImage from "./images/cookies-sessions.webp";
import styles from "../styles.module.css";

const Blog_cookies_vs_sessions_how_websites_remember_you = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_cookies_vs_sessions_how_websites_remember_you;
