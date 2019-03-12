<template>
  <header class="main-header">
    <!-- Logo -->
    <a href="javascript:void(0)" class="logo">
      <!-- mini logo for sidebar mini 50x50 pixels -->
      <span class="logo-mini"><b>C </b>Hero</span>
      <!-- logo for regular state and mobile devices -->
      <span class="logo-lg"><b>{{  appName }} </b>Inc.</span>
    </a>

    <!-- Header Navbar: style can be found in header.less -->
    <nav class="navbar navbar-static-top">
      <!-- Sidebar toggle button-->
      <a href="javascript:void(0)" class="sidebar-toggle" data-toggle="push-menu" role="button">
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
              <img src="~admin-lte/dist/img/user2-160x160.jpg" class="user-image" alt="User Image">
              <span class="hidden-xs">{{ currentUser.name }}</span>
            </a>
            <ul class="dropdown-menu">
              <!-- User image -->
              <li class="user-header">
                <img src="~admin-lte/dist/img/user2-160x160.jpg" class="img-circle" alt="User Image">

                <p>
                  {{ currentUser.name }} - {{ currentUser.position }}
                  <small>{{ currentUser.createdAt }}</small>
                </p>
              </li>
              <!-- Menu Body -->
              <li class="user-body">
                <row>
                  <div class="col-xs-4 text-center">
                    <a href="javascript:void(0)">{{ $t('profile.followers')}}</a>
                  </div>
                  <div class="col-xs-4 text-center">
                    <a href="javascript:void(0)">{{ $t('profile.sales') }}</a>
                  </div>
                  <div class="col-xs-4 text-center">
                    <a href="javascript:void(0)">{{ $t('profile.friends') }}</a>
                  </div>
                </row>
                <!-- /.row -->
              </li>
              <!-- Menu Footer-->
              <li class="user-footer">
                <div class="pull-left">
                  <a href="javascript:void(0)" class="btn btn-default btn-flat">{{ $t('profile.title') }}</a>
                </div>
                <div class="pull-right">
                  <a href="javascript:void(0)" class="btn btn-default btn-flat">{{ $t('profile.signOut') }}</a>
                </div>
              </li>
            </ul>
          </li>
          <!-- Control Sidebar Toggle Button -->
           <li>
            <a href="javascript:void(0)" data-toggle="control-sidebar"><i class="fa fa-gears"></i></a>
          </li>
        </ul>
      </div>
    </nav>
  </header>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'AsoradevBoxNavbar',
  data () {
    return {
      appName: process.env.VUE_APP_NAME,
      locale: this.$i18n.locale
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
    }
  }
}

</script>
