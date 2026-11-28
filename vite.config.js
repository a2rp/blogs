import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ command }) => ({
    base: command === "build" ? "/blogs/" : "/",

    plugins: [react()],

    build: {
        target: "es2019",
        sourcemap: false,
        minify: true,
        cssCodeSplit: true,
    },
}));
