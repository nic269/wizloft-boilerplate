import themePlugin from "@repo/design-system/theme-postcss";
import type { StorybookConfig } from "@storybook/nextjs-vite";
import tailwindcss from "@tailwindcss/vite";
import postcss from "postcss";
import type { Plugin } from "vite";

// @tailwindcss/vite compiles Tailwind and rebases url() in imported
// stylesheets (Vite's own @import inlining leaves the design-system font URLs
// unresolved). It runs before PostCSS and drops unknown at-rules, so expand
// the shared @app-theme rule first.
const appTheme = (): Plugin => ({
  enforce: "pre",
  name: "app-theme",
  async transform(code, id) {
    if (!(id.endsWith(".css") && code.includes("@app-theme"))) {
      return;
    }
    const result = await postcss([themePlugin()]).process(code, { from: id });
    for (const message of result.messages) {
      if (message.type === "dependency") {
        this.addWatchFile(message.file);
      }
    }
    return { code: result.css, map: null };
  },
});

const config: StorybookConfig = {
  addons: [],
  framework: {
    name: "@storybook/nextjs-vite",
    options: {},
  },
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  viteFinal: (viteConfig) => ({
    ...viteConfig,
    plugins: [...(viteConfig.plugins ?? []), appTheme(), tailwindcss()],
  }),
};

export default config;
