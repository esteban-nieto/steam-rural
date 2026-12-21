import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';

import '@fontsource/baloo-2/latin-700.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-600.css';
import '../src/index.css';

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});