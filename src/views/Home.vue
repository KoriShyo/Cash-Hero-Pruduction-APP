<template>
  <h1>Home</h1>
</template>

<script>

  export default {
    name: 'home',
    metaInfo: {
      title: 'Home',
      titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
      meta: [
        {charset: 'utf-8'},
        {name: 'description', content: 'Cash hero website'}
      ]
    }
  }
</script>
