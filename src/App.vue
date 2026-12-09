<template>
  <TheHeader
    :showPresets="isEmpty"
    @run="runCache"
  />
  <main>
    <PlayGround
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
      isEmpty: false
    };
  },
  methods: {
    runCache: function () {
      this.$refs.playground.forceCache();
    }
  }
};
</script>
