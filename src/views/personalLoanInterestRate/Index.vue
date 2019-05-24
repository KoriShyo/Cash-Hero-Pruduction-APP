<template>
  <div class="content-wrapper">
    <sub-header :title="$t('menu.personalLoan')"/>
    <section class="content container-fluid">
      <router-view/>
    </section>
  </div>
</template>

<script>
  import SubHeader from "../../components/SubHeader";
  export default {
    name: 'PersonalInterestRateLayout',
    components: {SubHeader}
  }
</script>

<style scoped>

</style>
