<template>
  <section class="content-header">
    <h1>
      {{ title }}
      <small>{{ $t('cashhero.desc') }}</small>
    </h1>
    <ol class="breadcrumb">
      <li>
        <router-link :to="{path: $route.path}">
          <i class="fa fa-dashboard"></i> {{ title }}
        </router-link>
      </li>
      <li class="active">{{ $t('label.here') }}</li>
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
