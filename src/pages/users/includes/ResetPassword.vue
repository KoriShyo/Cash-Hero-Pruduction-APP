<template>
  <div class="reset-password">
    <div class="row">
      <div class="col-md-12">
        <form method="POST" action="/" >
          <div class="form-group row">
            <label for="email"
                   class="col-md-4 col-form-label text-md-right">{{ $t('label.email') }}</label>

            <div class="col-md-6">
              <input id="email"
                     type="email"
                     :placeholder="$t('label.email')"
                     class="form-control"
                     name="email" autofocus>
              <span class="invalid-feedback"
                    role="alert">
                  <strong>Message</strong>
              </span>
            </div>
          </div>

          <div class="form-group row">
            <label for="password"
                   class="col-md-4 col-form-label text-md-right">{{ $t('label.password') }}</label>

            <div class="col-md-6">
              <input id="password"
                     type="password"
                     :placeholder="$t('label.password')"
                     class="form-control"
                     name="password">
              <span class="invalid-feedback"
                    role="alert">
                  <strong>Message</strong>
              </span>
            </div>
          </div>

          <div class="form-group row">
            <label for="password-confirm"
                   class="col-md-4 col-form-label text-md-right">{{ $t('label.confirmPassword') }}</label>
            <div class="col-md-6">
              <input id="password-confirm"
                     type="password"
                     :placeholder="$t('label.confirmPassword')"
                     class="form-control"
                     name="password_confirmation">
            </div>
          </div>

          <div class="form-group row">
            <div class="col-md-4"></div>
            <div class="col-md-6">
              <button type="submit"
                      class="btn btn-primary">{{ $t('button.resetPassword') }}</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'ResetPassword'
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
