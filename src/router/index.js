import Vue from 'vue'
import Router from 'vue-router'
import Home from './../pages/Home'
import About from './../pages/About'

// errors
import NotFoundPage from './../pages/errors/404'

Vue.use(Router)

export default new Router({
  mode: 'history',
  routes: [
    {
      path: '/',
      name: 'Home',
      component: Home
    },
    {
      path: '/about',
      name: 'About',
      component: About
    },
    {
      path: '*',
      name: 'PageNotFound',
      component: NotFoundPage
    }
  ],
  linkActiveClass: 'active'
})
