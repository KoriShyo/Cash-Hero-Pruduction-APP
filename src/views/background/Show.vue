<template>
  <div class="box box-primary">
    <div class="box-header with-border">
      <h3 class="box-title">{{ $t('list.showBackground') }}</h3>
    </div>
    <div class="box-body">
      <background-form :editable="false"/>
    </div>
  </div>
</template>

<script>
  import BackgroundForm from "./Form"

  export default {
    name: 'Show',
    components: {BackgroundForm},
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Show Background'
    }
  }
</script>

<style scoped>

</style>
