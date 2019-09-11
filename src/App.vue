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
            this.$nextTick(() => {
                $.ajaxSetup({
                    beforeSend: function (xhr) {
                        xhr.setRequestHeader("Accept", "application/json");
                        xhr.setRequestHeader("Authorization", localStorage.getItem('token'));
                        xhr.setRequestHeader("X-localization", localStorage.getItem('locale') || 'en');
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
