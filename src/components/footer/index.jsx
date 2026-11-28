import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.main}>
                    <div className={styles.brand}>
                        <NavLink to="/" end className={styles.brandLink} aria-label="Blogs home">
                            <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" />
                            <span>Blogs</span>
                        </NavLink>
                        <p>
                            Clear, practical reads about technology, software, and the ideas behind them.
                        </p>
                    </div>

                    <nav className={styles.linkGroup} aria-label="Footer navigation">
                        <h2>Explore</h2>
                        <ul>
                            <li><NavLink to="/" end>Home</NavLink></li>
                            <li><NavLink to="/about">About</NavLink></li>
                            <li><NavLink to="/search">Search articles</NavLink></li>
                        </ul>
                    </nav>

                    <div className={styles.linkGroup}>
                        <h2>Elsewhere</h2>
                        <ul>
                            <li>
                                <a href="https://ashishranjan.net/" target="_blank" rel="noreferrer">
                                    Portfolio
                                    <span aria-hidden="true">↗</span>
                                </a>
                            </li>
                            <li>
                                <a href="https://github.com/a2rp" target="_blank" rel="noreferrer">
                                    GitHub
                                    <span aria-hidden="true">↗</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>© {currentYear} Ashish Ranjan. All rights reserved.</p>
                    <NavLink to="/" end className={styles.backToTop}>
                        Back to home <span aria-hidden="true">↑</span>
                    </NavLink>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
