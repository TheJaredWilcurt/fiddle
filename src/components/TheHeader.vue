<template>
  <header>
    <h1><a href="/fiddle">{{ APP_NAME }}</a></h1>
    <div class="header-controls">
      <a
        v-if="showPresets"
        href="/fiddle?h=eNqzScksU8hMsVVKLChQsuNSUPBIzcnJ11GorlbITS0uTkxPVaitBQrbZOYVlJYolOnm5qek5tgqQSWBWmz0gUbYAQBEFhcw&j=eNo9jDsOwjAQRHufYiQKJwV2n1Scgtokm2DAH63XUES%2BOwQhqpn3iudDTizYMDE5oVPOaFg4BeirSC6DtTXm%2B2qmFOyzkp19kf0YKuF44fQqxOZW9KjUP9FtCpiduAFLjZP4FNH12C3AJJXjD4BApbiVBuhz4sesv7qNn2mq9SakGqXTB5ez7sc3Qsg3aw%3D%3D&c=eNpzyMwtyC8qUVDPKCkpKLbS1y%2FNK8hO10vOz9UvTyxJLdJLLi7Wzy8t0U9JLMrWy83MAwmoW3MBAEeOE%2FY%3D"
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
    </div>
  </header>
</template>

<script>
import { APP_NAME } from '@/helpers/constants.js';

export default {
  name: 'TheHeader',
  props: {
    showPresets: {
      type: Boolean,
      default: false
    }
  },
  emits: ['run'],
  constants: {
    APP_NAME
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
