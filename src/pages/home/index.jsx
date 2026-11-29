import { NavLink } from "react-router-dom";
import blogs from "../../data/index.js";
import styles from "./styles.module.css";

const getTopic = (post) => {
    const match = post.contentHtml.match(
        /<span class="badge">[\s\S]*?<\/svg>([\s\S]*?)<\/span>/,
    );

    return match?.[1]?.replace(/<[^>]+>/g, "").trim() || "Technology";
};

const formatDate = (date) => date
    ? new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(
        new Date(`${date}T00:00:00`),
    )
    : "Date not recorded";

const getReadingTime = (post) => {
    const text = post.contentHtml.replace(/<[^>]+>/g, " ");
    const words = text.trim().split(/\s+/).length;
    return `${Math.max(1, Math.ceil(words / 220))} min read`;
};

const sortedBlogs = [...blogs].sort((first, second) =>
    (second.publishedAt || "").localeCompare(first.publishedAt || ""),
);

const ArticleCard = ({ post }) => (
    <article className={styles.articleCard}>
        <NavLink className={styles.cardImage} to={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
            <img src={`${import.meta.env.BASE_URL}${post.heroImage}`} alt={post.heroImageAlt || ""} loading="lazy" />
            <span className={styles.imageArrow} aria-hidden="true">↗</span>
        </NavLink>
        <div className={styles.cardContent}>
            <div className={styles.cardMeta}>
                <span className={styles.topic}>{getTopic(post)}</span>
                <time dateTime={post.publishedAt || undefined}>{formatDate(post.publishedAt)}</time>
            </div>
            <h3><NavLink to={`/blog/${post.slug}`}>{post.title}</NavLink></h3>
            <p>{post.excerpt}</p>
            <div className={styles.cardFooter}>
                <span>{getReadingTime(post)}</span>
                <NavLink to={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
                    Read story <span aria-hidden="true">→</span>
                </NavLink>
            </div>
        </div>
    </article>
);

const Home = () => {
    const [featuredPost, ...latestPosts] = sortedBlogs;

    return (
        <div className={styles.page}>
            <section className={styles.hero} aria-labelledby="home-title">
                <div className={styles.heroCopy}>
                    <span className={styles.eyebrow}><span /> Curious minds start here</span>
                    <h1 id="home-title">Technology, made easier to understand.</h1>
                    <p>
                        Clear, practical reads about computers, software, and the ideas
                        behind them. Learn one useful thing at a time.
                    </p>
                    <div className={styles.heroActions}>
                        <NavLink className={styles.primaryButton} to="/search">
                            Explore all articles
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
                        </NavLink>
                        <span className={styles.articleCount}>{blogs.length} articles to explore</span>
                    </div>
                </div>

                <NavLink className={styles.featured} to={`/blog/${featuredPost.slug}`}>
                    <img src={`${import.meta.env.BASE_URL}${featuredPost.heroImage}`} alt={featuredPost.heroImageAlt || ""} />
                    <span className={styles.featuredShade} />
                    <span className={styles.featuredLabel}>Featured read</span>
                    <span className={styles.featuredDetails}>
                        <span className={styles.featuredTopic}>{getTopic(featuredPost)}</span>
                        <strong>{featuredPost.title}</strong>
                        <span className={styles.featuredBottom}>
                            {getReadingTime(featuredPost)} <span aria-hidden="true">↗</span>
                        </span>
                    </span>
                </NavLink>
            </section>

            <section className={styles.latest} aria-labelledby="latest-heading">
                <div className={styles.sectionHeading}>
                    <div>
                        <span className={styles.sectionEyebrow}>Fresh from the blog</span>
                        <h2 id="latest-heading">Latest articles</h2>
                        <p>New ideas and useful explainers, ready when you are.</p>
                    </div>
                    <NavLink className={styles.viewAll} to="/search">
                        Browse all articles <span aria-hidden="true">→</span>
                    </NavLink>
                </div>

                <div className={styles.articleGrid}>
                    {latestPosts.slice(0, 6).map((post) => <ArticleCard key={post.id} post={post} />)}
                </div>
            </section>

            <section className={styles.searchCta} aria-label="Search the article collection">
                <div className={styles.ctaIcon} aria-hidden="true">
                    <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
                </div>
                <div>
                    <h2>Looking for something specific?</h2>
                    <p>Search the full collection by topic, keyword, or article title.</p>
                </div>
                <NavLink to="/search">Find an article <span aria-hidden="true">→</span></NavLink>
            </section>
        </div>
    );
};

export default Home;
