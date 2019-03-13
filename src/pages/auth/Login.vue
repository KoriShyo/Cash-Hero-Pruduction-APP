<template>
  <div class="login-box">
    <div class="login-logo">
      <a href="javascript:void(0)"><b>{{ appName }} </b>Box</a>
    </div>
    <!-- /.login-logo -->
    <div class="login-box-body">
      <p class="login-box-msg">{{ $t('string.login') }}</p>

      <form action="javascript:void(0)" method="post">
        <div class="form-group has-feedback">
          <input type="email"
                 v-model="credentials.username"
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
            <router-link to="/register">Register</router-link>
          </div>
          <!-- /.col -->
        </div>
      </form>
    </div>
    <!-- /.login-box-body -->
  </div>
</template>

<script>
  export default {
    name: 'Login',
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Login'
    },
    data () {
      return {
        appName: process.env.VUE_APP_NAME,
        credentials: {
          grant_type: 'password',
          username: '',
          password: '',
          client_id: 2,
          client_secret: 'YCBw34WE0Pm0KGEsV6R1I0xipBVWSFFj2PSh1sua'
        }
      }
    },
    methods: {
      onClickLogin (e) {
        e.preventDefault()
        this.$isLoading(true)
        this.$axios.post(process.env.VUE_APP_API + '/oauth/token', this.credentials)
          .then((response) => {
            this.$isLoading(false)
            console.log(response)
          })
      }
    }
  }
</script>

<style scoped>

</style>
