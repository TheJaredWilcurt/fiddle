<template>
  <TheHeader
    :showPresets="isEmpty"
    @layout-changed="layout = $event"
    @run="runCache"
  />
  <main>
    <PlayGround
      :layout="layout"
      @empty="isEmpty = $event"
      ref="playground"
    />
  </main>
</template>

<script>
import TheHeader from '@/components/TheHeader.vue';
import PlayGround from '@/views/PlayGround.vue';

export default {
  name: 'App',
  components: {
    PlayGround,
    TheHeader
  },
  data: function () {
    return {
      isEmpty: false,
      layout: undefined
    };
  },
  methods: {
    runCache: function () {
      this.$refs.playground.forceCache();
    }
  }
};
</script>
