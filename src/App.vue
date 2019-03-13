<template>
  <div id="app">
    <router-view/>
  </div>
</template>

<script>
export default {
  name: 'app',
  mounted () {
    console.log('App is running on mode: ', process.env.NODE_ENV)
    console.log('Now you are using api on: ', process.env.VUE_APP_API)
  }
}
</script>

<style>

</style>
