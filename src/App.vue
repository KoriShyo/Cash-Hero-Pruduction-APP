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
    mounted() {
      $(document.body).tooltip({ selector: "[title]" })
      if (localStorage.hasOwnProperty('user')) {
        var user = JSON.parse(localStorage.getItem('user'))
        this.setUserName(user.name)
        this.setUser(user)
        console.log('Welcome to ' + process.env.VUE_APP_NAME)
      }
      this.$nextTick(() => {
        $.ajaxSetup({
          beforeSend: function (xhr) {
            xhr.setRequestHeader("Accept", "application/json");
            xhr.setRequestHeader("Authorization", localStorage.getItem('token'));
          }
        })
      })
    }
  }
</script>

<style>
  .wrapper {
    height: 100vh !important;
  }
</style>
