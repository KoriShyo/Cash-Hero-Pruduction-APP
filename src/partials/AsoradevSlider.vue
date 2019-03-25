<template>
  <aside id="slider" class="main-sidebar">
    <!-- sidebar: style can be found in sidebar.less -->
    <section class="sidebar">
      <!-- Sidebar user panel -->
      <div class="user-panel">
        <div class="pull-left image">
          <img :src="`${apiUrl}/${currentUser.avatar}`" class="img-circle" alt="User Image">
        </div>
        <div class="pull-left info">
          <p>{{ currentUser.name }}</p>
          <a href="javascript:void(0)"><i class="fa fa-circle" :style="`color:${currentUser.state.color}`"></i> {{ currentUser.state.name }}</a>
        </div>
      </div>
      <!-- search form -->
      <form action="javascript:void(0)" method="get" class="sidebar-form">
        <div class="input-group">
          <input type="text"
                 name="q"
                 class="form-control"
                 :placeholder="$t('label.search')">
              <span class="input-group-btn">
                <button type="submit" name="search" id="search-btn" class="btn btn-flat"><i class="fa fa-search"></i>
                </button>
              </span>
        </div>
      </form>
      <!-- /.search form -->
      <!-- sidebar menu: : style can be found in sidebar.less -->
      <ul class="sidebar-menu tree" data-widget="tree">
        <li class="header">{{ $t('label.mainNavigation') }}</li>
        <li :class="$route.name === 'Dashboard' ? 'active' : ''">
          <router-link :to="{name: 'Dashboard'}">
            <i class="fa fa-dashboard"></i> <span>{{ $t('menu.dashboard') }}</span>
          </router-link>
        </li>
        <li class="header">{{ $t('label.mainFeatures') }}</li>
        <li :class="$route.name === 'Borrow' ? 'active' : ''">
          <router-link :to="{name: 'Borrow'}">
            <i class="fa fa-address-book"></i> <span>{{ $t('menu.borrow') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('applicant') ? 'active' : ''">
          <router-link :to="{name: 'Applicant'}">
            <i class="fa fa-users"></i> <span>{{ $t('menu.applicant') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('rejected') ? 'active' : ''">
          <router-link :to="{name: 'Rejected'}">
            <i class="fa fa-window-close-o"></i> <span>{{ $t('menu.rejected') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('invest') ? 'active' : ''">
          <router-link :to="{name: 'Invest'}">
            <i class="fa fa-vcard-o"></i> <span>{{ $t('menu.invest') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('referral') ? 'active' : ''">
          <router-link :to="{name: 'Referral'}">
            <i class="fa fa-paper-plane"></i> <span>{{ $t('menu.referral') }}</span>
          </router-link>
        </li>
        <!--<li class="header">{{ $t('label.report') }}</li>-->
        <!--<li class="treeview">-->
          <!--<a href="javascript:void(0)">-->
            <!--<i class="fa fa-bar-chart"></i> <span>{{ $t('label.report') }}</span>-->
            <!--<span class="pull-right-container">-->
              <!--<i class="fa fa-angle-left pull-right"></i>-->
            <!--</span>-->
          <!--</a>-->
          <!--<ul class="treeview-menu">-->
            <!--<li><a href="javascript:void(0)"><i class="fa fa-circle-o"></i> {{ $t('label.reportMonthly') }}</a></li>-->
            <!--<li><a href="javascript:void(0)"><i class="fa fa-circle-o"></i> {{ $t('label.reportManually') }}</a></li>-->
          <!--</ul>-->
        <!--</li>-->
      </ul>
    </section>
    <!-- /.sidebar -->
  </aside>
</template>

<script>
import { mapGetters } from 'vuex'
import AsoradevSlideItem from '../components/AsoradevSlideItem'

export default {
  name: 'AsoradevSlider',
  components: {AsoradevSlideItem},
  props: {
    slideMenuItems: {
      type: Array,
      default: []
    }
  },
  data () {
    return {
      apiUrl: process.env.VUE_APP_API
    }
  },
  computed: {
    ...mapGetters([
      'currentUser'
    ])
  }
}
</script>
