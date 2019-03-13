import Vue from 'vue'
import Router from 'vue-router'
import Primary from './../layouts/Primary'
import Secondary from './../layouts/Secondary'
import Dashboard from './../pages/Dashboard'
import Borrow from './../pages/Borrow'
import Invest from './../pages/Invest'
import Referral from './../pages/Referral'

// auth
import Login from './../pages/auth/Login'
import Register from './../pages/auth/Register'

// errors
import NotFoundPage from './../pages/errors/404'

// import store
import store from './../vuex/store'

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
          name: 'Borrow',
          component: Borrow
        },
        {
          path: 'invest',
          name: 'Invest',
          component: Invest
        },
        {
          path: 'referral',
          name: 'Referral',
          component: Referral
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
  var _token = store.state.user.main.token
  if (_token === null) {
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
