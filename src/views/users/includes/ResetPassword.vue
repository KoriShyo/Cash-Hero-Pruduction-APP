<template>
  <div class="reset-password">
    <div class="row">
      <div class="col-md-12">
        <form method="POST" action="/">
          <div
            class="form-group row"
            :class="{'has-error' : validations['old_password'] }">
            <label for="email" class="col-md-4 col-form-label text-md-right">{{ $t('label.oldPassword') }}</label>
            <div class="col-md-6">
              <input id="email"
                     type="password"
                     v-model="user.old_password"
                     :placeholder="$t('label.oldPassword')"
                     class="form-control"
                     name="email" autofocus>
              <template v-if="validations['old_password']">
                <span class="help-block" role="alert">
                  <strong>{{ validations['old_password'][0] }}</strong>
              </span>
              </template>
            </div>
          </div>

          <div
            class="form-group row"
            :class="{'has-error' : validations['password']}">
            <label for="password" class="col-md-4 col-form-label text-md-right">{{ $t('label.password') }}</label>
            <div class="col-md-6">
              <input id="password"
                     type="password"
                     v-model="user.password"
                     :placeholder="$t('label.password')"
                     class="form-control"
                     name="password">
              <template v-if="validations['password']">
                <span class="help-block" role="alert">
                  <strong>{{ validations['password'][0] }}</strong>
              </span>
              </template>
            </div>
          </div>

          <div
            class="form-group row"
            :class="{' has-error' : validations['password']}">
            <label for="password-confirm"
                   class="col-md-4 col-form-label text-md-right">{{ $t('label.confirmPassword') }}</label>
            <div class="col-md-6">
              <input id="password-confirm"
                     v-model="user.password_confirmation"
                     type="password"
                     :placeholder="$t('label.confirmPassword')"
                     class="form-control"
                     name="password_confirmation">
              <template v-if="validations['password']">
                <span class="help-block" role="alert">
                  <strong>{{ validations['password'][0] }}</strong>
              </span>
              </template>
            </div>
          </div>

          <div class="form-group row">
            <div class="col-md-4"></div>
            <div class="col-md-6">
              <button type="submit"
                      @click="resetPassword"
                      class="btn btn-primary">{{ $t('button.resetPassword') }}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import {mapActions} from 'vuex'

export default {
  name: 'ResetPassword',
  data() {
    return {
      user: {
        password: '',
        old_password: '',
        password_confirmation: ''
      },
      validations: {}
    }
  },
  methods: {
    ...mapActions([
      'setToken'
    ]),
    resetPassword(e) {
      this.validations = {}
      e.preventDefault()
      this.$isLoading(true)
      this.$axios.post(process.env.VUE_APP_API + '/api/auth/reset-password', this.user)
        .then((response) => {
          this.$isLoading(false)
          if (response.data.code === 1) {
            const token = response.data.token_type + ' ' + response.data.access_token
            this.setToken(token)
            this.$axios.defaults.headers.common['Authorization'] = token
            this.$router.push({name: 'Dashboard'})
          } else {
            this.validations = response.data.message
          }
        })
    }
  }
}
</script>

<style scoped>
.reset-password {
  padding: 10px;
}

.text-md-right {
  text-align: right;
}
</style>
