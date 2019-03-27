<template>
    <div class="page404">
      <h1>404 | Page</h1>
    </div>
</template>

<script>
  export default {
    name: 'Asoradev404',
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | 404'
    }
  }
</script>

<style scoped>
  .page404 {
    margin: 0 auto;
    margin-top: 50vh;
    text-align: center;
  }
</style>
