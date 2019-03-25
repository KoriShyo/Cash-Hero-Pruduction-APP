<template>
  <div class="referral-show">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('list.showReferral') }}</h3>
      </div>
      <div class="box-body">
        <form-referral :editable="false"/>
      </div>
    </div>
  </div>
</template>

<script>
  import FormReferral from './Form'
  export default {
    name: 'ShowReferral',
    components: {FormReferral},
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Show Referral'
    }
  }
</script>

<style scoped>

</style>
