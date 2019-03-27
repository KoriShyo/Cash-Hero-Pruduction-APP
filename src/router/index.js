import Vue from 'vue'
import Router from 'vue-router'

// layout
import Primary from './../layouts/Primary'
import Secondary from './../layouts/Secondary'
import Dashboard from './../pages/Dashboard'

// borrow
import BorrowLayout from './../pages/borrows/Index'
import Borrower from './../pages/borrows/Borrower'
import Applicant from './../pages/borrows/Applicant'
import Rejected from './../pages/borrows/Rejected'
import BorrowerShow from './../pages/borrows/Show'
import BorrowerEdit from './../pages/borrows/Edit'

// invest
import InvestLayout from './../pages/invests/Index'
import InvestList from './../pages/invests/List'
import InvestEdit from './../pages/invests/Edit'
import InvestShow from './../pages/invests/Show'

// referral
import ReferralLayout from './../pages/referrals/Index'
import ReferralList from './../pages/referrals/List'
import ReferralShow from './../pages/referrals/Show'
import ReferralEdit from './../pages/referrals/Edit'

// auth
import Login from './../pages/auth/Login'
import Register from './../pages/auth/Register'

// user
import UserLayout from '../pages/users/Layout'
import UserIndex from '../pages/users/Index'

// errors
import NotFoundPage from './../pages/errors/404'

// import store
// import store from './../vuex/store'

Vue.use(Router)

const router = new Router({
  mode: 'history',
  routes: [
    {
      path: '/admin',
      name: 'Primary',
      component: Primary,
      redirect: '/',
      children: [
        {
          path: '',
          name: 'Dashboard',
          component: Dashboard
        },
        {
          path: 'borrow',
          component: BorrowLayout,
          redirect: '',
          children: [
            {
              path: '',
              name: 'Borrow',
              component: Borrower
            },
            {
              path: 'applicant',
              name: 'Applicant',
              component: Applicant
            },
            {
              path: 'rejected',
              name: 'Rejected',
              component: Rejected
            },
            {
              path: 'show/:id',
              name: 'BorrowerShow',
              component: BorrowerShow
            },
            {
              path: 'edit/:id',
              name: 'BorrowerEdit',
              component: BorrowerEdit
            }
          ]
        },
        {
          path: 'invest',
          component: InvestLayout,
          redirect: '',
          children: [
            {
              path: '',
              name: 'Invest',
              component: InvestList
            },
            {
              path: 'edit/:id',
              name: 'InvestEdit',
              component: InvestEdit
            },
            {
              path: ':id/show',
              name: 'InvestShow',
              component: InvestShow
            }
          ]
        },
        {
          path: 'referral',
          component: ReferralLayout,
          redirect: '',
          children: [
            {
              path: '',
              name: 'Referral',
              component: ReferralList
            },
            {
              path: 'edit/:id',
              name: 'ReferralEdit',
              component: ReferralEdit
            },
            {
              path: 'show/:id',
              name: 'ReferralShow',
              component: ReferralShow
            }
          ]
        },
        {
          path: 'user',
          name: 'UserLayout',
          component: UserLayout,
          redirect: '/',
          children: [
            {
              path: '',
              name: 'Profile',
              component: UserIndex
            }
          ]
        }
      ]
    },
    {
      path: '/',
      name: 'Secondary',
      component: Secondary,
      redirect: '/',
      children: [
        {
          path: '',
          name: 'Login',
          component: Login
        },
        {
          path: 'register',
          name: 'Register',
          component: Register
        }
      ]
    },
    {
      path: '*',
      name: 'PageNotFound',
      component: NotFoundPage
    }
  ],
  linkActiveClass: 'active'
})

router.beforeEach((to, from, next) => {
  var _token = localStorage.getItem('token')
  if (_token === null || _token === undefined) {
    if (to.name === 'Login' || to.name === 'Register') {
      next()
    } else {
      router.push({name: 'Login'})
    }
  } else {
    if (to.name === 'Login') {
      router.push({name: 'Dashboard'})
    } else {
      next()
    }
  }
})

export default router
