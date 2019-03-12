import Vue from 'vue'
import Router from 'vue-router'
import Primary from './../layouts/Primary'
import Secondary from './../layouts/Secondary'
import Dashboard from './../pages/Dashboard'
import Home from './../pages/Home'
import About from './../pages/About'

// auth
import Login from './../pages/auth/Login'
import Register from './../pages/auth/Register'

// errors
import NotFoundPage from './../pages/errors/404'

Vue.use(Router)

export default new Router({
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
          path: 'home',
          name: 'Home',
          component: Home
        },
        {
          path: 'about',
          name: 'About',
          component: About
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
