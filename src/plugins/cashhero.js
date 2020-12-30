import {lengthMenu} from "@/plugins/lengthMenu"
import {datePickerLocale} from "@/plugins/datePickerLocale"
import store from "@/store/store"
import {mapState} from 'vuex'

export default {
  install(Vue, options) {
    Vue.prototype.$lengthMenu = lengthMenu
    Vue.prototype.$datepickerlocale = datePickerLocale

    Vue.mixin({
      data() {
        return {
          roles: [],
          permissions: [],
          superAdmins: ['admin', 'administrator']
        }
      },
      computed: {
        labelEdit() {
          return this.$t('label.edit')
        },
        labelDelete() {
          return this.$t('label.delete')
        },
        labelShow() {
          return this.$t('label.show')
        },
        labelAddLoan() {
          return this.$t('label.addLoan')
        },
        labelToBeApplicant() {
          return this.$t('label.toBeApplicant')
        },
        labelApproved() {
          return this.$t('label.approved')
        },
        labelRejected() {
          return this.$t('label.rejected')
        },
        labelRefund() {
          return this.$t('label.refund')
        },
        labelNotPaid() {
          return this.$t('label.notPaid')
        },
        ...mapState({
          userLogged: state => state.user.userData
        }),
        userAvatar () {
          if (this.userLogged && this.userLogged.avatar) {
            return `${process.env.VUE_APP_API}/${this.userLogged.avatar}`
          }
          return '/img/avatar.jpg'
        }
      },
      methods: {
        currentFormat(amount, currency = 'USD') {
          if (amount) {
            return (parseFloat(amount)).toLocaleString('en-US', {
              style: 'currency',
              currency: currency
            })
          }
          return '$0.00'
        },
        onConfirm(options) {
          const self = this
          return new Promise((resolve, reject) => {
            this.$swal.fire(Object.assign({
              title: self.$t('label.swal.title'),
              text: self.$t('label.swal.desc'),
              type: 'warning',
              showCancelButton: true,
              confirmButtonColor: '#3085d6',
              cancelButtonColor: '#d33',
              cancelButtonText: self.$t('label.swal.no'),
              confirmButtonText: self.$t('label.swal.yes')
            }, options)).then((result) => {
              if (result.value) {
                resolve({
                  accept: true
                })
              } else {
                // eslint-disable-next-line prefer-promise-reject-errors
                reject({
                  accept: false
                })
              }
            })
          })
        },
        onDeleted() {
          this.$swal.fire(
            this.$t('string.deleted'),
            this.$t('string.yourDataHasBeenDeleted!'),
            'success'
          )
        },
        clearEventHandlers(classNames) {
          if (classNames.length > 0) {
            classNames.map((className) => {
              return $(document).off('click', className)
            })
          }
        },
        onResponseError(error) {
          if (error.response && error.response.status) {
            let status = error.response.status
            if (status === 403) {
              this.showAccessDenied()
              this.$router.push({name: 'Dashboard'})
            } else {
              if (status === 401) {
                localStorage.removeItem('permissions')
                localStorage.removeItem('roles')
                localStorage.removeItem('user')
                localStorage.removeItem('token')
                localStorage.removeItem('fromRoutePath')
                store.commit('auth/setExpiredSession', true)
                try {
                  this.$router.push({name: 'Login'})
                } catch (e) {}
              } else {
                let message = error.response.data.message
                if (message && message.hasOwnProperty('message_en')) {
                  this.$toastr('error', message['message_' + this.$i18n.locale], this.$t('string.error'))
                } else {
                  this.$toastr('error', message, this.$t('string.error'))
                }
              }
            }
          } else {
            let message = error
            try {
              message = error.response.data.message
            } catch (e) {
            }
            this.$toastr('error', message, this.$t('string.error'))
          }
        },
        onResponseSuccess() {
          this.$toastr('success', this.$t('string.theRequestHaveBeenProcessed'), this.$t('string.success'))
        },
        clearAllEventListener(classes) {
          classes.map(className => $(document).off('click', className))
        },
        can(permissions) {
          if (this.roles.some(role => this.superAdmins.includes(role))) {
            return true
          }
          if (permissions.some(p => this.permissions.includes(p))) {
            return true
          }
          return false
        },
        hasRoles(roles) {
          if (this.roles.some(role => this.superAdmins.includes(role))) {
            return true
          }
          if (roles.some(role => this.roles.includes(role))) {
            return true
          }
          return false
        },
        onRefreshLocalStorage() {
          localStorage.clear()
          this.$router.push({
            name: 'Login'
          })
        },
        showAccessDenied() {
          this.$toastr('error', 'You have no right to access.', 'Access Denied!')
        },
        onAccessDenied(xhr) {
          let message = (JSON.parse(xhr.responseText))['message']
          this.$toastr('error', message, 'Error')
          if (xhr.status === 403) {
            this.$router.push({name: 'Dashboard'})
          }
        }
      },
      mounted() {
        if (localStorage.hasOwnProperty('roles')) {
          this.roles = JSON.parse(localStorage.getItem('roles'))
        } else {
          this.roles = []
        }
        if (localStorage.hasOwnProperty('permissions')) {
          this.permissions = JSON.parse(localStorage.getItem('permissions'))
        } else {
          this.permissions = []
        }
      }
    })
  }
}
