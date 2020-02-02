<template>
  <div class="box box-primary">
    <div class="box-header with-border">
      <h3 class="box-title">{{ $t('label.resetPassword') }}</h3>
    </div>
    <div class="box-body">
      <div class="form-horizontal">
        <div class="form-group row"
             :class="passwordRequired.required ? ' has-error' : null">
          <label class="col-md-3 control-label required">{{ $t('label.password') }}</label>
          <div class="col-md-9">
            <input type="password"
                   :placeholder="$t('label.password')"
                   class="form-control"
                   v-model="user.password"/>
            <template v-if="passwordRequired.required">
              <span class="label-error">{{ passwordRequired.message }}</span>
            </template>
          </div>
        </div>

        <div class="form-group row">
          <div class="col-md-offset-3 col-md-9">
            <button class="btn btn-primary btn-sm margin-r-5"
                    @click="restPassword">
              {{ $t('button.resetPassword') }}
            </button>
            <asora-back-button/>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import AsoraBackButton from "../../../components/AsoraBackButton"

  export default {
    name: "ResetPassword",
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: 'Reset Password | %s'
    },
    components: {AsoraBackButton},
    data() {
      return {
        user: {},
        permissions: [],
        roles: [],
        validations: null,
      }
    },
    methods: {
      restPassword() {
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/user/reset-password', {
          password: this.user.password,
          user_id: this.$route.params.user_id,
        }).then((res) => {
          this.onResponseSuccess()
          this.$router.push({name: 'list-user'})
        }).catch((error) => {
          if (error.response.status === 422) {
            this.validations = error.response.data.errors
          } else {
            this.validations = null
            this.onResponseError(error)
          }
        })
      },
    },
    computed: {
      passwordRequired() {
        if (this.validations !== null && this.validations.hasOwnProperty('password')) {
          return {
            required: true,
            message: this.validations['password'][0]
          }
        }
        return {
          required: false,
          message: null
        }
      },
    },
    created() {
      if (!this.can(['reset-password-user'])) {
        this.showAccessDenied()
        this.$router.back()
      }
    }
  }
</script>

<style scoped>

</style>
