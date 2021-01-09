<template>
  <div class="content-wrapper">
    <sub-header :title="$t('menu.cashhero')"/>
    <section class="content container-fluid">
      <router-view/>
    </section>
  </div>
</template>

<script>
  export default {
    name: "Administration"
  }
</script>

<style scoped>

</style>
