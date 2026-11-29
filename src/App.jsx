import AppRoutes from "./AppRoutes.jsx";
import Breadcrumbs from "./components/breadcrumbs/index.jsx";
import Footer from "./components/footer/index.jsx";
import Header from "./components/header/index.jsx";
import ScrollToTop from "./components/scrollToTop/index.jsx";
import styles from "./App.module.css";

const App = () => {
    return (
        <div className={styles.app}>
            <ScrollToTop />
            <Header />

            <main className={styles.routeWrapper}>
                <Breadcrumbs />
                <AppRoutes />
            </main>

            <Footer />
        </div>
    );
};

export default App;
