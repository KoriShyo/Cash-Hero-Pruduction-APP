import './libraries/stylesheets'
import './libraries/scripts'

import Vue from 'vue'
import axios from 'axios'
import App from './App.vue'
import router from './router'
import store from './store/store'
import './registerServiceWorker'
import BootstrapVue from 'bootstrap-vue'
import Meta from 'vue-meta'
import {i18n} from './locale'
import loading from './plugins/loading/index'

Vue.config.productionTip = false
Vue.prototype.$axios = axios
Vue.use(BootstrapVue)
Vue.use(Meta)
Vue.use(loading)

// vue moment js
const moment = require('moment')
require('moment/locale/en-au')
Vue.use(require('vue-moment'), {
  moment
})

new Vue({
  router,
  store,
  i18n,
  render: function (h) { return h(App) }
}).$mount('#app')
