<template>
  <div>
    <div class="wrapper">
      <asora-navbar/>
      <asora-header/>
      <div class="content-wrapper">
        <section class="content-header">
          <h1>
            {{ ($route.name).match(/[A-Z][a-z]+/g).join(' ') }}
            <small>Online Application</small>
          </h1>
          <ol class="breadcrumb">
            <li><a href="#"><i class="fa fa-dashboard"></i> {{ ($route.name).match(/[A-Z][a-z]+/g).join(' ') }}</a></li>
            <li class="active">Here</li>
          </ol>
        </section>
        <section class="content container-fluid">
          <router-view/>
        </section>
      </div>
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
