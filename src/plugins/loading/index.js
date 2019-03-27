/* eslint-disable new-cap */
import indexVue from './AsoradevLoading.vue'

function plugin (Vue, options) {
  var myPluginVue = Vue.extend(indexVue)
  var vm = new myPluginVue({
    data: {
      isLoading: false
    }
  }).$mount()
  document.body.appendChild(vm.$el)

  Vue.prototype.$isLoading = function (isLoading) {
    vm.changeStatus(isLoading)
  }
}

export default plugin
