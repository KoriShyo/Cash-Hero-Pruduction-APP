export default {
  install(Vue, options) {
    Vue.mixin({
      data () {
        return {
          roles: [],
          permissions: [],
          superAdmins: ['admin']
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
        }
      },
      methods: {
        clearEventHandlers(classNames) {
          if (classNames.length > 0) {
            classNames.map((className) => {
              return $(document).off('click', className)
            })
          }
        },
        onResponseError(error) {
          console.log(error)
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
