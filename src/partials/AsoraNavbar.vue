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
          <a href="javascript:void(0)"><i class="fa fa-circle" :style="`color:${currentUser.state.color}`"></i> {{
            currentUser.state.name }}</a>
        </div>
      </div>
      <!-- sidebar menu: : style can be found in sidebar.less -->
      <ul class="sidebar-menu tree" data-widget="tree">
        <li class="header">{{ $t('label.mainFeatures') }}</li>
        <li :class="$route.name === 'Dashboard' ? 'active' : ''">
          <router-link :to="{name: 'Dashboard'}">
            <i class="fa fa-home"></i> <span>{{ $t('menu.dashboard') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('applicant') ? 'active' : ''">
          <router-link :to="{name: 'list-applicant'}">
            <i class="fa fa-file-text-o"></i> <span>{{ $t('menu.applicant') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('draft') ? 'active' : ''">
          <router-link :to="{name: 'list-draft'}">
            <i class="fa fa-pencil-square-o"></i> <span>{{ $t('menu.draft') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('client') ? 'active' : ''">
          <router-link :to="{name: 'list-client'}">
            <i class="fa fa-user"></i> <span>{{ $t('menu.borrower') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('rejected') ? 'active' : ''">
          <router-link :to="{name: 'list-rejected'}">
            <i class="fa fa-ban"></i> <span>{{ $t('menu.rejected') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('trashed') ? 'active' : ''">
          <router-link :to="{name: 'list-trashed'}">
            <i class="fa fa-trash"></i> <span>{{ $t('menu.trash') }}</span>
          </router-link>
        </li>
        <li class="header">{{ $t('label.loan') }}</li>
        <li :class="$route.path.includes('pay-day-loan') ? 'active' : ''">
          <router-link to="/admin/loan/pay-day-loan">
            <i class="fa fa-balance-scale"></i> <span>{{ $t('menu.payDayLoan') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('personal-loan') ? 'active' : ''">
          <router-link to="/admin/loan/personal-loan">
            <i class="fa fa-balance-scale"></i> <span>{{ $t('menu.personalLoan') }}</span>
          </router-link>
        </li>
        <!--<li :class="$route.path.includes('unknown-loan-type') ? 'active' : ''">
          <router-link to="/admin/loan/unknown-loan-type">
            <i class="fa fa-balance-scale"></i> <span>{{ $t('menu.unknownLoanType') }}</span>
          </router-link>
        </li>-->
        <li class="header">{{ $t('label.investAndReferral') }}</li>
        <li :class="$route.path.includes('invest') ? 'active' : ''">
          <router-link to="/admin/invest">
            <i class="fa fa-bank"></i> <span>{{ $t('menu.invest') }}</span>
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
        <li :class="$route.path.includes('membership') ? 'active' : ''">
          <router-link to="/admin/membership">
            <i class="fa fa-id-card-o" aria-hidden="true"></i> <span>{{ $t('menu.membership') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('background') ? 'active' : ''">
          <router-link :to="{name: 'list-background'}">
            <i class="fa fa-play-circle" aria-hidden="true"></i> <span>{{ $t('menu.background') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('profile-scoring') ? 'active' : ''">
          <router-link to="/admin/profile-scoring">
            <i class="fa fa-eercast" aria-hidden="true"></i> <span>{{ $t('menu.profileScoring') }}</span>
          </router-link>
        </li>
        <li class="header">{{ $t('string.administration') }}</li>
        <li :class="$route.path.includes('user') ? 'active' : ''">
          <router-link :to="{name: 'list-user'}">
            <i class="fa fa-eercast" aria-hidden="true"></i> <span>{{ $t('menu.userList') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('role') ? 'active' : ''">
          <router-link :to="{name: 'list-role'}">
            <i class="fa fa-eercast" aria-hidden="true"></i> <span>{{ $t('menu.roleList') }}</span>
          </router-link>
        </li>
        <li :class="$route.path.includes('permission') ? 'active' : ''">
          <router-link :to="{name: 'list-permission'}">
            <i class="fa fa-eercast" aria-hidden="true"></i> <span>{{ $t('menu.permissionList') }}</span>
          </router-link>
        </li>
      </ul>
    </section>
    <!-- /.sidebar -->
  </aside>
</template>

<script>
  import {mapGetters} from 'vuex'

  export default {
    name: 'AsoradevNavbar',
    data() {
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
