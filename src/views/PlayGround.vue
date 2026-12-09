<template>
  <div>
    <h1>{{ APP_NAME }}</h1>
  </div>
</template>

<script>
import { APP_NAME } from '@/helpers/constants.js';

export default {
  name: 'HomePage',
  constants: {
    APP_NAME
  }
};
</script>
