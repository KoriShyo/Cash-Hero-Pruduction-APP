<template>
  <div id="app">
    <div class="wrapper">
      <asoradev-box-navbar/>
      <asoradev-slider :slideMenuItems="slideMenuItems"/>
      <asoradev-content-wrap/>
    </div>
  </div>
</template>

<script>
import store from './vuex/store.js'
import slideMenuItems from './lib/slideMenuItems.js'
import AsoradevBoxNavbar from './partials/AsoradevBoxNavbar'
import AsoradevSlider from './partials/AsoradevSlider'
import AsoradevContentWrap from './partials/AsoradevContentWrap'

export default {
  name: 'app',
  data () {
    return {
      slideMenuItems: slideMenuItems
    }
  },
  components: {
    AsoradevContentWrap,
    AsoradevSlider,
    AsoradevBoxNavbar
  },
  store,
  mounted () {
    console.log('App is running on mode: ', process.env.NODE_ENV)
  }
}
</script>

<style>

</style>
