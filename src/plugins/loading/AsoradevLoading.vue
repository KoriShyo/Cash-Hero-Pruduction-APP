<template>
	<div class="loading" v-show="isLoading">
		<i class="fa fa-spinner fa-pulse fa-3x fa-fw"></i>
		<span class="sr-only">Loading...</span>
	</div>
</template>

<script>
	export default {
	  name: 'AsoradevLoading',
	  data () {
	    return {
	      isLoading: false
	    }
	  },
	  methods: {
	    changeStatus (isLoading) {
	      this.isLoading = isLoading
	    }
	  }
	}
</script>

<style>
  .loading{
    position: fixed;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    height: 100%;
    z-index: 999 !important;
    width: 100%;
    background-color: rgba(0, 0, 0, 0.5);
  }
  .loading i {
    position: absolute;
    opacity: 1;
    left: 600px;
    top: 300px;
    color: #000000;
  }
</style>
