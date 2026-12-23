<template>
  <header>
    <h1
      title="TheJaredWilcurt's Fiddle Playground"
    ><a href="/fiddle">{{ APP_NAME }}</a></h1>

    <ColorBubbles v-if="isLocal" />

    <div class="header-controls">
      <a
        v-if="showPresets"
        :href="URL"
        role="button"
        tabindex="0"
        @click.prevent.stop="loadVuePreset"
        @keyup.enter.stop="loadVuePreset"
        @keydown.space.prevent.stop="loadVuePreset"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 261.76 226.69"
          xmlns:v="https://vecta.io/nano"
        >
          <path
            d="M161.096.001l-30.225 52.351L100.647.001H-.005l130.877 226.688L261.749.001z"
            fill="#41B883"
          />
          <path
            d="M161.096.001l-30.225 52.351L100.647.001H52.346l78.526 136.01L209.398.001z"
            fill="#34495E"
          />
          <title>Load Vue preset</title>
        </svg>
      </a>
      <button @click="$emit('run')">Run</button>
      <HelpModal />
    </div>
  </header>
</template>

<script>
import { APP_NAME } from '@/helpers/constants.js';

import ColorBubbles from '@/components/ColorBubbles.vue';
import HelpModal from '@/components/HelpModal.vue';

const URL = '/fiddle?v=eNptkL9uwyAQh1%2FlRAdsKTG740bt1jfowkINSUjMH8HhDBbv3rObdMqC4Md93%2BluYRfWs0HbGax%2Bl0zFKNlReoAvM01hB8sCzuSszgZqXfPB%2BlgQ5r0L2kyEPL43bBBkOrIdG8n6YV0MCYFfEGPuhSg%2B3s7dGJy4KzSpG3MWoaDQKt06Z%2F0a8IP0xF%2BJf%2BALjMlQ%2FWeMUOGUgntlnIuh3hnXS2ey2%2F%2BkcM%2FU5Loppf%2BXNMs6hlaoejgVP6INHpoWthggGSzJP1%2FwnL4H%2Fh3SpPlfXslJp%2FS17VwoHhv%2BRrvj7YHVX3N%2Fcco%3D';

export default {
  name: 'TheHeader',
  components: {
    ColorBubbles,
    HelpModal
  },
  props: {
    showPresets: {
      type: Boolean,
      default: false
    }
  },
  emits: ['run'],
  constants: {
    APP_NAME,
    URL
  },
  methods: {
    loadVuePreset: function () {
      window.location.href = URL;
    }
  },
  computed: {
    isLocal: function () {
      return window.location.host.startsWith('localhost');
    }
  }
};
</script>

<style>
header a {
  color: var(--text);
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
}
.header-controls {
  display: inline-flex;
  gap: 1rem;
  svg {
    width: 100%;
    height: 100%;
    max-width: 24px;
    max-height: 24px;
  }
}
</style>
