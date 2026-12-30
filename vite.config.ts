import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";
export default defineConfig({ plugins: [react(), tailwindcss(), { name: "dev-local-csp", transformIndexHtml(html, context) { return context.server ? html.replace(/<meta http-equiv="Content-Security-Policy"[^>]+>/, "") : html; } }], resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } } });
