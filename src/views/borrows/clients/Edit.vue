<template>
  <client-form/>
</template>

<script>
  import ClientForm from './Form'

  export default {
    name: 'Edit',
    components: {ClientForm},
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Edit Borrower'
    }
  }
</script>

<style scoped>

</style>
