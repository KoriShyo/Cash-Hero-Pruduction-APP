<template>
  <div class="box box-primary">
    <div class="box-header with-border">
      <h3 class="box-title">{{ $t('string.showUser') }}</h3>
    </div>
    <div class="box-body">
      <template v-if="user !== null">
        <div class="row margin-bottom">
          <div class="col-md-2">{{ $t('label.name') }}</div>
          <div class="col-md-10">
            <strong>{{ user.name }}</strong>
          </div>
        </div>
        <div class="row margin-bottom">
          <div class="col-md-2">{{ $t('label.email') }}</div>
          <div class="col-md-10">
            <strong>{{ user.email }}</strong>
          </div>
        </div>
        <div class="row margin-bottom">
          <div class="col-md-2">{{ $t('label.createdAt') }}</div>
          <div class="col-md-10">
            <strong>{{ user.created_at }}</strong>
          </div>
        </div>
        <div class="row margin-bottom">
          <div class="col-md-2">{{ $t('label.updatedAt') }}</div>
          <div class="col-md-10">
            <strong>{{ user.updated_at }}</strong>
          </div>
        </div>
        <div class="row margin-bottom">
          <div class="col-md-2">{{ $t('label.roles') }}</div>
          <div class="col-md-10">
            <template v-if="user.roles.length > 0">
              <label v-for="(role, key) in user.roles"
                     class="label label-primary margin-r-5"
                     :key="key">
                {{ role.name }}
              </label>
            </template>
            <template v-else>{{ $t('string.na') }}</template>
          </div>
        </div>
        <div class="row margin-bottom">
          <div class="col-md-2">{{ $t('label.permissions') }}</div>
          <div class="col-md-10">
            <template v-if="user.permissions.length > 0">
              <label v-for="(permission, key) in user.permissions"
                     class="label label-primary margin-r-5"
                     :key="key">
                {{ permission.name }}
              </label>
            </template>
            <template v-else>{{ $t('string.na') }}</template>
          </div>
        </div>
        <div class="row">
          <div class="col-md-offset-2 col-md-10">
            <asora-back-button/>
          </div>
        </div>
      </template>
      <div class="row" v-else>
        <div class="col-md-12">
          <p class="text-center">{{ $t('string.naResult') }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import AsoraBackButton from "../../../components/AsoraBackButton";

  export default {
    name: "Show",
    metaInfo() {
    	return {
    		title: this.$t('string.showUser'),
    		titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
    	}
    },
    components: {AsoraBackButton},
    data() {
      return {
        user: null,
      }
    },
    methods: {
      getUser() {
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/user/show', {
          user_id: this.$route.params.user_id,
        }).then((res) => {
          if (res.data.data) {
            this.user = res.data.data
          } else {
            this.user = {}
          }
        }).catch((error) => {
          this.onResponseError(error)
          this.$router.push({name: 'list-user'})
        })
      },
    },
    created() {
      this.getUser()
    }
  }
</script>

<style scoped>

</style>
