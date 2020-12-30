import Vue from 'vue'
import Router from 'vue-router'
import {pagesRouter} from "./routers/primaryPagesRouter"
import {secondaryPagesRouter} from "./routers/secondaryPagesRouter"
import {errorsRouter} from "./routers/errors"
import store from './store/store'
import axios from "axios"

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

const setNewRoleAndUserPermission = (_token) => {
  const user = store.state.user
  axios.defaults.headers.common['Authorization'] = _token
  axios.defaults.headers.common['Accept'] = 'application/json'

  if (!user.userData) {
    axios.post(process.env.VUE_APP_API + '/api/v1/user/get-roles-and-permissions')
      .then(({data}) => {
        if (data.data) {
          const result = data.data
          store.commit('setUserData', result.user)
          store.commit('setUserRoles', result.roles)
          store.commit('setUserPermissions', result.permissions)
        }
      }).catch((error) => {
      if (error.response.status === 422) {
        this.validations = error.response.data.errors
      }
      this.onResponseError(error)
    })
  }
}

router.beforeEach((to, from, next) => {
  const _token = localStorage.getItem('token')
  const fromRoutePath = from.path

  if (_token) {
    setNewRoleAndUserPermission(_token)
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
