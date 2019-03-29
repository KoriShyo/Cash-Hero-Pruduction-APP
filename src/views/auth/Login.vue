<template>
  <div class="login-box">
    <div class="login-logo">
      <p class="text-center">
        <img src="/img/icon.png">
      </p>
      <!--<a href="javascript:void(0)"><b>{{ appName }}</b></a>-->
    </div>
    <!-- /.login-logo -->
    <div class="login-box-body">
      <p class="login-box-msg">{{ $t('string.login') }}</p>

      <form action="javascript:void(0)" method="post">
        <div class="form-group has-feedback">
          <input type="email"
                 v-model="credentials.email"
                 class="form-control"
                 :placeholder="$t('email')">
          <span class="glyphicon glyphicon-envelope form-control-feedback"></span>
        </div>
        <div class="form-group has-feedback">
          <input type="password"
                 class="form-control"
                 v-model="credentials.password"
                 :placeholder="$t('password')">
          <span class="glyphicon glyphicon-lock form-control-feedback"></span>
        </div>
        <div class="row">
          <div class="col-xs-12">
            <button class="btn btn-primary btn-block btn-flat"
                    @click="onClickLogin">{{ $t('button.signin') }}</button>
            <br/>
            <router-link to="/register">{{ $t('label.register') }}</router-link>
          </div>
          <!-- /.col -->
        </div>
      </form>
    </div>
    <!-- /.login-box-body -->
  </div>
</template>

<script>
  import {mapState, mapActions} from 'vuex'

  export default {
    name: 'Login',
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Login'
    },
    computed: {
      ...mapState({
        user: state => state.user.main
      })
    },
    data () {
      return {
        appName: process.env.VUE_APP_NAME,
        credentials: {
          grant_type: 'password',
          email: '',
          password: '',
          client_id: process.env.VUE_APP_CLIENT_ID,
          client_secret: process.env.VUE_APP_CLIENT_SECRET
        }
      }
    },
    methods: {
      ...mapActions([
        'setToken',
        'setUser',
        'setUserName',
        'setUserAvatar'
      ]),
      onClickLogin (e) {
        e.preventDefault()
        this.$isLoading(true)
        this.$axios.post(process.env.VUE_APP_API + '/api/auth/login', this.credentials)
          .then((response) => {
            if (response.data.code === 1) {
              this.$isLoading(false)
              var result = response.data.data
              var token = result.token_type + ' ' + result.access_token
              localStorage.setItem('token', token)
              localStorage.setItem('user', JSON.stringify(result.user))
              this.setToken(token)
              this.$axios.defaults.headers.common['Authorization'] = token
              this.$axios.defaults.headers.common['Accept'] = 'application/json'
              this.setUserName(result.user.name)
              this.setUser(result.user)
              this.$router.push({
                path: localStorage.getItem('fromRoutePath')
              })
            }
          }).catch((error) => {
            console.log(error)
            this.$isLoading(false)
          })
      }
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
