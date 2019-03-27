<template>
  <header class="main-header">
    <!-- Logo -->
    <router-link :to="{name: 'Dashboard'}" class="logo">
      <!-- mini logo for sidebar mini 50x50 pixels -->
      <span class="logo-mini"><b>C </b>Hero</span>
      <!-- logo for regular state and mobile devices -->
      <span class="logo-lg"><b>{{  appName }} </b></span>
    </router-link>

    <!-- Header Navbar: style can be found in header.less -->
    <nav class="navbar navbar-static-top">
      <!-- Sidebar toggle button-->
      <router-link :to="{name: 'Dashboard'}" class="sidebar-toggle" data-toggle="push-menu" role="button">
        <span class="sr-only">Toggle navigation</span>
      </router-link>
      <!-- Navbar Right Menu -->
      <div class="navbar-custom-menu">
        <ul class="nav navbar-nav">
          <!-- Tasks: style can be found in dropdown.less -->
          <li class="dropdown tasks-menu">
            <a href="javascript:void(0)"
               class="dropdown-toggle"
               @click="onChangeLocale"
               data-toggle="dropdown">
              <i class="fa fa-flag"></i>
              <template v-if="locale == 'en'">
                {{ $t('locale.english')}}
              </template>
              <template v-else>
                {{ $t('locale.khmer')}}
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
              <!-- Menu Body -->
              <!--<li class="user-body">-->
              <!--<row>-->
              <!--<div class="col-xs-4 text-center">-->
              <!--<a href="javascript:void(0)">{{ $t('profile.followers')}}</a>-->
              <!--</div>-->
              <!--<div class="col-xs-4 text-center">-->
              <!--<a href="javascript:void(0)">{{ $t('profile.sales') }}</a>-->
              <!--</div>-->
              <!--<div class="col-xs-4 text-center">-->
              <!--<a href="javascript:void(0)">{{ $t('profile.friends') }}</a>-->
              <!--</div>-->
              <!--</row>-->
              <!--&lt;!&ndash; /.row &ndash;&gt;-->
              <!--</li>-->
              <!-- Menu Footer-->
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
          <!-- Control Sidebar Toggle Button -->
          <!--<li>-->
          <!--<router-link :to="{name: 'Login'}"-->
          <!--data-toggle="control-sidebar">-->
          <!--<i class="fa fa-gears"></i>-->
          <!--</router-link>-->
          <!--</li>-->
        </ul>
      </div>
    </nav>
  </header>
</template>

<script>
  import {mapGetters, mapActions} from 'vuex'

  export default {
    name: 'AsoradevBoxNavbar',
    data () {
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
      onChangeLocale () {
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
      },
      signOut () {
        this.$isLoading(true)
        this.$axios.get(process.env.VUE_APP_API + '/api/auth/logout')
          .then(() => {
            this.$isLoading(false)
            this.setToken(null)
            this.$router.push({name: 'Login'})
          })
      }
    }
  }
</script>
