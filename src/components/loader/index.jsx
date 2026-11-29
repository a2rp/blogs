import styles from "./styles.module.css";

const Loader = () => (
    <div className={styles.loader} role="status" aria-label="Loading page" aria-live="polite">
        <span className={styles.spinner} aria-hidden="true" />
    </div>
);

export default Loader;
