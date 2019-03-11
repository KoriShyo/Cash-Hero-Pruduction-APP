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
  }
}
</script>

<style>

</style>
