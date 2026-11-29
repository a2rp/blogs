import process from "node:process";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ command }) => ({
    // GitHub Pages hosts this repo under /blogs; Vercel hosts it at the domain root.
    base: command === "build" && process.env.VERCEL !== "1" ? "/blogs/" : "/",

    plugins: [react()],

    build: {
        target: "es2019",
        sourcemap: false,
        minify: true,
        cssCodeSplit: true,
    },
}));
