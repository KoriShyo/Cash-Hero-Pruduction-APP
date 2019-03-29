<template>
  <div class="register-box">
    <div class="register-logo">
      <p class="text-center">
        <img src="/img/icon.png">
      </p>
      <!--<a href="javascript:void(0)"><b>{{ appName }}</b></a>-->
    </div>

    <div class="register-box-body">
      <p class="login-box-msg">{{ $t('strings.register') }}</p>

      <form action="javascript:void(0)" method="post">
        <div class="form-group has-feedback">
          <input type="text"
                 v-model="credentials.name"
                 class="form-control"
                 :placeholder="$t('fields.name')">
          <span class="glyphicon glyphicon-user form-control-feedback"></span>
        </div>
        <div class="form-group has-feedback">
          <input type="email"
                 v-model="credentials.email"
                 class="form-control"
                 :placeholder="$t('fields.email')">
          <span class="glyphicon glyphicon-envelope form-control-feedback"></span>
        </div>
        <div class="form-group has-feedback">
          <input type="password"
                 v-model="credentials.password"
                 class="form-control"
                 :placeholder="$t('fields.password')">
          <span class="glyphicon glyphicon-lock form-control-feedback"></span>
        </div>
        <div class="form-group has-feedback">
          <input type="password"
                 class="form-control"
                 v-model="credentials.password_confirmation"
                 :placeholder="$t('fields.retypePassword')">
          <span class="glyphicon glyphicon-log-in form-control-feedback"></span>
        </div>
        <div class="row">
          <div class="col-xs-12">
            <button type="submit"
                    @click="onClickRegister"
                    class="btn btn-primary btn-block btn-flat margin-bottom">{{ $t('button.register') }}</button>
            <router-link :to="{name: 'Login'}">{{ $t('label.back') }}</router-link>
          </div>
          <!-- /.col -->
        </div>
      </form>
    </div>
    <!-- /.form-box -->
  </div>
</template>

<script>
  export default {
    name: 'Register',
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Register'
    },
    data () {
      return {
        appName: process.env.VUE_APP_NAME,
        credentials: {
          name: '',
          email: '',
          password: '',
          password_confirmation: ''
        }
      }
    },
    methods: {
      onClickRegister () {
        this.$isLoading(true)
        this.$axios.post(process.env.VUE_APP_API + '/api/auth/register', this.credentials)
          .then((response) => {
            if (response.data.code === 1) {
              this.$router.push({name: 'Login'})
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
    box-shadow: 0px 10px 30px 5px #ddd;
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
