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
  var _token = localStorage.getItem('token')
  var fromRoutePath = from.path

  if (_token === null || _token === undefined) {
    localStorage.setItem('fromRoutePath', fromRoutePath === '/' || fromRoutePath === '/register' ? '/admin/dashboard' : fromRoutePath)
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
