<template>
  <loan-list filter="Personal"
             :title="$t('label.personalLoan')"/>
</template>

<script>
    import LoanList from "./List";
    export default {
        name: "PersonalLoanList",
      components: {LoanList}
    }
</script>

<style scoped>

</style>
