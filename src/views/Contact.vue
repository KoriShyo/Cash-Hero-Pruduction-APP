<template>
  <div class="home">
    <!-- Contact Section -->
    <section class="page-section" id="contact">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-lg-8 text-center">
            <h2 class="mt-0">{{ $t('keepInTouch') }}</h2>
            <hr class="divider my-4">
            <p class="text-muted mb-5">{{ $t('keepInTouchDesc') }}</p>
          </div>
        </div>
        <div class="row">
          <div class="col-lg-4 ml-auto text-center">
            <i class="fas fa-phone fa-3x mb-3 text-muted"></i>
            <div>{{ phone }}</div>
          </div>
          <div class="col-lg-4 mr-auto text-center">
            <i class="fas fa-envelope fa-3x mb-3 text-muted"></i>
            <!-- Make sure to change the email address in anchor text AND the link below! -->
            <a class="d-block" :href="`mailto:` + email">{{ email }}</a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
  export default {
    name: 'Contact',
    metaInfo: {
      title: 'Contact',
      titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
      meta: [
        {charset: 'utf-8'},
        {name: 'description', content: 'Contact Cash hero website'}
      ]
    },
    data () {
      return {
        phone: process.env.VUE_APP_COMPANY_TELPHONE,
        email: process.env.VUE_APP_COMPANY_EMAIL
      }
    }
  }
</script>
