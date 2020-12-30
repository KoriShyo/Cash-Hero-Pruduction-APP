import Vue from 'vue'
import Router from 'vue-router'
import {pagesRouter} from "./routers/primaryPagesRouter";
import {secondaryPagesRouter} from "./routers/secondaryPagesRouter";
import {errorsRouter} from "./routers/errors";

Vue.use(Router)

const router = new Router({
  mode: 'history',
  base: process.env.BASE_URL,
  routes: [
    pagesRouter,
    secondaryPagesRouter,
    errorsRouter,
  ]
})

router.beforeEach((to, from, next) => {
  const _token = localStorage.getItem('token')
  const fromRoutePath = from.path

  if (_token) {
    if (to.name === 'Login') {
      router.push({name: 'Dashboard'})
    } else {
      next()
    }
  } else {
    localStorage.setItem('fromRoutePath', fromRoutePath === '/' || fromRoutePath === '/register' ? '/admin/dashboard' : fromRoutePath)
    if (to.name === 'Login' || to.name === 'Register') {
      next()
    } else {
      router.push({name: 'Login'})
    }
  }
})

export default router
