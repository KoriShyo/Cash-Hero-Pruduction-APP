<template>
  <borrower-form/>
</template>

<script>
  import BorrowerForm from './Form'

  export default {
    name: 'BorrowerEdit',
    components: {BorrowerForm},
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Edit Borrower'
    }
  }
</script>

<style scoped>

</style>
