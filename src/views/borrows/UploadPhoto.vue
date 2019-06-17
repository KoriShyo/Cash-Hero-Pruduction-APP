<template>
  <div class="change-avatar">
    <p class="text-center">
      <img :src="imgDataUrl" width="300" height="300"/>
    </p>
    <a class="btn btn-primary"
       @click="toggleShow">{{ $t('label.uploadYourAvatar') }}</a>
    <my-upload field="borrower_photo"
               @crop-success="cropSuccess"
               @crop-upload-success="cropUploadSuccess"
               @crop-upload-fail="cropUploadFail"
               v-model="show"
               :width="300"
               lang-type="en"
               :height="300"
               :url="`${apiUrl}/api/v1/borrows/upload-photo`"
               :params="params"
               :headers="headers"
               img-format="png"/>
  </div>
</template>

<script>
  import 'babel-polyfill'
  import myUpload from 'vue-image-crop-upload'

  export default {
    name: 'UploadPhoto',
    props: {
      imgDataUrl: {
        type: String,
        default: ''
      },
      borrowId: {
        type: Number
      }
    },
    components: {
      'my-upload': myUpload
    },
    data() {
      return {
        apiUrl: process.env.VUE_APP_API,
        show: false,
        params: {
          id: null,
          name: 'borrower_photo'
        },
        headers: null
      }
    },
    methods: {
      toggleShow() {
        this.show = !this.show
      },
      cropSuccess(imgDataUrl, field) {
      },
      cropUploadSuccess(jsonData, field) {
        this.$emit('reloadPhoto', jsonData)
      },
      cropUploadFail(status, field) {}
    },
    mounted() {
      this.headers = {
        'Authorization': localStorage.getItem('token'),
        'Accept': 'application/json'
      }
      this.params.id = this.borrowId
    }
  }
</script>

<style scoped>
  .change-avatar {
    align-content: center;
    text-align: center;
  }
</style>
