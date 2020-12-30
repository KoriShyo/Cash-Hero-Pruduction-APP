import './libraries/stylesheets'
import './libraries/scripts'

import Vue from 'vue'
import axios from 'axios'
import App from './App.vue'
import router from './router'
import store from './store/store'
// import './registerServiceWorker'
import Meta from 'vue-meta'
import {i18n} from './locale'
import loading from 'vuejs-loading-screen'
import VueToastr from '@deveodk/vue-toastr'
import VueSweetalert2 from 'vue-sweetalert2'
import VCharts from 'v-charts'
import cashhero from './plugins/cashhero'
import HighchartsVue from 'highcharts-vue'
import vueNumeralFilterInstaller from 'vue-numeral-filter'
import Multiselect from 'vue-multiselect'
import XBackend from 'x-backend'

Vue.config.productionTip = false
Vue.prototype.$axios = axios
Vue.use(Meta)
Vue.use(loading)
Vue.use(VueSweetalert2)
Vue.use(VCharts)
Vue.use(cashhero)
Vue.use(HighchartsVue)
Vue.use(vueNumeralFilterInstaller, {locale: 'en-gb'})
Vue.use(XBackend)


// vue moment js
const moment = require('moment')
require('moment/locale/en-au')
Vue.use(require('vue-moment'), {
  moment
})
Vue.use(VueToastr, {
  defaultPosition: 'toast-top-right',
  defaultType: 'info',
  defaultTimeout: 6000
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
  if (error.response && error.response.status && error.response.status === 401) {
    localStorage.removeItem('permissions')
    localStorage.removeItem('roles')
    localStorage.removeItem('user')
    // localStorage.removeItem('token')
    store.commit('auth/setExpiredSession', true)
    router.push({path: ''})
  }
  return Promise.reject(error)
})

const token = localStorage.getItem('token')
if (token != null) {
  axios.defaults.headers.common['Authorization'] = token
  axios.defaults.headers.common['Accept'] = 'application/json'
}

// register globally
Vue.component('multiselect', Multiselect)

Vue.prototype.$base_api = process.env.VUE_APP_API

new Vue({
  router,
  store,
  i18n,
  render: function (h) {
    return h(App)
  }
}).$mount('#app')
