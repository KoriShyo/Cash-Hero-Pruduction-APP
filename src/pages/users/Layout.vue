<template>
  <div class="row">
    <div class="col-md-3">
      <!-- Profile Image -->
      <div class="box box-primary">
        <div class="box-body box-profile">
          <img class="profile-user-img img-responsive img-circle"
               src="~admin-lte/dist/img/user4-128x128.jpg"
               alt="User profile picture">
          <h3 class="profile-username text-center">{{ currentUser.name }}</h3>
          <p class="text-muted text-center">Software Engineer</p>
          <ul class="list-group list-group-unbordered">
            <li class="list-group-item">
              <strong><i class="fa fa-book margin-r-5"></i> Education</strong>
              <p class="text-muted">
                B.S. in Computer Science from the University of Tennessee at Knoxville
              </p>
            </li>
            <li class="list-group-item">
              <strong><i class="fa fa-map-marker margin-r-5"></i> Location</strong>
              <p class="text-muted">Malibu, California</p>
            </li>
          </ul>
          <button @click="signOut" class="btn btn-primary btn-block"><b>Sign Out</b></button>
        </div>
        <!-- /.box-body -->
      </div>
      <!-- /.box -->
    </div>
    <div class="col-md-9">
      <router-view/>
    </div>
  </div>
</template>

<script>
  import {mapGetters} from 'vuex'

  export default {
    name: 'Layout',
    computed: {
      ...mapGetters([
        'currentUser'
      ])
    },
    methods: {
      signOut () {
        this.$axios.get(process.env.VUE_APP_API + '/api/auth/logout')
          .then(() => {
            this.setToken(null)
            this.$router.push({name: 'Login'})
          })
      }
    }
  }
</script>

<style scoped>

</style>
