import type { Preview } from '@storybook/react-vite'
import '../src/index.css'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    },

    backgrounds: {
      default: 'light',
      values: [
        {
          name: 'light',
          value: '#F9FAFB',
        },
        {
          name: 'white',
          value: '#FFFFFF',
        },
        {
          name: 'dark',
          value: '#12130F',
        },
      ],
    },

    viewport: {
      viewports: {
        mobile: {
          name: 'Mobile',
          styles: {
            width: '375px',
            height: '667px',
          },
        },
        tablet: {
          name: 'Tablet',
          styles: {
            width: '768px',
            height: '1024px',
          },
        },
        desktop: {
          name: 'Desktop',
          styles: {
            width: '1024px',
            height: '768px',
          },
        },
        large: {
          name: 'Large Desktop',
          styles: {
            width: '1440px',
            height: '900px',
          },
        },
      },
    },

        docs: {
      toc: true,
      theme: {
        base: 'light',
        brandTitle: 'Impacta Brasil Design System',
        brandImage: null,
        brandTarget: '_self',
        colorPrimary: '#5B9279',
        colorSecondary: '#8FCB9B',
        appBg: '#F9FAFB',
        appContentBg: '#FFFFFF',
        appBorderColor: '#E5E7EB',
        appBorderRadius: 8,
        barTextColor: '#374151',
        barSelectedColor: '#5B9279',
        barBg: '#FFFFFF',
        inputBg: '#FFFFFF',
        inputBorder: '#D1D5DB',
        inputTextColor: '#374151',
        inputBorderRadius: 6,
      },
    },
  },

  globalTypes: {
    theme: {
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
};

export default preview;