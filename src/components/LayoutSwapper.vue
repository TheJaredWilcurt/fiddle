<template>
  <button
    class="layout-swapper-quad"
    :class="{ 'layout-swapper-selected': selected === QUAD }"
    title="Change to quad layout"
    @click="setSelected(QUAD)"
  >
    <div class="layout-swapper-quad-group">
      <div class="layout-swapper-box"></div>
      <div class="layout-swapper-box"></div>
    </div>
    <div class="layout-swapper-quad-group">
      <div class="layout-swapper-box"></div>
      <div class="layout-swapper-box"></div>
    </div>
  </button>

  <button
    :class="{ 'layout-swapper-selected': selected === WIDE }"
    class="layout-swapper-wide"
    title="Change to top layout"
    @click="setSelected(WIDE)"
  >
    <div class="layout-swapper-wide-group">
      <div class="layout-swapper-box"></div>
      <div class="layout-swapper-box"></div>
      <div class="layout-swapper-box"></div>
    </div>
    <div class="layout-swapper-box"></div>
  </button>

  <button
    :class="{ 'layout-swapper-selected': selected === TALL }"
    class="layout-swapper-tall"
    title="Change to side layout"
    @click="setSelected(TALL)"
  >
    <div class="layout-swapper-tall-group">
      <div class="layout-swapper-box"></div>
      <div class="layout-swapper-box"></div>
      <div class="layout-swapper-box"></div>
    </div>
    <div class="layout-swapper-box"></div>
  </button>
</template>

<script>
import { LOCAL_STORAGE_LAYOUT_KEY } from '@/helpers/constants.js';

const QUAD = 'quad';
const TALL = 'tall';
const WIDE = 'wide';
const allowedModes = [
  QUAD,
  TALL,
  WIDE
];

export default {
  name: 'LayoutSwapper',
  emits: [
    'layoutChanged'
  ],
  constants: {
    QUAD,
    TALL,
    WIDE
  },
  data: function () {
    return {
      selected: QUAD
    };
  },
  methods: {
    setSelected: function (mode) {
      this.selected = mode;
      this.$emit('layoutChanged', mode);
      window.localStorage.setItem(LOCAL_STORAGE_LAYOUT_KEY, mode);
    }
  },
  created: function () {
    const mode = window.localStorage.getItem(LOCAL_STORAGE_LAYOUT_KEY);
    if (allowedModes.includes(mode)) {
      this.setSelected(mode);
    }
  }
};
</script>

<style>
.layout-swapper-box {
  background-color: var(--text);
  height: 7px;
  width: 7px;
  border-radius: 0px;
}
.layout-swapper-selected .layout-swapper-box {
  background: var(--syntax-tag);
}

.layout-swapper-quad,
.layout-swapper-tall,
.layout-swapper-wide {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  height: 23.8px;
  border: 0px;
  padding: 0px;
  cursor: pointer;
  &:hover,
  &:focus {
    background: transparent;
    .layout-swapper-box {
      background: var(--syntax-number);
    }
  }
}
.layout-swapper-quad-group {
  display: flex;
  gap: 2px;
}

.layout-swapper-wide > .layout-swapper-box {
  width: 100%;
  height: 7px;
}
.layout-swapper-wide-group {
  display: flex;
  gap: 1.3px;
  > .layout-swapper-box {
    width: 6px;
    height: 6px;
  }
}

.layout-swapper-tall {
  flex-direction: row;
  > .layout-swapper-box {
    height: 20px;
    width: 11px;
  }
}
.layout-swapper-tall-group {
  display: flex;
  flex-direction: column;
  gap: 1px;
  .layout-swapper-box {
    height: 6px;
  }
}

</style>
