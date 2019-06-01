<template>
  <loan-list filter="Payday"
             :title="$t('label.payDayLoan')"/>
</template>

<script>
    import LoanList from "./List";
    export default {
        name: "PayDayLoanList",
      components: {LoanList}
    }
</script>

<style scoped>

</style>
