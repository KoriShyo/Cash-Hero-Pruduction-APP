<template>
  <div class="register-box">
    <div class="register-logo">
      <a href="javascript:void(0)"><b>Asoradev </b>Box</a>
    </div>

    <div class="register-box-body">
      <p class="login-box-msg">Register a new membership</p>

      <form action="javascript:void(0)" method="post">
        <div class="form-group has-feedback">
          <input type="text"
                 v-model="credentials.name"
                 class="form-control"
                 placeholder="Full name">
          <span class="glyphicon glyphicon-user form-control-feedback"></span>
        </div>
        <div class="form-group has-feedback">
          <input type="email"
                 v-model="credentials.email"
                 class="form-control"
                 placeholder="Email">
          <span class="glyphicon glyphicon-envelope form-control-feedback"></span>
        </div>
        <div class="form-group has-feedback">
          <input type="password"
                 v-model="credentials.password"
                 class="form-control"
                 placeholder="Password">
          <span class="glyphicon glyphicon-lock form-control-feedback"></span>
        </div>
        <div class="form-group has-feedback">
          <input type="password"
                 class="form-control"
                 v-model="credentials.password_confirmation"
                 placeholder="Retype password">
          <span class="glyphicon glyphicon-log-in form-control-feedback"></span>
        </div>
        <div class="row">
          <div class="col-xs-12">
            <button type="submit"
                    @click="onClickRegister"
                    class="btn btn-primary btn-block btn-flat">Register</button>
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
        this.$axios.post(process.env.VUE_APP_API + '/api/auth/register', this.credentials)
          .then((response) => {
            console.log(response)
          })
      }
    }
  }
</script>

<style scoped>

</style>
