<template>
  <div class="content-wrapper">
    <sub-header :title="$t('menu.referral')"/>
    <section class="content container-fluid">
      <router-view/>
    </section>
  </div>
</template>

<script>
  export default {
    name: 'ReferralLayout'
  }
</script>

<style scoped>

</style>
