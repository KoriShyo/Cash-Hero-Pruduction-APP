<template>
  <div class="personal-loan-interest-rate">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('list.editPersonalLoanInterestRate') }}</h3>
      </div>
      <div class="box-body">
        <personal-loan-interest-rate-form :editable="true"/>
      </div>
    </div>
  </div>
</template>

<script>
  import PersonalLoanInterestRateForm from './Form'

  export default {
    name: 'EditPersonalLoanInterestRate',
    components: {PersonalLoanInterestRateForm},
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: 'Edit Personal Loan Interest Rate | %s'
    }
  }
</script>

<style scoped>

</style>
