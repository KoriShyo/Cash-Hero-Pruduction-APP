<template>
  <div class="wrapper-login">
    <div class="login-box">
      <div class="login-logo">
        <p class="text-center">
          <img src="/img/icon.png">
        </p>
      </div>
      <div class="login-box-body">
        <p class="login-box-msg">{{ $t('string.login') }} <br><b>CashHero</b></p>
        <div v-if="isLoginFail" class="alert alert-danger alert-dismissible" role="alert">
          <button type="button" class="close" data-dismiss="alert" aria-label="Close"><span
            aria-hidden="true">&times;</span></button>
          {{ messageLoginFail }}
        </div>
        <div v-if="expiredSession" class="alert alert-info alert-dismissible" role="alert">
          <button type="button" class="close" data-dismiss="alert" aria-label="Close"><span
            aria-hidden="true">&times;</span></button>
          {{ $t('stings.yourSessionHaveBeenExpired!') }}
        </div>
        <form action="javascript:void(0)" method="post">
          <div
            :class="'form-group ' + (validations !== null && validations.hasOwnProperty('username') ? 'has-error' : '')">
            <input type="text"
                   v-model="credentials.username"
                   class="form-control"
                   :placeholder="$t('label.username')">
            <span class="label-error"
                  v-if="validations !== null && validations.hasOwnProperty('username')">
            {{  validations['username'][0] }}
          </span>
          </div>
          <div
            :class="'form-group ' + (validations !== null && validations.hasOwnProperty('password') ? 'has-error' : '')">
            <input type="password"
                   class="form-control"
                   v-model="credentials.password"
                   :placeholder="$t('label.password')">
            <span class="label-error"
                  v-if="validations !== null && validations.hasOwnProperty('password')">
            {{  validations['password'][0] }}
          </span>
          </div>
          <div class="row">
            <div class="col-xs-12">
              <button class="btn btn-primary btn-block btn-flat"
                      @click="onClickLogin">
                <i class="fa fa-sign-in"></i> {{ $t('button.signin') }}
              </button>
              <br/>
            </div>
          </div>
        </form>
        <p class="text-center">&copy; {{ $t('string.copyright') }} <b>Cash Hero Financial Co., Ltd</b></p>
      </div>
    </div>
    <div class="version">
      អភិវឌ្ឍន៍ដោយ <a href="https://asorasoft.com" target="_blank">Asorasoft.com</a>
    </div>
  </div>
</template>

<script>
  import {mapActions, mapState} from 'vuex'

  export default {
    name: 'Login',
    metaInfo() {
      return {
        title: this.$t('string.login'),
        titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
      }
    },
    computed: {
      ...mapState({
        user: state => state.user.main,
        expiredSession: state => state.auth.expiredSession
      })
    },
    data() {
      return {
        appName: process.env.VUE_APP_NAME,
        credentials: {
          grant_type: 'password',
          username: '',
          password: '',
          client_id: process.env.VUE_APP_CLIENT_ID,
          client_secret: process.env.VUE_APP_CLIENT_SECRET
        },
        validations: null,
        isLoginFail: false,
        messageLoginFail: this.$t('stings.usernameOrPasswordIsIncorrect!')
      }
    },
    methods: {
      ...mapActions([
        'setToken',
        'setUser',
        'setUserName',
        'setUserAvatar'
      ]),
      onClickLogin(e) {
        e.preventDefault()
        this.$store.commit('auth/setExpiredSession', false)
        this.$isLoading(true)
        this.validations = null
        this.isLoginFail = false
        this.$axios.post(process.env.VUE_APP_API + '/api/auth/login', this.credentials)
          .then((response) => {
            this.$isLoading(false)
            if (response.data.code === 1) {
              window.removeEventListener('keyup', this.onPressEnter)
              let result = response.data.data
              let token = result.token_type + ' ' + result.access_token
              localStorage.setItem('token', token)
              localStorage.setItem('user', JSON.stringify(result.user))
              this.setToken(token)
              this.$axios.defaults.headers.common['Authorization'] = token
              this.$axios.defaults.headers.common['Accept'] = 'application/json'
              this.$axios.defaults.headers.common['X-localization'] = this.$i18n.locale
              this.setUserName(result.user.name)
              this.setUser(result.user)

              let permissions = result.permissions.map(permission => permission.name)
              localStorage.setItem('permissions', JSON.stringify(permissions))
              this.permissions = permissions

              let roles = result.roles.map(role => role.name)
              localStorage.setItem('roles', JSON.stringify(roles))
              this.roles = roles


              localStorage.setItem('roles', JSON.stringify(result.roles.map(role => role.name)))
              this.$router.push({
                path: localStorage.getItem('fromRoutePath') || '/admin/dashboard'
              })
            }
            if (response.data.code === 0) {
              if (!(typeof (response.data.message) === 'string')) {
                this.validations = response.data.message
              } else {
                this.isLoginFail = true
                this.messageLoginFail = response.data.message
              }
            }
          })
          .catch((error) => {
            if (error.response.status === 401) {
              this.isLoginFail = true
            }
          })
          .finally(() => {
            this.$isLoading(false)
          })
      },
      onPressEnter(e) {
        if (e.code === 'Enter') {
          this.onClickLogin(e)
        }
      }
    },
    mounted() {
      this.$isLoading(false)
      window.addEventListener("keyup", this.onPressEnter);
    }
  }
</script>

<style>
  .login-box {
    width: 420px !important;
    border: 1px solid #f1f1f1;
    /*box-shadow: 0px 10px 30px 5px #ddd;*/
  }

  .login-logo {
    padding: 10px;
    border-bottom: 1px solid #f1f1f1;
    display: flex;
    align-content: center;
    justify-content: center;
  }

  .login-logo a {
    color: #fff !important;
  }

  .login-logo img {
    max-width: 70%;
  }

  .wrapper-login {
    height: 100vh !important;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .version {
    position: absolute;
    bottom: 10px;
    right: 10px;
    padding: .2rem 1.6rem .2rem;
    color: #888;
    font-weight: 700;
  }

  .login-box-body {
    padding-top: 0 !important;
  }
</style>
