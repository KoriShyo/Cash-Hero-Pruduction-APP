<template>
  <div class="home">
    <!-- About Section -->
    <section class="page-section bg-primary" id="about">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-lg-8 text-center">
            <h2 class="text-white mt-0">{{ $t('string.welcome') }}</h2>
            <hr class="divider light my-4">
            <p class="text-white-50 mb-4">{{ $t('string.decription') }}</p>
            <a class="btn btn-light btn-xl js-scroll-trigger" href="#services">{{ $t('button.service') }}</a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
  export default {
    name: 'About',
    metaInfo: {
      title: 'About',
      titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
      meta: [
        {charset: 'utf-8'},
        {name: 'description', content: 'About Cash hero website'}
      ]
    }
  }
</script>
