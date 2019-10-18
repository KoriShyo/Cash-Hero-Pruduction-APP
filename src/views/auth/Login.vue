<template>
  <div class="login-box">
    <div class="login-logo">
      <p class="text-center">
        <img src="/img/icon.png">
      </p>
    </div>
    <div class="login-box-body">
      <p class="login-box-msg">{{ $t('string.login') }}</p>
      <div v-if="isLoginFail" class="alert alert-danger alert-dismissible" role="alert">
        <button type="button" class="close" data-dismiss="alert" aria-label="Close"><span
          aria-hidden="true">&times;</span></button>
        {{ $t('stings.usernameOrPasswordIsIncorrect!') }}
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
                    @click="onClickLogin">{{ $t('button.signin') }}
            </button>
            <br/>
            <!--<router-link to="/register">{{ $t('label.register') }}</router-link>-->
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
    import {mapActions, mapState} from 'vuex'

    export default {
        name: 'Login',
        metaInfo: {
            title: process.env.VUE_APP_NAME,
            titleTemplate: '%s | Login'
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
                isLoginFail: false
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
                            var result = response.data.data
                            var token = result.token_type + ' ' + result.access_token
                            localStorage.setItem('token', token)
                            localStorage.setItem('user', JSON.stringify(result.user))
                            this.setToken(token)
                            this.$axios.defaults.headers.common['Authorization'] = token
                            this.$axios.defaults.headers.common['Accept'] = 'application/json'
                            this.$axios.defaults.headers.common['X-localization'] = this.$i18n.locale
                            this.setUserName(result.user.name)
                            this.setUser(result.user)
                            this.$router.push({
                                path: localStorage.getItem('fromRoutePath')
                            })
                        }
                        if (response.data.code === 0) {
                            if (!(typeof(response.data.message) === 'string')) {
                                this.validations = response.data.message
                            } else {
                                this.isLoginFail = true
                            }
                        }
                    })
                    .catch((error) => {
                        if (error.response.status === 401) {
                            this.isLoginFail = true
                        }
                    })
                    .finally((response) => {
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
    box-shadow: 0px 10px 30px 5px #ddd;
  }

  .login-logo {
    padding: 20px;
    border-bottom: 1px solid #ddd;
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
</style>
