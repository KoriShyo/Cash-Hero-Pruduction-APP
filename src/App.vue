<template>
  <div id="app">
    <router-view/>
  </div>
</template>

<script>
  import {mapActions} from 'vuex'
  export default {
    name: 'App',
    methods: {
      ...mapActions([
        'setUser',
        'setUserName'
      ])
    },
    mounted () {
      if (localStorage.hasOwnProperty('user')) {
        var user = JSON.parse(localStorage.getItem('user'))
        this.setUserName(user.name)
        this.setUser(user)
      }
    }
  }
</script>

<style>
  .wrapper {
    height: 100vh !important;
  }
</style>
