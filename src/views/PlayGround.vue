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
        lang="html"
        style="--default-height: 320px"
      />
      <CodeMirror
        v-model="css"
        id="css-input"
        lang="css"
        style="--default-height: 320px"
      />
    </div>
    <div class="playground-group">
      <CodeMirror
        v-model="js"
        id="js-input"
        lang="js"
        style="--default-height: 320px"
      />
      <iframe :srcdoc="cached" resize></iframe>
    </div>
  </div>
</template>

<script>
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
    }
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
        this.html,
        '    <style>' + this.css + '</style>',
        '    <script>' + this.js + END_SCRIPT,
        '  </body>',
        '</html>'
      ].join('');
    }
  },
  created: function () {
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
