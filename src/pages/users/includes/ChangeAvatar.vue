<template>
  <div class="change-avatar">
    <p class="text-center" style="margin-bottom: 10px;">
      <img :src="imgDataUrl" width="300" height="300"/>
    </p>
    <a class="btn btn-primary"
       @click="toggleShow">Upload Your Avatar</a>
    <my-upload field="img"
               @crop-success="cropSuccess"
               @crop-upload-success="cropUploadSuccess"
               @crop-upload-fail="cropUploadFail"
               v-model="show"
               :width="300"
               lang-type="en"
               :height="300"
               :url="`http://127.0.0.1:8000/api/auth/change-avatar`"
               :params="params"
               :headers="headers"
               img-format="png"/>
  </div>
</template>

<script>
  import 'babel-polyfill'
  import myUpload from 'vue-image-crop-upload'

  export default {
    name: 'ChangeAvatar',
    components: {
      'my-upload': myUpload
    },
    data () {
      return {
        apiUrl: process.env.VUE_APP_API,
        show: false,
        params: {
          user_id: null,
          name: 'avatar'
        },
        headers: {
          'Authorization': this.currentUser.token,
          'Accept': 'application/json'
        },
        imgDataUrl: '' // the datebase64 url of created image
      }
    },
    methods: {
      toggleShow () {
        this.show = !this.show
      },
      /**
       * crop success
       *
       * [param] imgDataUrl
       * [param] field
       */
      cropSuccess (imgDataUrl, field) {
        console.log('-------- crop success --------')
        this.imgDataUrl = imgDataUrl
      },
      /**
       * upload success
       *
       * [param] jsonData  server api return data, already json encode
       * [param] field
       */
      cropUploadSuccess (jsonData, field) {
        console.log('-------- upload success --------')
        console.log(jsonData)
        console.log('field: ' + field)
      },
      /**
       * upload fail
       *
       * [param] status    server api return error status, like 500
       * [param] field
       */
      cropUploadFail (status, field) {
        console.log('-------- upload fail --------')
        console.log(status)
        console.log('field: ' + field)
      }
    }
  }
</script>

<style scoped>
  .change-avatar {
    align-content: center;
    text-align: center;
    padding-top: 10vh;
    padding-bottom: 10vh;
  }
</style>
