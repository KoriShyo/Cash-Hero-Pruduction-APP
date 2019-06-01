<template>
  <borrower-form :editable="false"/>
</template>

<script>
  import BorrowerForm from './Form'

  export default {
    name: 'BorrowerShow',
    components: {BorrowerForm},
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Show Borrower'
    }
  }
</script>

<style scoped>
  input{
  }
</style>
