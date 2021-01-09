<template>
  <user-form @submit="onSubmit"
             :validations="validations"
             :title="$t('label.newUser')"></user-form>
</template>

<script>
  import UserForm from './Form'

  export default {
    name: "Create",
    metaInfo() {
      return {
        title: this.$t('label.newUser'),
        titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
      }
    },
    components: {
      UserForm
    },
    data() {
      return {
        validations: null
      }
    },
    methods: {
      onSubmit(user) {
        const permissions = user.permissions.map(permission => ({
          id: permission.id,
          name: permission.name
        }))
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/user/store', {
          ...{...user, permissions: permissions}
        }).then((response) => {
          this.$toastr('success', this.$t('string.theRequestHaveBeenProcessed'), this.$t('string.success'))
          this.$router.push({
            name: 'list-user'
          })
        }).catch((error) => {
          if (error.response.status === 422) {
            this.validations = error.response.data.errors
          }
          this.onResponseError(error)
        })
      }
    }
  }
</script>

<style scoped>

</style>
