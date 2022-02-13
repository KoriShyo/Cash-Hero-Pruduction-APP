<template>
  <div class="register-box">
    <div class="register-logo">
      <p class="text-center">
        <img
          src="/img/icon.png"
          alt="Logo"
        >
      </p>
    </div>

    <div class="register-box-body">
      <p class="login-box-msg">
        {{ $t('strings.register') }}
      </p>
      <form
        action="javascript:void(0)"
        method="post"
      >
        <div :class="'form-group ' + (validations !== null && validations.hasOwnProperty('name') ? 'has-error' : '')">
          <input
            type="text"
            v-model="credentials.name"
            class="form-control"
            :placeholder="$t('fields.name')"
          >
          <span
            class="label-error"
            v-if="validations !== null && validations.hasOwnProperty('name')"
          >
            {{ validations['name'][0] }}
          </span>
        </div>
        <div :class="'form-group ' + (validations !== null && validations.hasOwnProperty('email') ? 'has-error' : '')">
          <input
            type="text"
            v-model="credentials.email"
            class="form-control"
            :placeholder="$t('fields.email')"
          >
          <span
            class="label-error"
            v-if="validations !== null && validations.hasOwnProperty('email')"
          >
            {{ validations['email'][0] }}
          </span>
        </div>
        <div :class="'form-group ' + (validations !== null && validations.hasOwnProperty('password') ? 'has-error' : '')">
          <input
            type="password"
            v-model="credentials.password"
            class="form-control"
            :placeholder="$t('fields.password')"
          >
          <span
            class="label-error"
            v-if="validations !== null && validations.hasOwnProperty('password')"
          >
            {{ validations['password'][0] }}
          </span>
        </div>
        <div :class="'form-group ' + (validations !== null && validations.hasOwnProperty('password_confirmation') ? 'has-error' : '')">
          <input
            type="password"
            class="form-control"
            v-model="credentials.password_confirmation"
            :placeholder="$t('fields.retypePassword')"
          >
          <span
            class="label-error"
            v-if="validations !== null && validations.hasOwnProperty('password_confirmation')"
          >
            {{ validations['password_confirmation'][0] }}
          </span>
        </div>
        <div class="row">
          <div class="col-xs-12">
            <button
              type="submit"
              @click="onClickRegister"
              class="btn btn-primary btn-block btn-flat margin-bottom"
            >
              {{ $t('button.register') }}
            </button>
            <router-link :to="{name: 'login'}">
              {{ $t('label.back') }}
            </router-link>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Register',
  metaInfo () {
    return {
      title: this.$t('string.register'),
      titleTemplate: '%s | ' + process.env.VUE_APP_NAME
    }
  },
  data () {
    return {
      appName: process.env.VUE_APP_NAME,
      credentials: {
        name: '',
        email: '',
        password: '',
        password_confirmation: ''
      },
      validations: null
    }
  },
  methods: {
    onClickRegister () {
      this.$isLoading(true)
      this.isLoginFail = false
      this.validations = null
      this.$axios.post(process.env.VUE_APP_API + '/api/auth/register', this.credentials)
        .then((response) => {
          if (response.data.code === 1) {
            this.$router.push({ name: 'login' })
          }
          if (response.data.code === 402) {
            this.validations = response.data.messages
          }
          this.$isLoading(false)
        }).catch(() => {
          this.$isLoading(false)
        })
    }
  }
}
</script>

<style>
  .register-box {
    box-shadow: 0 10px 30px 5px #ddd;
  }
  .register-logo {
    padding: 20px;
    border-bottom: 1px solid #ddd;
    display: flex;
    align-content: center;
    justify-content: center;
  }
  .register-logo a {
    color: #fff !important;
  }
  .register-logo img {
    max-width: 70%;
  }
</style>
