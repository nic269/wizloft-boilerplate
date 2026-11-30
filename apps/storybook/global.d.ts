declare module "*.css";

declare module "@repo/design-system/theme-postcss" {
  import type { PluginCreator } from "postcss";

  const themePlugin: PluginCreator<Record<string, unknown>>;
  export default themePlugin;
}
