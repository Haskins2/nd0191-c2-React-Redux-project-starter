import react from '@vitejs/plugin-react';
import { defineConfig, transformWithOxc } from 'vite';

// Udacity asks for .js (not .jsx) files, so parse JSX inside src/**/*.js.
const jsxInJs = {
  name: 'jsx-in-js',
  enforce: 'pre',
  async transform(code, id) {
    if (!/\/src\/.*\.js$/.test(id)) return null;
    return transformWithOxc(code, id.replace(/\.js$/, '.jsx'), {
      lang: 'jsx',
      jsx: { runtime: 'automatic' },
    });
  },
};

export default defineConfig({
  plugins: [jsxInJs, react({ include: /\.(js|jsx)$/ })],
  optimizeDeps: { rolldownOptions: { moduleTypes: { '.js': 'jsx' } } },
});
