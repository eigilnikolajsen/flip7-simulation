// oxlint-disable no-unsafe-type-assertion

import tailwindcss from "@tailwindcss/vite";
import solidPlugin from "vite-plugin-solid";
import { defineConfig } from "vite-plus";

import fmt from "./oxfmt.config.ts";
import lint from "./oxlint.config.ts";

export default defineConfig({
	staged: { "*": "vp check --fix" },
	fmt,
	lint,
	plugins: [solidPlugin(), tailwindcss()],
	resolve: { tsconfigPaths: true },
	server: { port: 3000 },
});
