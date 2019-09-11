<template>
  <header class="main-header">
    <!-- Logo -->
    <router-link :to="{name: 'Dashboard'}" class="logo">
      <!-- mini logo for sidebar mini 50x50 pixels -->
      <span class="logo-mini"><b>CH </b>Hero</span>
      <!-- logo for regular state and mobile devices -->
      <span class="logo-lg"><b>{{  appName }} </b></span>
    </router-link>

    <!-- Header Navbar: style can be found in header.less -->
    <nav class="navbar navbar-static-top">
      <!-- Sidebar toggle button-->
      <a href="javascript:void(0)"
         class="sidebar-toggle"
         data-toggle="push-menu"
         role="button">
        <span class="sr-only">Toggle navigation</span>
      </a>
      <!-- Navbar Right Menu -->
      <div class="navbar-custom-menu">
        <ul class="nav navbar-nav">
          <!-- Tasks: style can be found in dropdown.less -->
          <li class="dropdown tasks-menu">
            <a href="javascript:void(0)"
               class="dropdown-toggle"
               @click="onChangeLocale"
               data-toggle="dropdown">
              <template v-if="locale == 'en'">
                <img src="../assets/flags/kh.png" style="height: 16px;"/>
              </template>
              <template v-else>
                <img src="../assets/flags/en.png" style="height: 16px;"/>
              </template>
            </a>
          </li>
          <!-- User Account: style can be found in dropdown.less -->
          <li class="dropdown user user-menu">
            <a href="javascript:void(0)" class="dropdown-toggle" data-toggle="dropdown">
              <img :src="`${apiUrl}/${currentUser.avatar}`" class="user-image" alt="User Image">
              <span class="hidden-xs">{{ currentUser.name }}</span>
            </a>
            <ul class="dropdown-menu">
              <!-- User image -->
              <li class="user-header">
                <img :src="`${apiUrl}/${currentUser.avatar}`" class="img-circle" alt="User Image">

                <p>
                  {{ currentUser.name }} - {{ currentUser.position }}
                  <small>{{ currentUser.createdAt }}</small>
                </p>
              </li>
              <li class="user-footer">
                <div class="pull-left">
                  <router-link :to="{name: 'Profile'}" class="btn btn-default btn-flat">{{ $t('user.profile') }}
                  </router-link>
                </div>
                <div class="pull-right">
                  <a href="javascript:void(0)"
                     @click="signOut"
                     class="btn btn-default btn-flat">{{ $t('user.signOut') }}</a>
                </div>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </nav>
  </header>
</template>

<script>
    import {mapActions, mapGetters} from 'vuex'

    export default {
        name: 'AsoradevBoxNavbar',
        data() {
            return {
                appName: process.env.VUE_APP_NAME,
                locale: this.$i18n.locale,
                apiUrl: process.env.VUE_APP_API
            }
        },
        computed: {
            ...mapGetters([
                'unreadMessagesCount',
                'unreadNotificationsCount',
                'remainTasksCount',
                'currentUser'
            ])
        },
        methods: {
            ...mapActions([
                'setToken'
            ]),
            onChangeLocale() {
                if (this.locale === 'en') {
                    this.locale = 'km'
                } else {
                    this.locale = 'en'
                }
                if (this.locale === 'km') {
                    this.$i18n.locale = 'km'
                    this.locale = 'km'
                } else {
                    this.$i18n.locale = 'en'
                    this.locale = 'en'
                }
                localStorage.setItem('locale', this.$i18n.locale)
                this.$axios.defaults.headers.common['X-localization'] = this.$i18n.locale
            },
            signOut() {
                this.$isLoading(true)
                this.$axios.post(process.env.VUE_APP_API + '/api/auth/logout')
                    .then((response) => {
                        this.$isLoading(false)
                        if (response.data.code === 1) {
                            this.setToken(null)
                            localStorage.removeItem('user')
                            localStorage.removeItem('token')
                            this.$router.push({name: 'Login'})
                        }
                    })
                    .catch((error) => {
                        console.log(error)
                        this.$isLoading(false)
                    })
            }
        }
    }
</script>
