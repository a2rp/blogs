import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const profiles = [
    { label: "Portfolio", detail: "ashishranjan.net", href: "https://www.ashishranjan.net/", mark: "AR" },
    { label: "GitHub", detail: "github.com/a2rp", href: "https://github.com/a2rp", mark: "GH" },
    { label: "CodePen", detail: "codepen.io/ash1198", href: "https://codepen.io/ash1198", mark: "CP" },
    { label: "LinkedIn", detail: "linkedin.com/in/aashishranjan", href: "https://www.linkedin.com/in/aashishranjan", mark: "in" },
    { label: "Facebook", detail: "facebook.com/theash.ashish", href: "https://www.facebook.com/theash.ashish/", mark: "f" },
    { label: "YouTube", detail: "@ashishranjan-ashz", href: "https://www.youtube.com/@ashishranjan-ashz?sub_confirmation=1", mark: "YT" },
    { label: "Email", detail: "ash.ranjan09@gmail.com", href: "mailto:ash.ranjan09@gmail.com", mark: "@" },
];

const supportLinks = [
    { label: "Support", detail: "Visit my support page", href: "https://a2rp-donation-page.netlify.app/", mark: "♡" },
    { label: "Buy Me a Coffee", detail: "buymeacoffee.com/a2rp", href: "https://buymeacoffee.com/a2rp", mark: "☕" },
    { label: "Patreon", detail: "patreon.com/a2rp", href: "https://www.patreon.com/a2rp", mark: "P" },
];

const About = () => {
    return (
        <div className={styles.page}>
            <section className={styles.hero} aria-labelledby="about-title">
                <div className={styles.intro}>
                    <span className={styles.eyebrow}>A little about the author</span>
                    <h1 id="about-title">Hey, I'm Ashish.</h1>
                    <p className={styles.lead}>
                        I'm a full-stack developer in Bengaluru, India, building practical
                        web experiences with React and APIs with Node.js, Express, and MongoDB.
                    </p>
                    <p className={styles.bodyCopy}>
                        I like understanding how technology works and explaining it in a way
                        that feels approachable. This blog is where I share clear guides on
                        software, computers, the web, and the ideas connecting them.
                    </p>
                    <div className={styles.actions}>
                        <NavLink className={styles.primaryAction} to="/search">
                            Explore the articles <span aria-hidden="true">-&gt;</span>
                        </NavLink>
                        <a className={styles.secondaryAction} href="https://www.ashishranjan.net/" target="_blank" rel="noreferrer">
                            Visit my portfolio <span aria-hidden="true">-&gt;</span>
                        </a>
                    </div>
                </div>

                <div className={styles.profileVisual} aria-label="Ashish Ranjan, full-stack developer in Bengaluru">
                    <div className={styles.visualOrb} />
                    <div className={styles.profileCard}>
                        <div className={styles.cardBrand}>
                            <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" />
                            <span>a2rp</span>
                        </div>
                        <div className={styles.monogram}>AR<span>.</span></div>
                        <p>Build with curiosity.<br />Explain with clarity.</p>
                        <div className={styles.location}>
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
                            Bengaluru, India
                        </div>
                    </div>
                    <span className={`${styles.floatTag} ${styles.floatTagTop}`}>Full-stack developer</span>
                    <span className={`${styles.floatTag} ${styles.floatTagBottom}`}>Always learning</span>
                </div>
            </section>

            <section className={styles.focus} aria-labelledby="focus-title">
                <div className={styles.sectionHeading}>
                    <span className={styles.eyebrow}>What I enjoy</span>
                    <h2 id="focus-title">Making useful things, and making ideas clear.</h2>
                </div>
                <div className={styles.focusGrid}>
                    <article className={styles.focusCard}>
                        <span className={styles.focusNumber}>01</span>
                        <span className={styles.focusIcon} aria-hidden="true">WEB</span>
                        <h3>Building for the web</h3>
                        <p>Thoughtful React interfaces backed by practical APIs and well-structured data.</p>
                    </article>
                    <article className={styles.focusCard}>
                        <span className={styles.focusNumber}>02</span>
                        <span className={styles.focusIcon} aria-hidden="true">IDEA</span>
                        <h3>Learning how things work</h3>
                        <p>From a computer's startup sequence to the systems that move data across the web.</p>
                    </article>
                    <article className={styles.focusCard}>
                        <span className={styles.focusNumber}>03</span>
                        <span className={styles.focusIcon} aria-hidden="true">NOTE</span>
                        <h3>Sharing what I learn</h3>
                        <p>Beginner-friendly explanations that turn technical ideas into useful mental models.</p>
                    </article>
                </div>
            </section>

            <section className={styles.connect} aria-labelledby="connect-title">
                <div className={styles.connectIntro}>
                    <span className={styles.eyebrow}>Around the web</span>
                    <h2 id="connect-title">Let's connect.</h2>
                    <p>Follow along, explore my work, or send me a note.</p>
                    <NavLink to="/search" className={styles.textLink}>Read the latest articles <span aria-hidden="true">-&gt;</span></NavLink>
                </div>
                <div className={styles.profileLinks}>
                    {profiles.map(({ label, detail, href, mark }) => (
                        <a className={styles.profileLink} href={href} key={label} target={href.startsWith("mailto:") ? undefined : "_blank"} rel={href.startsWith("mailto:") ? undefined : "noreferrer"}>
                            <span className={styles.profileMark} aria-hidden="true">{mark}</span>
                            <span className={styles.profileLinkText}>
                                <strong>{label}</strong>
                                <span>{detail}</span>
                            </span>
                            <span className={styles.externalArrow} aria-hidden="true">OPEN</span>
                        </a>
                    ))}
                </div>
            </section>

            <section className={styles.support} aria-labelledby="support-title">
                <div className={styles.supportHeading}>
                    <span className={styles.eyebrow}>Support my work</span>
                    <h2 id="support-title">If you find these articles useful.</h2>
                    <p>Your support helps me keep learning and sharing practical, free resources.</p>
                </div>
                <div className={styles.supportLinks}>
                    {supportLinks.map(({ label, detail, href, mark }) => (
                        <a className={styles.supportLink} href={href} key={label} target="_blank" rel="noreferrer">
                            <span className={styles.profileMark} aria-hidden="true">{mark}</span>
                            <span className={styles.profileLinkText}>
                                <strong>{label}</strong>
                                <span>{detail}</span>
                            </span>
                            <span className={styles.externalArrow} aria-hidden="true">OPEN</span>
                        </a>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default About;
