<template>
  <h1 class="text-center">404.</h1>
</template>

<script>
  export default {
    name: "Asora404",
    metaInfo: {
      title: '404',
      titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
      meta: [
        {charset: 'utf-8'},
        {name: 'description', content: '404 not found'}
      ]
    }
  }
</script>

<style scoped>

</style>
