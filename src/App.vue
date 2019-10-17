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
            let self = this

            // set tooltips
            $(document.body).tooltip({selector: "[title]"})

            // manage user
            if (localStorage.hasOwnProperty('user')) {
                var user = JSON.parse(localStorage.getItem('user'))
                this.setUserName(user.name)
                this.setUser(user)
                console.log('Welcome to ' + process.env.VUE_APP_NAME)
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
            $(document).ajaxError(function (event, jqxhr, settings, throwError) {
                if (throwError === "Unauthorized") {
                    localStorage.clear()
                    self.$store.commit('auth/setExpiredSession', true)
                    self.$router.push({path: ''})
                }
            })

            // locale
            if (!localStorage.hasOwnProperty('locale')) {
                this.$i18n.locale = process.env.VUE_APP_LOCALE
                localStorage.setItem('locale', process.env.VUE_APP_LOCALE)
            } else {
                this.$i18n.locale = localStorage.getItem('locale')
            }
        }
    }
</script>

<style>
  .wrapper {
    height: 100vh !important;
  }
</style>
