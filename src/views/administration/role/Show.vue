<template>
  <div class="box box-primary">
    <div class="box-header with-border">
      <h3 class="box-title">{{ $t('string.showRole') }}</h3>
    </div>
    <div class="box-body">
      <template v-if="role !== null">
        <div class="row margin-bottom">
          <div class="col-md-2">{{ $t('label.name') }}</div>
          <div class="col-md-10">
            <strong>{{ role.name }}</strong>
          </div>
        </div>
        <div class="row margin-bottom">
          <div class="col-md-2">{{ $t('label.permissions') }}</div>
          <div class="col-md-10">
            <template v-if="role.permissions.length > 0">
              <label v-for="(permission, key) in role.permissions"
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
    		title: this.$t('string.showRole'),
    		titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
    	}
    },
    components: {AsoraBackButton},
    data() {
      return {
        role: null,
      }
    },
    methods: {
      getRole() {
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/role/show', {
          role_id: this.$route.params.role_id,
        }).then((res) => {
          if (res.data.data) {
            this.role = res.data.data
          } else {
            this.role = null
          }
        }).catch((error) => {
          this.onResponseError(error)
          this.$router.push({name: 'list-role'})
        })
      },
    },
    created() {
      this.getRole()
    }
  }
</script>

<style scoped>

</style>
