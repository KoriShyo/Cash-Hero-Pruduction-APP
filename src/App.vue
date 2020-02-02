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
      $(document.body).tooltip({selector: "[title]"})

      if (localStorage.hasOwnProperty('user')) {
        let user = JSON.parse(localStorage.getItem('user'))
        this.setUserName(user.name)
        this.setUser(user)
      }

      if (localStorage.hasOwnProperty('locale')) {
        this.$axios.defaults.headers.common['X-localization'] = localStorage.getItem('locale')
      } else {
        this.$axios.defaults.headers.common['X-localization'] = 'en'
      }

      // set default ajax headers
      this.$nextTick(() => {
        $.ajaxSetup({
          beforeSend: function (xhr) {
            xhr.setRequestHeader("Accept", "application/json");
            xhr.setRequestHeader("Authorization", localStorage.getItem('token'));
            xhr.setRequestHeader("X-localization", localStorage.getItem('locale') || 'en');
          }
        })
      })

      // Interceptor ajax request
      let self = this
      $(document).ajaxError(function (event, jqxhr, settings, throwError) {
        if (throwError === "Unauthorized") {
          localStorage.clear()
          self.$store.commit('auth/setExpiredSession', true)
          self.$router.push({path: ''})
        }
      })
    }
  }
</script>

<style>
  .wrapper {
    height: 100vh !important;
  }
</style>
