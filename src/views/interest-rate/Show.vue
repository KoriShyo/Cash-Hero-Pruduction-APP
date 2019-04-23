<template>
  <div class="invest">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('list.showInterestRate') }}</h3>
      </div>
      <div class="box-body">
        <interest-rate-form :editable="false"/>
      </div>
    </div>
  </div>
</template>

<script>
  import InterestRateForm from "./Form"

  export default {
    name: 'ShowInterestRate',
    components: {InterestRateForm},
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Show Interest Rate'
    }
  }
</script>

<style scoped>

</style>
