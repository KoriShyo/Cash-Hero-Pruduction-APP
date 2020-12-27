<template>
  <div class="change-avatar">
    <p class="text-center" style="margin-bottom: 10px;">
      <img :src="imgDataUrl" width="300" height="300"/>
    </p>
    <a class="btn btn-primary"
       @click="toggleShow">{{ $t('label.uploadYourAvatar') }}</a>
    <my-upload field="avatar"
               @crop-success="cropSuccess"
               @crop-upload-success="cropUploadSuccess"
               @crop-upload-fail="cropUploadFail"
               v-model="show"
               :width="300"
               lang-type="en"
               :height="300"
               :url="`${apiUrl}/api/auth/change-avatar`"
               :params="params"
               :headers="headers"
               img-format="png"/>
  </div>
</template>

<script>
import 'babel-polyfill'
import myUpload from 'vue-image-crop-upload'
import {mapGetters, mapActions} from 'vuex'

export default {
  name: 'ChangeAvatar',
  components: {
    'my-upload': myUpload
  },
  data() {
    return {
      apiUrl: process.env.VUE_APP_API,
      show: false,
      params: {
        user_id: null,
        name: 'avatar'
      },
      headers: null,
      imgDataUrl: '' // the base64 url of created image
    }
  },
  computed: {
    ...mapGetters([
      'currentUser'
    ])
  },
  methods: {
    ...mapActions([
      'setUser'
    ]),
    toggleShow() {
      this.show = !this.show
    },
    /**
     * crop success
     *
     * [param] imgDataUrl
     * [param] field
     */
    cropSuccess(imgDataUrl, field) {
    },
    /**
     * upload success
     *
     * [param] jsonData  server api return data, already json encode
     * [param] field
     */
    cropUploadSuccess(jsonData, field) {
      const user = jsonData.data.user
      this.setUser(user)
      localStorage.setItem('user', JSON.stringify(user))
      this.imgDataUrl = this.apiUrl + '/' + user.avatar
    },
    /**
     * upload fail
     *
     * [param] status    server api return error status, like 500
     * [param] field
     */
    cropUploadFail(status, field) {
    }
  },
  mounted() {
    const token = localStorage.getItem('token')
    this.headers = {
      'Authorization': token,
      'Accept': 'application/json'
    }
    const user = JSON.parse(localStorage.getItem('user'))
    if (user) {
      this.imgDataUrl = this.apiUrl + '/' + user.avatar
    } else {
      this.imgDataUrl = this.apiUrl + '/' + this.currentUser.avatar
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
