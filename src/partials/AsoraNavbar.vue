<template>
  <aside id="slider" class="main-sidebar">
    <section class="sidebar" v-if="currentUser">
      <div class="user-panel">
        <div class="pull-left image">
          <img :src="userAvatar" class="img-circle" alt="User Image">
        </div>
        <div class="pull-left info">
          <p>{{ currentUser.name }}</p>
          <a href="javascript:void(0)">
            <i class="fa fa-circle"
               :style="`color:green`"></i> Online</a>
        </div>
      </div>
      <ul class="sidebar-menu">
        <template v-for="(menu, key) in menus">
          <template v-if="menu.route === null && menu.children === null">
            <template v-if="can(menu.permissions) && hasRoles(menu.roles)">
              <li class="header" :key="key">{{ menu.label }}</li>
            </template>
          </template>
          <template v-else-if="menu.route !== null && menu.children === null">
            <template v-if="can(menu.permissions) && hasRoles(menu.roles)">
              <li :class="{active: $route.name === menu.route.name}" :key="key">
                <router-link :to="menu.route">
                  <i :class="menu.icon"></i> <span>{{ menu.label }}</span>
                </router-link>
              </li>
            </template>
          </template>
          <template v-else>
            <template v-if="can(menu.permissions) && hasRoles(menu.roles)">
              <tree-menu :menu="menu" :key="key"></tree-menu>
            </template>
          </template>
        </template>
      </ul>
    </section>
  </aside>
</template>

<script>
import TreeMenu from "@/components/TreeMenu"
import {mapGetters} from 'vuex'

export default {
  name: 'AsoradevNavbar',
  components: {
    TreeMenu
  },
  data() {
    return {
      apiUrl: process.env.VUE_APP_API
    }
  },
  computed: {
    ...mapGetters([
      'currentUser'
    ]),
    menus() {
      return [
        {
          label: this.$t('menu.dashboard'),
          route: null,
          icon: null,
          children: null,
          permissions: [this.$Permissions.backend.manage]
        },
        {
          label: this.$t('menu.dashboard'),
          route: {name: 'Dashboard'},
          icon: 'fa fa-home',
          children: null,
          permissions: [this.$Permissions.backend.manage]
        },
        {
          label: this.$t('menu.applicant'),
          route: {name: 'list-applicant'},
          icon: 'fa fa-file-text-o',
          children: null,
          permissions: [this.$Permissions.backend.manage]
        },
        {
          label: this.$t('menu.draft'),
          route: {name: 'list-draft'},
          icon: 'fa fa-pencil-square-o',
          children: null,
          permissions: [this.$Permissions.backend.manage]
        },
        {
          label: this.$t('menu.borrower'),
          route: {name: 'list-client'},
          icon: 'fa fa-user',
          children: null,
          permissions: [this.$Permissions.backend.manage]
        },
        {
          label: this.$t('menu.cancelled'),
          route: {name: 'list-cancelled'},
          icon: 'fa fa-ban',
          children: null,
          permissions: [this.$Permissions.backend.manage]
        },
        {
          label: this.$t('menu.trash'),
          route: {name: 'list-trash'},
          icon: 'fa fa-trash',
          children: null,
          permissions: [this.$Permissions.backend.manage]
        },
        {
          label: this.$t('label.loan'),
          route: null,
          icon: 'fa fa-balance-scale',
          permissions: [this.$Permissions.backend.setting.manage],
          children: [
            {
              label: this.$t('menu.payDayLoan'),
              route: {name: 'PayDayLoanList'},
              permissions: [this.$Permissions.backend.setting.user.list]
            },
            {
              label: this.$t('menu.personalLoan'),
              route: {name: 'PersonalLoanList'},
              permissions: [this.$Permissions.backend.setting.role.list]
            },
            {
              label: this.$t('menu.pawnLoan'),
              route: {name: 'list-pawn-loan'},
              permissions: [this.$Permissions.backend.setting.permission.list]
            },
            {
              label: this.$t('menu.purchasingLoan'),
              route: {name: 'list-purchasing-loan'},
              permissions: [this.$Permissions.backend.setting.gender.list]
            }
          ]
        },
        {
          label: this.$t('label.interestRate'),
          route: null,
          icon: 'fa fa-money',
          permissions: [this.$Permissions.backend.setting.manage],
          children: [
            {
              label: this.$t('menu.payDayLoanRate'),
              route: {name: 'InterestRate'},
              permissions: [this.$Permissions.backend.setting.user.list]
            },
            {
              label: this.$t('menu.personalLoanRate'),
              route: {name: 'PersonalLoanInterestRateList'},
              permissions: [this.$Permissions.backend.setting.role.list]
            },
            {
              label: this.$t('menu.pawnInterestRate'),
              route: {name: 'list-pawn-interest-rate'},
              permissions: [this.$Permissions.backend.setting.permission.list]
            },
            {
              label: this.$t('menu.purchasingInterestRate'),
              route: {name: 'list-purchasing-interest-rate'},
              permissions: [this.$Permissions.backend.setting.gender.list]
            }
          ]
        },
        {
          label: this.$t('label.investAndReferral'),
          route: null,
          icon: null,
          children: null,
          permissions: [this.$Permissions.backend.setting.manage]
        },
        {
          label: this.$t('menu.invest'),
          route: {name: 'Invest'},
          icon: 'fa fa-bank',
          children: null,
          permissions: [this.$Permissions.backend.manage]
        },
        {
          label: this.$t('menu.referral'),
          route: {name: 'Referral'},
          icon: 'fa fa-paper-plane',
          children: null,
          permissions: [this.$Permissions.backend.manage]
        },
        {
          label: this.$t('menu.system'),
          route: null,
          icon: null,
          children: null,
          permissions: [this.$Permissions.backend.setting.manage]
        },
        {
          label: this.$t('menu.settings'),
          route: null,
          icon: 'fa fa-cog',
          permissions: [this.$Permissions.backend.setting.manage],
          children: [
            {
              label: this.$t('menu.membership'),
              route: {name: 'list-background'},
              permissions: [this.$Permissions.backend.setting.user.list]
            },
            {
              label: this.$t('menu.background'),
              route: {name: 'list-background'},
              permissions: [this.$Permissions.backend.setting.user.list]
            },
            {
              label: this.$t('menu.profileScoring'),
              route: {name: 'list-role'},
              permissions: [this.$Permissions.backend.setting.role.list]
            },
            {
              label: this.$t('menu.assignLoanOfficer'),
              route: {name: 'list-permission'},
              permissions: [this.$Permissions.backend.setting.permission.list]
            }
          ]
        },
        {
          label: this.$t('menu.administrator'),
          route: null,
          icon: 'fa fa-code',
          permissions: [this.$Permissions.backend.setting.manage],
          children: [
            {
              label: this.$t('menu.userList'),
              route: {name: 'list-user'},
              permissions: [this.$Permissions.backend.setting.user.list]
            },
            {
              label: this.$t('menu.roleList'),
              route: {name: 'list-role'},
              permissions: [this.$Permissions.backend.setting.role.list]
            },
            {
              label: this.$t('menu.permissionList'),
              route: {name: 'list-permission'},
              permissions: [this.$Permissions.backend.setting.permission.list]
            }
          ]
        }
      ]
    }
  }
}
</script>
