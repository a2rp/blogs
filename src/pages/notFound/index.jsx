import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const NotFound = () => {
    return (
        <section className={styles.page} aria-labelledby="not-found-title">
            <div className={styles.content}>
                <span className={styles.eyebrow}>
                    <span className={styles.statusDot} aria-hidden="true" />
                    Page not found
                </span>

                <p className={styles.code}>404</p>
                <h1 id="not-found-title">Looks like this page took a wrong turn.</h1>
                <p className={styles.description}>
                    The link may be outdated, or the page may have moved. Let’s get
                    you back to something worth reading.
                </p>

                <div className={styles.actions}>
                    <NavLink className={styles.primaryAction} to="/">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />
                        </svg>
                        Back to home
                    </NavLink>
                    <NavLink className={styles.secondaryAction} to="/search">
                        Search articles
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="11" cy="11" r="7" />
                            <path d="m20 20-4-4" />
                        </svg>
                    </NavLink>
                </div>
            </div>

            <div className={styles.artwork} aria-hidden="true">
                <div className={styles.orbit} />
                <div className={styles.articleCard}>
                    <div className={styles.cardTop}>
                        <span />
                        <span />
                        <span />
                    </div>
                    <div className={styles.cardBody}>
                        <div className={styles.missingIcon}>
                            <svg viewBox="0 0 64 64">
                                <path d="M19 7h18l14 14v31a5 5 0 0 1-5 5H19a5 5 0 0 1-5-5V12a5 5 0 0 1 5-5Z" />
                                <path d="M37 8v13h13M24 33h18M24 41h10" />
                                <path d="m43 43 12 12m0-12L43 55" />
                            </svg>
                        </div>
                        <span className={styles.skeletonLine} />
                        <span className={styles.skeletonLineShort} />
                        <span className={styles.skeletonLine} />
                    </div>
                </div>
                <span className={styles.floatingTag}>Lost in the tabs?</span>
                <span className={styles.sparkle}>✳</span>
            </div>
        </section>
    );
};

export default NotFound;
