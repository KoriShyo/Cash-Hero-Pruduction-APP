<template>
  <footer class="main-footer">
    <div class="pull-right hidden-xs">Cash Hero</div>
    <strong>Copyright &copy; 2019 <a :href="baseUrl" target="_blank">Cash Hero</a>.</strong> All rights reserved.
  </footer>
</template>

<script>
  export default {
    name: "AsoradevFooter",
    data() {
      return {
        appName: process.env.VUE_APP_NAME,
        baseUrl: process.env.VUE_APP_BASE
      }
    }
  }
</script>

<style scoped>

</style>
