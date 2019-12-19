<template>
  <div>
    <div class="wrapper">
      <asoradev-navbar/>
      <asoradev-header/>
      <router-view/>
      <asoradev-footer/>
    </div>
  </div>
</template>

<script>
  import AsoradevNavbar from "../partials/AsoraNavbar"
  import AsoradevHeader from "../partials/AsoraHeader"
  import AsoradevFooter from "../partials/AsoraFooter"

  export default {
    name: "Primary",
    components: {
      AsoradevFooter,
      AsoradevHeader,
      AsoradevNavbar,
    }
  }
</script>

<style scoped>

</style>
