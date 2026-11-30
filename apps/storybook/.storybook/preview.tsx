import { DesignSystemProvider } from "@repo/design-system";
import type { Preview } from "@storybook/nextjs-vite";
import "./styles.css";

const preview: Preview = {
  decorators: [
    (Story) => (
      <DesignSystemProvider defaultTheme="light" enableSystem={false}>
        <div className="bg-background text-foreground min-h-screen p-4">
          <Story />
        </div>
      </DesignSystemProvider>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/iu,
        date: /Date$/iu,
      },
    },
  },
};

export default preview;
