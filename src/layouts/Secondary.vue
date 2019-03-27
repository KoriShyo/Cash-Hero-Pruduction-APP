<template>
  <div>
    <router-view/>
  </div>
</template>

<script>
  import CashHeroNavbar from "../partials/AsoraNavbar";
  import CashHeroHeader from "../partials/AsoraHeader";
  import CashHeroFooter from "../partials/AsoraFooter";

  export default {
    name: "Secondary",
    components: {
      CashHeroNavbar,
      CashHeroHeader,
      CashHeroFooter
    }
  }
</script>

<style scoped>

</style>
