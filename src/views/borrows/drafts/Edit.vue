<template>
  <draft-form/>
</template>

<script>
  import DraftForm from "./Form";
  export default {
    name: 'Edit',
    components: {DraftForm},
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Edit Borrower'
    }
  }
</script>

<style scoped>

</style>
