/* eslint-disable import-x/no-extraneous-dependencies,import-x/no-unresolved */

import { fileURLToPath, URL } from 'node:url';

import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import vueDevTools from 'vite-plugin-vue-devtools';
import vueDevToolsAccessibility from 'vue-dev-tools-accessibility';

const config = defineConfig({
  base: '/fiddle',
  build: {
    sourcemap: false,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              test: /node_modules\/fflate/,
              name: 'fflate'
            },
            {
              test: /node_modules\/normalize.css/,
              name: 'normalize-css'
            },
            {
              test: /node_modules\/@codemirror\/state/,
              name: 'codemirror-state'
            },
            {
              test: /node_modules\/@codemirror\/view/,
              name: 'codemirror-view'
            },
            {
              test: /node_modules\/@codemirror\/autocomplete/,
              name: 'codemirror-autocomplete'
            },
            {
              test: /node_modules\/codemirror/,
              name: 'codemirror'
            },
            {
              test: /node_modules\/@codemirror\/lang-css/,
              name: 'codemirror-lang-css'
            },
            {
              test: /node_modules\/@codemirror\/lang-javascript/,
              name: 'codemirror-lang-javascript'
            },
            {
              test: /node_modules\/@codemirror\/lang-html/,
              name: 'codemirror-lang-html'
            },
            {
              test: /node_modules\/vue-options-api-constants-plugin/,
              name: 'vue-options-api-constants-plugin'
            },
            {
              test: /node_modules\/vue/,
              name: 'vue'
            },
            {
              test: /node_modules/,
              name: 'vendors'
            },
            {
              test: /index\.js/,
              name: 'app'
            }
          ]
        }
      }
    }
  },
  plugins: [
    vue(),
    vueDevTools({
      launchEditor: 'subl'
    }),
    vueDevToolsAccessibility()
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
});

export default config;
