// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import './lib/css'
import './lib/script'
import './lib/global'
import '@deveodk/vue-toastr/dist/@deveodk/vue-toastr.css'

import Vue from 'vue'
import App from './App'
import router from './router'
import EventBus from './lib/eventBus.js'
import axios from 'axios'
import {i18n} from './locale'
import Meta from 'vue-meta'
import store from './vuex/store'
import loading from './plugins/loading/index'
import VueToastr from '@deveodk/vue-toastr'
import VueSweetalert2 from 'vue-sweetalert2'

Vue.use(VueSweetalert2)

// vue moment js
const moment = require('moment')
require('moment/locale/en-au')

Vue.use(require('vue-moment'), {
  moment
})

Vue.use(VueToastr, {
  defaultPosition: 'toast-top-right',
  defaultType: 'info',
  defaultTimeout: 1000
})

// Add a request interceptor
axios.interceptors.request.use(function (config) {
  // Do something before request is sent
  return config
}, function (error) {
  // Do something with request error
  return Promise.reject(error)
})

// Add a response interceptor
axios.interceptors.response.use(function (response) {
  // Do something with response data
  return response
}, function (error) {
  // Do something with response error
  if (error.response.status === 401) {
    alert('Expired Token!!!')
    localStorage.removeItem('token')
    router.push({name: 'Login'})
  }
  return Promise.reject(error)
})

Vue.prototype.$bus = EventBus
Vue.prototype.$axios = axios

Vue.use(Meta)
Vue.use(loading)

/* eslint-disable no-new */
new Vue({
  el: '#app',
  router,
  store,
  template: '<App/>',
  i18n,
  components: {
    App
  }
})
