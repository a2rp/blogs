import styles from "./styles.module.css";

const Loader = () => (
    <div className={styles.loader} role="status" aria-live="polite">
        <span className={styles.spinner} aria-hidden="true" />
        <span className={styles.message}>Loading page...</span>
    </div>
);

export default Loader;
