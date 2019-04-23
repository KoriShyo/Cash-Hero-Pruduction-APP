<template>
  <div class="invest">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('list.editInvest') }}</h3>
      </div>
      <div class="box-body">
        <invest-form/>
      </div>
    </div>
  </div>
</template>

<script>
  import InvestForm from './Form'

  export default {
    name: 'EditInterestRate',
    components: {InvestForm},
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Edit interest rate'
    }
  }
</script>

<style scoped>

</style>
