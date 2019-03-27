<template>
  <footer class="main-footer">
    <div class="pull-right hidden-xs">
      Anything you want
    </div>
    <strong>Copyright &copy; 2016 <a href="#">Company</a>.</strong> All rights reserved.
  </footer>
</template>

<script>
  export default {
    name: "AsoraFooter",
    data() {
      return {
        appName: process.env.VUE_APP_NAME
      }
    }
  }
</script>

<style scoped>

</style>
