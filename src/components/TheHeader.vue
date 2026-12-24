<template>
  <header>
    <h1
      title="TheJaredWilcurt's Fiddle Playground"
    ><a href="/fiddle">{{ APP_NAME }}</a></h1>

    <ColorBubbles v-if="isLocal" />

    <div class="header-controls">
      <a
        v-if="showPresets"
        :href="VUE_URL"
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
      <LayoutSwapper @layout-changed="$emit('layoutChanged', $event)" />
      <HelpModal />
    </div>
  </header>
</template>

<script>
import { APP_NAME } from '@/helpers/constants.js';

import ColorBubbles from '@/components/ColorBubbles.vue';
import HelpModal from '@/components/HelpModal.vue';
import LayoutSwapper from '@/components/LayoutSwapper.vue';

const VUE_URL = '/fiddle/?v=eNptkbtuwzAMRX%2BFUAcnQGztblq06NCic4EsXhRJjpXoBYlKEBj%2B99J5dGkWPSjey0NxZANr2VqZIxj10jERY8deOw%2Fwpa0NKxhHcDpnsdMwTXN8bXwsCMfaBaUtSW7PF9makxPtbMUk%2Bb4ZF0NCqAbEmFvOfwb9LZJWG2NlSdjI4HhvlLKa98FjbmTO1XPn%2FwmLj4fdJf0kUKc5j4eCXIl0aJzxd2Hnt0GdYZxJZ8e6F87Ycwsf2mNJZ%2FgMOBi5gix8rrNOpicVNUbEeyK%2B1R1BJk2F3mOECfoU3COUY9HUb8b50Ojs6m0KJ%2FJs9jeWP5PFBUgJFC30xUs0wcNieeUESJrY%2FP0G9x9vodqEZFV1jU%2FkSSvhLhsXisdF9UTzqpYUZ9MvAQOdFA%3D%3D';

export default {
  name: 'TheHeader',
  components: {
    ColorBubbles,
    HelpModal,
    LayoutSwapper
  },
  props: {
    showPresets: {
      type: Boolean,
      default: false
    }
  },
  emits: [
    'layoutChanged',
    'run'
  ],
  constants: {
    APP_NAME,
    VUE_URL
  },
  methods: {
    loadVuePreset: function () {
      window.location.href = VUE_URL;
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
