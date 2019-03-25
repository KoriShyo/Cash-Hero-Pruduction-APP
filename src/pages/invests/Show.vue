<template>
  <div class="invest-show">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('list.showInvest') }}</h3>
      </div>
      <div class="box-body">
        <invest-form :editable="false"/>
      </div>
    </div>
  </div>
</template>

<script>
  import InvestForm from './Form'

  export default {
    name: 'ShowInvest',
    components: {InvestForm},
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Show Invest'
    }
  }
</script>

<style scoped>

</style>
