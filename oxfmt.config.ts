import { defineConfig } from "oxfmt";

export default defineConfig({
	objectWrap: "collapse",
	sortTailwindcss: { stylesheet: "src/style.css" },
	sortImports: true,
	useTabs: true,
});
