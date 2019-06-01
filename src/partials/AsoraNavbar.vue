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
        <li :class="$route.path.includes('applicant') ? 'active' : ''">
          <router-link to="/admin/borrow/applicant">
            <i class="fa fa-users"></i> <span>{{ $t('menu.applicant') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('draft') ? 'active' : ''">
          <router-link to="/admin/borrow/draft">
            <i class="fa fa-bullseye"></i> <span>{{ $t('menu.draft') }}</span>
          </router-link>
        </li>
        <li :class="$route.name === 'Borrower' ? 'active' : ''">
          <router-link to="/admin/borrow/borrower">
            <i class="fa fa-address-book"></i> <span>{{ $t('menu.borrower') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('rejected') ? 'active' : ''">
          <router-link to="/admin/borrow/rejected">
            <i class="fa fa-window-close-o"></i> <span>{{ $t('menu.rejected') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('pay-day-loan') ? 'active' : ''">
          <router-link to="/admin/loan/pay-day-loan">
            <i class="fa fa-leaf"></i> <span>{{ $t('menu.payDayLoan') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('personal-loan') ? 'active' : ''">
          <router-link to="/admin/loan/personal-loan">
            <i class="fa fa-leaf"></i> <span>{{ $t('menu.personalLoan') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('trash') ? 'active' : ''">
          <router-link to="/admin/borrow/trash">
            <i class="fa fa-trash"></i> <span>{{ $t('menu.trash') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('invest') ? 'active' : ''">
          <router-link to="/admin/invest">
            <i class="fa fa-vcard-o"></i> <span>{{ $t('menu.invest') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('referral') ? 'active' : ''">
          <router-link to="/admin/referral">
            <i class="fa fa-paper-plane"></i> <span>{{ $t('menu.referral') }}</span>
          </router-link>
        </li>
        <li class="header">{{ $t('label.interestRate') }}</li>
        <li :class="$route.path.includes('pay-day-interest-rate') ? 'active' : ''">
          <router-link to="/admin/pay-day-interest-rate">
            <i class="fa fa-money"></i> <span>{{ $t('menu.payDayLoanRate') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('personal-interest-rate') ? 'active' : ''">
          <router-link to="/admin/personal-interest-rate">
            <i class="fa fa-money"></i> <span>{{ $t('menu.personalLoanRate') }}</span>
          </router-link>
        </li>
      </ul>
    </section>
    <!-- /.sidebar -->
  </aside>
</template>

<script>
  import { mapGetters } from 'vuex'

  export default {
    name: 'AsoradevSlider',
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
