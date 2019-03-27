<template>
  <div class="service">
    <!-- Services Section -->
    <section class="page-section" id="services">
      <div class="container">
        <h2 class="text-center mt-0">{{ $t('service.title') }}</h2>
        <hr class="divider my-4">
        <div class="row">
          <div class="col-lg-3 col-md-6 text-center">
            <div class="mt-5">
              <i class="fas fa-4x fa-gem text-primary mb-4"></i>
              <h3 class="h4 mb-2">{{ $t('service.list.studyTheme.title') }}</h3>
              <p class="text-muted mb-0">{{ $t('service.list.studyTheme.description') }}</p>
            </div>
          </div>
          <div class="col-lg-3 col-md-6 text-center">
            <div class="mt-5">
              <i class="fas fa-4x fa-laptop-code text-primary mb-4"></i>
              <h3 class="h4 mb-2">{{ $t('service.list.upToDate.title') }}</h3>
              <p class="text-muted mb-0">{{ $t('service.list.upToDate.description') }}</p>
            </div>
          </div>
          <div class="col-lg-3 col-md-6 text-center">
            <div class="mt-5">
              <i class="fas fa-4x fa-globe text-primary mb-4"></i>
              <h3 class="h4 mb-2">{{ $t('service.list.readyToPublish.title') }}</h3>
              <p class="text-muted mb-0">{{ $t('service.list.readyToPublish.description') }}</p>
            </div>
          </div>
          <div class="col-lg-3 col-md-6 text-center">
            <div class="mt-5">
              <i class="fas fa-4x fa-heart text-primary mb-4"></i>
              <h3 class="h4 mb-2">{{ $t('service.list.makeWithLove.title') }}</h3>
              <p class="text-muted mb-0">{{ $t('service.list.makeWithLove.description') }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
  export default {
    name: 'Service',
    metaInfo: {
      title: 'Service',
      titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
      meta: [
        {charset: 'utf-8'},
        {name: 'description', content: 'Service Cash hero website'}
      ]
    }
  }
</script>
