<template>
  <role-form :role="role"
             :validations="validations"
             :title="$t('label.newRole')"
             @submit="onSubmit"></role-form>
</template>

<script>
  import RoleForm from './Form'

  export default {
    name: "CreateRole",
    metaInfo() {
      return {
        title: this.$t('string.createNewRole'),
        titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
      }
    },
    components: {
      RoleForm
    },
    data() {
      return {
        validations: null,
        role: undefined
      }
    },
    methods: {
      onSubmit(role) {
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/role/store', {
          'name': role.name,
          'guard_name': 'web',
          'permissions': role.permissions.map(permission => (
            {
              id: permission.id,
              name: permission.name
            }
          )),
          'display_name_en': role.display_name_en,
          'display_name_km': role.display_name_km,
        })
          .then((response) => {
            this.$swal(this.$t('label.swal.success'), this.$t('label.roleCreated'), 'success')
              .then(() => {
                this.$router.back()
              })
          }).catch((error) => {
          if (error.response.status === 422) {
            this.validations = error.response.data.errors
          }
          this.onResponseError(error)
        })
      },
    }
  }
</script>

<style scoped>

</style>
