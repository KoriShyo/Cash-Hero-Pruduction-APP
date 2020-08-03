<template>
  <footer class="main-footer">
    <div class="pull-right hidden-xs">{{ $t('string.developedBy') }} <a href="http://asorasoft.com" target="_blank">Asorasoft Technology</a></div>
    <strong>&copy; {{ $t('string.copyright') }} <a :href="baseUrl" target="_blank">Cash Hero Financial Co., Ltd</a>.</strong>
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
