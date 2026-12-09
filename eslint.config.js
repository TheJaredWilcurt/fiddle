/* eslint-disable import-x/no-extraneous-dependencies */
import path from 'node:path';

import pluginJs from '@eslint/js';
import tjwBase from 'eslint-config-tjw-base';
import tjwImport from 'eslint-config-tjw-import-x';
import tjwVue from 'eslint-config-tjw-vue';
import pluginImport from 'eslint-plugin-import-x';
import pluginVue from 'eslint-plugin-vue';

const __dirname = import.meta.dirname;
const vue3Recommended = pluginVue.configs['flat/recommended'];

const config = [
  pluginJs.configs.recommended,
  pluginImport.flatConfigs.recommended,
  ...vue3Recommended,
  tjwBase.configs.recommended,
  tjwImport,
  tjwVue,
  {
    languageOptions: {
      ecmaVersion: 2026
    },
    // project specific rules/settings
    rules: {
      'import-x/no-unused-modules': 'off'
    },
    settings: {
      'import-x/resolver': {
        vite: {
          viteConfig: {
            resolve: {
              alias: {
                '@': path.resolve(__dirname, 'src'),
                '@@': path.resolve(__dirname, 'tests'),
                '@@@': path.resolve(__dirname, 'docs')
              }
            }
          }
        }
      }
    }
  }
];

export default config;
