<template>
  <h1 class="text-center">404.</h1>
</template>

<script>
  export default {
    name: "Asora404",
    metaInfo() {
      return {
        title: '404',
        titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
      }
    },
  }
</script>

<style scoped>

</style>
