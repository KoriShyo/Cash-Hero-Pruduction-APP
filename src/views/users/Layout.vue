<template>
  <div class="content-wrapper">
    <section class="content container-fluid">
      <div class="row">
        <div class="col-md-3">
          <!-- Profile Image -->
          <div class="box box-primary">
            <div class="box-body box-profile">
              <img class="profile-user-img img-responsive img-circle"
                   :src="`${apiUrl}/${currentUser.avatar}`"
                   alt="User profile picture">
              <h3 class="profile-username text-center">{{ currentUser.name }}</h3>
              <p class="text-muted text-center">{{ currentUser.position }}</p>
              <ul class="list-group list-group-unbordered">
                <li class="list-group-item">
                  <strong><i class="fa fa-map-marker margin-r-5"></i> {{ $t('label.location') }}</strong>
                  <p class="text-muted">{{ currentUser.location }}</p>
                </li>
              </ul>
              <button @click="signOut" class="btn btn-primary btn-block"><b>{{ $t('label.signOut') }}</b></button>
            </div>
            <!-- /.box-body -->
          </div>
          <!-- /.box -->
        </div>
        <div class="col-md-9">
          <router-view/>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
  import {mapActions, mapGetters} from 'vuex'

  export default {
    name: 'Layout',
    data() {
      return {
        apiUrl: process.env.VUE_APP_API
      }
    },
    computed: {
      ...mapGetters([
        'currentUser'
      ])
    },
    methods: {
      ...mapActions([
        'setToken'
      ]),
      signOut() {
        this.$isLoading(true)
        this.$axios.post(process.env.VUE_APP_API + '/api/auth/logout')
          .then((response) => {
            this.$isLoading(false)
            if (response.data.code === 1) {
              this.setToken(null)
              localStorage.removeItem('user')
              localStorage.removeItem('token')
              this.$router.push({name: 'Login'})
            }
          })
          .catch(({response}) => {
            this.$toastr('error', response.data.message, this.$t('string.error'))
          })
          .finally(response => {
            this.$isLoading(false)
          })
      }
    }
  }
</script>

<style scoped>

</style>
