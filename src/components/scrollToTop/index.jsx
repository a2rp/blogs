import { useEffect, useLayoutEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import styles from "./styles.module.css";

const SCROLL_THRESHOLD = 400;

const ScrollToTop = () => {
    const { pathname } = useLocation();
    const [showButton, setShowButton] = useState(false);

    useLayoutEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant",
        });
    }, [pathname]);

    useEffect(() => {
        const updateButtonVisibility = () => {
            setShowButton(window.scrollY > SCROLL_THRESHOLD);
        };

        updateButtonVisibility();
        window.addEventListener("scroll", updateButtonVisibility, { passive: true });

        return () => window.removeEventListener("scroll", updateButtonVisibility);
    }, []);

    const handleScrollToTop = () => {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: prefersReducedMotion ? "instant" : "smooth",
        });
    };

    if (!showButton) return null;

    return (
        <button
            type="button"
            className={styles.scrollToTop}
            aria-label="Scroll to top"
            title="Scroll to top"
            onClick={handleScrollToTop}
        >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="m5 12 7-7 7 7M12 5v14" />
            </svg>
        </button>
    );
};

export default ScrollToTop;
