<template>
    <div class="page404">
      <h1>404 | Page</h1>
    </div>
</template>

<script>
  export default {
    name: 'Asoradev404',
    metaInfo() {
      return {
        title: '404',
        titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
      }
    },
  }
</script>

<style scoped>
  .page404 {
    margin: 0 auto;
    margin-top: 50vh;
    text-align: center;
  }
</style>
