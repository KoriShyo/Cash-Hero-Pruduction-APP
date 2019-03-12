<template>
  <div class="hello">
    <h1>{{ $t('text.simple.about') }}</h1>
  </div>
</template>

<script>
  export default {
    name: 'About',
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | About'
    }
  }
</script>
