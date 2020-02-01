export default {
  install(Vue, options) {
    Vue.mixin({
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
        }
      }
    })
  }
}
