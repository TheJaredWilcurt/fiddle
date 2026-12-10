<template>
  <div class="playground-group">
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
      :placeholder="'body {\r\n  color: salmon;\r\n}'"
      @run="cache"
    />
  </div>
  <div class="playground-group">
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
    setOrClearParam: function (url, value, key) {
      if (value) {
        url.searchParams.set(key, this.urlEncode(value));
      } else {
        url.searchParams.delete(key);
      }
    },
    setUrlParams: function () {
      const url = new URL(window.location);
      this.setOrClearParam(url, this.html, 'h');
      this.setOrClearParam(url, this.css, 'c');
      this.setOrClearParam(url, this.js, 'j');
      history.replaceState({}, '', url);
    },
    loadUrlParams: function () {
      const url = new URL(window.location);
      const h = url.searchParams.get('h');
      const c = url.searchParams.get('c');
      const j = url.searchParams.get('j');
      if (h) {
        this.html = this.urlDecode(h);
      }
      if (c) {
        this.css = this.urlDecode(c);
      }
      if (j) {
        this.js = this.urlDecode(j);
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
  > * {
    width: 50%;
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
