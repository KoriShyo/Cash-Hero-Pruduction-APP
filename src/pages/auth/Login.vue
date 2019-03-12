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
                 class="form-control"
                 :placeholder="$t('email')">
          <span class="glyphicon glyphicon-envelope form-control-feedback"></span>
        </div>
        <div class="form-group has-feedback">
          <input type="password"
                 class="form-control"
                 :placeholder="$t('password')">
          <span class="glyphicon glyphicon-lock form-control-feedback"></span>
        </div>
        <div class="row">
          <div class="col-xs-8">
            <div class="checkbox icheck">
              <label>
                <div class="icheckbox_square-blue" aria-checked="false" aria-disabled="false" style="position: relative;">
                  <input type="checkbox"
                         style="position: absolute; top: -20%; left: -20%; display: block; width: 140%; height: 140%; margin: 0px; padding: 0px; background: rgb(255, 255, 255); border: 0px; opacity: 0;">
                  <ins class="iCheck-helper" style="position: absolute; top: -20%; left: -20%; display: block; width: 140%; height: 140%; margin: 0px; padding: 0px; background: rgb(255, 255, 255); border: 0px; opacity: 0;"></ins>
                </div> {{ $t('label.rememberMe') }}
              </label>
            </div>
          </div>
          <!-- /.col -->
          <div class="col-xs-4">
            <router-link :to="{path: 'admin'}"
                         class="btn btn-primary btn-block btn-flat">{{ $t('button.signin') }}</router-link>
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
        appName: process.env.VUE_APP_NAME
      }
    }
  }
</script>

<style scoped>

</style>
