<template>
  <div>
    <div class="wrapper">
      <asora-navbar/>
      <asora-header/>
      <router-view/>
      <asora-footer/>
    </div>
  </div>
</template>

<script>
  import AsoraNavbar from "../partials/AsoraNavbar"
  import AsoraHeader from "../partials/AsoraHeader"
  import AsoraFooter from "../partials/AsoraFooter"

  export default {
    name: "Primary",
    components: {AsoraFooter, AsoraHeader, AsoraNavbar,}
  }
</script>

<style scoped>

</style>
