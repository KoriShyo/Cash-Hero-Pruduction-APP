<template>
  <aside id="slider" class="main-sidebar">
    <section class="sidebar">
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
      <ul class="sidebar-menu tree" data-widget="tree">
        <li class="header">{{ $t('label.mainFeatures') }}</li>
        <li :class="$route.name === 'Dashboard' ? 'active' : ''">
          <router-link :to="{name: 'Dashboard'}">
            <i class="fa fa-home"></i> <span>{{ $t('menu.dashboard') }}</span>
          </router-link>
        </li>
        <template v-if="can(['list-applicant'])">
          <li :class="$route.path.includes('applicant') ? 'active' : ''">
            <router-link :to="{name: 'list-applicant'}">
              <i class="fa fa-file-text-o"></i> <span>{{ $t('menu.applicant') }}
              <small class="label pull-right bg-green">Pending</small>
            </span>
            </router-link>
          </li>
        </template>
        <template v-if="can(['list-draft'])">
          <li :class="$route.path.includes('draft') ? 'active' : ''">
            <router-link :to="{name: 'list-draft'}">
              <i class="fa fa-pencil-square-o"></i> <span>{{ $t('menu.draft') }}</span>
            </router-link>
          </li>
        </template>
        <template v-if="can(['list-client'])">
          <li :class="$route.path.includes('client') ? 'active' : ''">
            <router-link :to="{name: 'list-client'}">
              <i class="fa fa-user"></i> <span>{{ $t('menu.borrower') }}</span>
            </router-link>
          </li>
        </template>
        <template v-if="can(['list-reject'])">
          <li :class="$route.path.includes('cancelled') ? 'active' : ''">
            <router-link :to="{name: 'list-cancelled'}">
              <i class="fa fa-ban"></i> <span>{{ $t('menu.cancelled') }}</span>
            </router-link>
          </li>
        </template>
        <template v-if="can(['list-reject'])">
          <li :class="$route.path.includes('rejected') ? 'active' : ''">
            <router-link :to="{name: 'list-rejected'}">
              <i class="fa fa-times-circle-o"></i> <span>{{ $t('menu.rejected') }}</span>
            </router-link>
          </li>
        </template>
        <template v-if="can(['list-trash'])">
          <li :class="$route.path.includes('trashed') ? 'active' : ''">
            <router-link :to="{name: 'list-trashed'}">
              <i class="fa fa-trash"></i> <span>{{ $t('menu.trash') }}</span>
            </router-link>
          </li>
        </template>
        <li class="header" v-if="showLoanHeader">{{ $t('label.loan') }}</li>
        <template v-if="can(['list-payday-loan'])">
          <li :class="$route.path.includes('pay-day-loan') ? 'active' : ''">
            <router-link to="/admin/loan/pay-day-loan">
              <i class="fa fa-balance-scale"></i> <span>{{ $t('menu.payDayLoan') }}</span>
            </router-link>
          </li>
        </template>
        <template v-if="can(['list-personal-loan'])">
          <li :class="$route.path.includes('personal-loan') ? 'active' : ''">
            <router-link to="/admin/loan/personal-loan">
              <i class="fa fa-balance-scale"></i> <span>{{ $t('menu.personalLoan') }}</span>
            </router-link>
          </li>
        </template>
        <template v-if="can(['list-pawn-loan'])">
          <li :class="$route.path.includes('pawn-loan') ? 'active' : ''">
            <router-link :to="{name: 'list-pawn-loan'}">
              <i class="fa fa-balance-scale"></i> <span>{{ $t('menu.pawnLoan') }}</span>
            </router-link>
          </li>
        </template>
        <template v-if="can(['list-purchasing-loan'])">
          <li :class="$route.path.includes('purchasing-loan') ? 'active' : ''">
            <router-link :to="{name: 'list-purchasing-loan'}">
              <i class="fa fa-balance-scale"></i> <span>{{ $t('menu.purchasingLoan') }}</span>
            </router-link>
          </li>
        </template>
        <li class="header" v-if="showInvestReferralHeader">{{ $t('label.investAndReferral') }}</li>
        <template v-if="can(['list-invest'])">
          <li :class="$route.path.includes('invest') ? 'active' : ''">
            <router-link to="/admin/invest">
              <i class="fa fa-bank"></i> <span>{{ $t('menu.invest') }}</span>
            </router-link>
          </li>
        </template>
        <template v-if="can(['list-referral'])">
          <li :class="$route.path.includes('referral') ? 'active' : ''">
            <router-link to="/admin/referral">
              <i class="fa fa-paper-plane"></i> <span>{{ $t('menu.referral') }}</span>
            </router-link>
          </li>
        </template>
        <li class="header" v-if="showInterestRateHeader">{{ $t('label.interestRate') }}</li>
        <template v-if="can(['list-payday-rate'])">
          <li :class="$route.path.includes('pay-day-interest-rate') ? 'active' : ''">
            <router-link to="/admin/pay-day-interest-rate">
              <i class="fa fa-money"></i> <span>{{ $t('menu.payDayLoanRate') }}</span>
            </router-link>
          </li>
        </template>
        <template v-if="can(['list-personal-rate'])">
          <li :class="$route.path.includes('personal-interest-rate') ? 'active' : ''">
            <router-link to="/admin/personal-interest-rate">
              <i class="fa fa-money"></i> <span>{{ $t('menu.personalLoanRate') }}</span>
            </router-link>
          </li>
        </template>
        <template v-if="can(['list-pawn-interest-rate'])">
          <li :class="$route.meta && $route.meta.groups && $route.meta.groups.includes('pawn-interest-rate') ? 'active' : ''">
            <router-link :to="{name: 'list-pawn-interest-rate'}">
              <i class="fa fa-money"></i> <span>{{ $t('menu.pawnInterestRate') }}</span>
            </router-link>
          </li>
        </template>
        <template v-if="can(['list-purchasing-interest-rate'])">
          <li :class="$route.meta && $route.meta.groups && $route.meta.groups.includes('purchasing-interest-rate') ? 'active' : ''">
            <router-link :to="{name: 'list-purchasing-interest-rate'}">
              <i class="fa fa-money"></i> <span>{{ $t('menu.purchasingInterestRate') }}</span>
            </router-link>
          </li>
        </template>
        <template v-if="can(['list-membership'])">
          <li :class="$route.path.includes('membership') ? 'active' : ''">
            <router-link to="/admin/membership">
              <i class="fa fa-id-card-o" aria-hidden="true"></i> <span>{{ $t('menu.membership') }}</span>
            </router-link>
          </li>
        </template>
        <template v-if="can(['list-background'])">
          <li :class="$route.path.includes('background') ? 'active' : ''">
            <router-link :to="{name: 'list-background'}">
              <i class="fa fa-play-circle" aria-hidden="true"></i> <span>{{ $t('menu.background') }}</span>
            </router-link>
          </li>
        </template>
        <template v-if="can(['list-profile-scoring'])">
          <li :class="$route.path.includes('profile-scoring') ? 'active' : ''">
            <router-link to="/admin/profile-scoring">
              <i class="fa fa-eercast" aria-hidden="true"></i> <span>{{ $t('menu.profileScoring') }}</span>
            </router-link>
          </li>
        </template>
        <template v-if="can(['list-assign-loan-officer'])">
          <li :class="$route.path.includes('assign-loan-officer') ? 'active' : ''">
            <router-link to="/admin/assign-loan-officer">
              <i class="fa fa-user-secret" aria-hidden="true"></i> <span>{{ $t('menu.assignLoanOfficer') }}</span>
            </router-link>
          </li>
        </template>
        <li class="header" v-if="showAdministrationHeader">{{ $t('string.administration') }}</li>
        <template v-if="can(['list-user'])">
          <li :class="$route.path.includes('user') ? 'active' : ''">
            <router-link :to="{name: 'list-user'}">
              <i class="fa fa-circle-o" aria-hidden="true"></i> <span>{{ $t('menu.userList') }}</span>
            </router-link>
          </li>
        </template>
        <template v-if="can(['list-role'])">
          <li :class="$route.path.includes('role') ? 'active' : ''">
            <router-link :to="{name: 'list-role'}">
              <i class="fa fa-circle-o" aria-hidden="true"></i> <span>{{ $t('menu.roleList') }}</span>
            </router-link>
          </li>
        </template>
        <template v-if="can(['list-permission'])">
          <li :class="$route.path.includes('permission') ? 'active' : ''">
            <router-link :to="{name: 'list-permission'}">
              <i class="fa fa-circle-o" aria-hidden="true"></i> <span>{{ $t('menu.permissionList') }}</span>
            </router-link>
          </li>
        </template>
      </ul>
    </section>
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
      ]),
      showLoanHeader() {
        let permissions = [
          'list-payday-loan',
          'list-personal-loan',
        ]
        return this.can(permissions)
      },
      showInvestReferralHeader() {
        let permissions = [
          'list-invest',
          'list-referral',
        ]
        return this.can(permissions)
      },
      showInterestRateHeader() {
        let permissions = [
          'list-payday-rate',
          'list-personal-rate',
          'list-background',
          'list-membership',
          'list-profile-scoring',
        ]
        return this.can(permissions)
      },
      showAdministrationHeader() {
        let permissions = [
          'list-user',
          'list-role',
          'list-permission',
        ]
        return this.can(permissions)
      }
    }
  }
</script>
