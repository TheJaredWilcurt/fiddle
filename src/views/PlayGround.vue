<template>
  <div>
    <header>
      <h1>{{ APP_NAME }}</h1>
      <button @click="cache">Run</button>
    </header>
    <div class="playground-group">
      <CodeMirror
        v-model="html"
        id="html-input"
        language="html"
      />
      <CodeMirror
        v-model="css"
        id="css-input"
        language="css"
      />
    </div>
    <div class="playground-group">
      <CodeMirror
        v-model="js"
        id="js-input"
        language="js"
      />
      <iframe :srcdoc="cached" resize></iframe>
    </div>
  </div>
</template>

<script>
import {
  strFromU8,
  strToU8,
  unzlibSync,
  zlibSync
} from 'fflate';

import {
  APP_NAME,
  END_SCRIPT
} from '@/helpers/constants.js';

import CodeMirror from '@/components/CodeMirror.vue';

export default {
  name: 'HomePage',
  components: {
    CodeMirror
  },
  constants: {
    APP_NAME
  },
  data: function () {
    return {
      html: '<h1 id="cow">text</h1>',
      css: 'body {\n  background: #000;\n  color: #FFF;\n}',
      js: 'document.getElementById("cow").innerText = "moo";',
      cached: ''
    };
  },
  methods: {
    cache: function () {
      this.cached = this.page;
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
      if (this.html) {
        url.searchParams.set('h', this.urlEncode(this.html));
      }
      if (this.css) {
        url.searchParams.set('c', this.urlEncode(this.css));
      }
      if (this.js) {
        url.searchParams.set('j', this.urlEncode(this.js));
      }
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
    },
  },
  computed: {
    page: function () {
      return [
        '<!DOCTYPE html>',
        '<html>',
        '  <head>',
        '    <title>Fiddle Frame</title>',
        '  </head>',
        '  <body>',
        '    ' + this.html,
        '    <style>' + this.css + '</style>',
        '    <script type="module">' + this.js + END_SCRIPT,
        '  </body>',
        '</html>'
      ].join('');
    }
  },
  watch: {
    html: function () {
      this.setUrlParams();
    },
    css: function () {
      this.setUrlParams();
    },
    js: function () {
      this.setUrlParams();
    }
  },
  created: function () {
    this.loadUrlParams();
    this.cache();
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
</style>
