import { execFileSync } from "node:child_process";
import process from "node:process";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const getArticleUpdatedDates = () => {
    try {
        const history = execFileSync(
            "git",
            ["log", "--format=%cs", "--name-only", "--", "src/data/posts"],
            { encoding: "utf8", maxBuffer: 10 * 1024 * 1024 },
        );
        const updatedDates = {};
        let commitDate = "";

        for (const line of history.split(/\r?\n/)) {
            const entry = line.trim().replaceAll("\\", "/");

            if (/^\d{4}-\d{2}-\d{2}$/.test(entry)) {
                commitDate = entry;
                continue;
            }

            const postFile = entry.match(/^src\/data\/posts\/([^/]+)\.js$/);
            if (postFile && commitDate && !updatedDates[postFile[1]]) {
                updatedDates[postFile[1]] = commitDate;
            }
        }

        return updatedDates;
    } catch {
        // Keep the site buildable outside a Git checkout; the UI falls back to publication dates.
        return {};
    }
};

export default defineConfig(({ command }) => ({
    // GitHub Pages hosts this repo under /blogs; Vercel hosts it at the domain root.
    base: command === "build" && process.env.VERCEL !== "1" ? "/blogs/" : "/",

    define: {
        "import.meta.env.ARTICLE_UPDATED_DATES": JSON.stringify(getArticleUpdatedDates()),
    },

    plugins: [react()],

    build: {
        target: "es2019",
        sourcemap: false,
        minify: true,
        cssCodeSplit: true,
    },
}));
