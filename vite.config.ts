// oxlint-disable no-unsafe-type-assertion

import tailwindcss from "@tailwindcss/vite";
import solidPlugin from "vite-plugin-solid";
import { defineConfig } from "vite-plus";
import type { OxfmtConfig } from "vite-plus/fmt";
import type { OxlintConfig } from "vite-plus/lint";

import formatConfig from "./.oxfmtrc.json" with { type: "json" };
import lintConfig from "./.oxlintrc.json" with { type: "json" };

export default defineConfig({
	staged: { "*": "vp check --fix" },
	fmt: formatConfig as OxfmtConfig,
	lint: lintConfig as OxlintConfig,
	plugins: [solidPlugin(), tailwindcss()],
	resolve: { tsconfigPaths: true },
	server: { port: 3000 },
});
