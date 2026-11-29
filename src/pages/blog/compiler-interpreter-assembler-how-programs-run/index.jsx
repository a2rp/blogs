import post from "../../../data/posts/compiler-interpreter-assembler-how-programs-run.js";
import heroImage from "./images/compiler.webp";
import styles from "../styles.module.css";

const Blog_compiler_interpreter_assembler_how_programs_run = () => {
    const articleHtml = post.contentHtml.replaceAll("{{BASE_URL}}", import.meta.env.BASE_URL).replace(import.meta.env.BASE_URL + post.heroImage, heroImage);

    return (
        <article
            className={styles.page}
            aria-label={post.title}
            dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
    );
};

export default Blog_compiler_interpreter_assembler_how_programs_run;
