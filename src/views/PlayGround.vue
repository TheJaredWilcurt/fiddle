<template>
  <div
    class="playground-group"
    :class="'playground-' + layout"
  >
    <CodeMirror
      v-model="html"
      id="html-input"
      language="html"
      placeholder="<h1>Hello World</h1>"
      @run="cache"
    />
    <CodeMirror
      v-model="css"
      id="css-input"
      language="css"
      :placeholder="'body {\r\n  color: papayawhip;\r\n}'"
      @run="cache"
    />
    <CodeMirror
      v-model="js"
      id="js-input"
      language="js"
      placeholder="console.clear();"
      @run="cache"
    />
    <iframe
      aria-label="Playground preview"
      resize
      :src="cached"
      :key="keyIndex"
    ></iframe>
  </div>
</template>

<script>
import {
  strFromU8,
  strToU8,
  unzlibSync,
  zlibSync
} from 'fflate';

import { END_SCRIPT } from '@/helpers/constants.js';

import CodeMirror from '@/components/CodeMirror.vue';

export default {
  name: 'HomePage',
  components: {
    CodeMirror
  },
  props: {
    layout: {
      type: String,
      default: undefined
    }
  },
  emits: ['empty'],
  data: function () {
    return {
      keyIndex: 1,
      html: '',
      css: '',
      js: '',
      cached: ''
    };
  },
  methods: {
    cache: function () {
      this.cached = 'data:text/html;base64,' + btoa(this.page);
    },
    forceCache: function () {
      this.cache();
      this.keyIndex++;
    },
    autoRun: function () {
      if (!this.js) {
        this.cache();
      }
    },
    emitEmpty: function () {
      const isEmpty = (
        !this.html &&
        !this.css &&
        !this.js
      );
      this.$emit('empty', isEmpty);
    },
    urlEncode: function (data) {
      const buffer = strToU8(data);
      const zipped = zlibSync(buffer, { level: 9 });
      const binary = strFromU8(zipped, true);
      return btoa(binary);
    },
    urlDecode: function (base64) {
      const binary = atob(base64);
      if (binary.startsWith('\x78\xDA')) {
        const buffer = strToU8(binary, true);
        const unzipped = unzlibSync(buffer);
        return strFromU8(unzipped);
      }
      return decodeURIComponent(escape(binary));
    },
    setUrlParams: function () {
      const url = new URL(window.location);

      if (this.html || this.css || this.js) {
        let value = {};
        if (this.html) {
          value.h = this.html;
        }
        if (this.css) {
          value.c = this.css;
        }
        if (this.js) {
          value.j = this.js;
        }
        value = JSON.stringify(value);
        url.searchParams.set('v', this.urlEncode(value));
      } else {
        url.searchParams.delete('v');
      }

      history.replaceState({}, '', url);
    },
    loadUrlParams: function () {
      const url = new URL(window.location);
      const v = url.searchParams.get('v');

      let value = '{}';
      if (v) {
        value = this.urlDecode(v);
      }

      try {
        value = JSON.parse(value);
      } catch {
        console.log('v URL param invalid');
      }

      if (value?.h || value?.c || value?.j) {
        const { h, c, j } = value;
        this.html = h || '';
        this.css = c || '';
        this.js = j || '';
      }
    }
  },
  computed: {
    page: function () {
      return [
        '<!DOCTYPE html>',
        '<html>',
        '  <head>',
        '    <meta charset="UTF-8" />',
        '    <link rel="icon" href="/fiddle/favicon.ico" />',
        '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />',
        '    <title>Fiddle Frame</title>',
        '  </head>',
        '  <body>',
        '    ' + this.html,
        '    <style>' + this.css + '</style>',
        '    <script type="module">' + this.js + END_SCRIPT,
        '  </body>',
        '</html>'
      ].join('\n');
    }
  },
  watch: {
    html: function () {
      this.setUrlParams();
      this.autoRun();
      this.emitEmpty();
    },
    css: function () {
      this.setUrlParams();
      this.autoRun();
      this.emitEmpty();
    },
    js: function () {
      this.setUrlParams();
      this.emitEmpty();
    }
  },
  created: function () {
    this.loadUrlParams();
    this.cache();
    this.emitEmpty();
  }
};
</script>

<style>
.playground-group {
  display: flex;
  flex-wrap: wrap;
  > * {
    min-width: 50%;
  }
}
.playground-wide {
  height: 100%;
  > * {
    min-width: 33.333333333%;
    max-width: 33.333333333%;
  }
  iframe {
    max-width: 100%;
    width: 100%;
    height: 100vh;
  }
}
.playground-tall {
  flex-direction: column;
  height: 100%;
  > * {
    min-height: calc(calc(calc(100vh - var(--header-height)) / 3) - 0px);
    max-height: calc(calc(calc(100vh - var(--header-height)) / 3) - 0px);
    min-width: 100px;
  }
  iframe {
    max-height: calc(100vh - var(--header-height));
    min-height: calc(100vh - var(--header-height));
  }
}
@media (width < 600px) {
  .playground-group {
    --default-height: calc(25vh - 20px);
    flex-direction: column;
    > * {
      width: 100%;
    }
  }
}
</style>
