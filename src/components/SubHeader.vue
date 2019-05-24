<template>
  <section class="content-header">
    <h1>
      {{ title }}
      <small>{{ $t('cashhero.desc') }}</small>
    </h1>
    <ol class="breadcrumb">
      <li><a href="#"><i class="fa fa-dashboard"></i> {{ ($route.name).match(/[A-Z][a-z]+/g).join(' ') }}</a></li>
      <li class="active">Here</li>
    </ol>
  </section>
</template>

<script>
	export default {
		name: "SubHeader",
    props: {
		  title: {
		    type: String
      }
    }
	}
</script>

<style scoped>

</style>
