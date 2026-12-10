<template>
  <div
    v-if="show"
    class="bubbles"
  >
    <button
      v-for="name in customProperties"
      class="bubble"
      :style="stylize(name)"
      :title="name"
      @click="show = false"
      :key="name"
    ></button>
  </div>
  <div v-else>
    <button
      class="paint"
      @click="show = true"
    >🎨</button>
  </div>
</template>

<script>
export default {
  name: 'ColorBubbles',
  data: function () {
    return {
      show: false,
      customProperties: [
        '--header',
        '--bg',
        '--code-mirror-gutter',
        '--syntax-symbol',
        '--syntax-keyframes',
        '--syntax-tag',
        '--syntax-comment',
        '--syntax-string',
        '--text',
        '--syntax-number',
        '--syntax-number-darker'
      ]
    };
  },
  methods: {
    stylize: function (name) {
      const styles = [
        'background: var(' + name + ')'
      ];
      if (name === '--header') {
        styles.push('border: 1px solid var(--code-mirror-gutter)');
      }
      return styles.join(';');
    }
  }
};
</script>

<style>
.paint {
  border-width: 0;
  border-radius: 50%;
  padding: 3px;
  filter: grayscale(1);
  opacity: 0.5;
  cursor: pointer;
}
.bubbles {
  display: flex;
  gap: 8px;
}
.bubble {
  width: calc(var(--header-height) - 8px);
  height: calc(var(--header-height) - 8px);
  border-width: 0px;
  border-radius: 50%;
}
</style>
