<template>
  <div class="invest">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('list.createInterestRate') }}</h3>
      </div>
      <div class="box-body">
        <interest-rate-form/>
      </div>
    </div>
  </div>
</template>

<script>
  import InterestRateForm from "./Form";
  export default {
    name: 'NewInterestRate',
    components: {InterestRateForm},
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | New interest rate'
    }
  }
</script>

<style scoped>

</style>
