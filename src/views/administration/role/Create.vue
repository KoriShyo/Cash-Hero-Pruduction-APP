<template>
  <div class="box box-primary">
    <div class="box-header with-border">
      <h3 class="box-title">{{ $t('label.newRole') }}</h3>
    </div>
    <div class="box-body">
      <div class="form-horizontal">
        <div class="form-group row"
             :class="nameRequired.required ? ' has-error' : null">
          <label class="col-md-3 control-label required">{{ $t('label.name') }}</label>
          <div class="col-md-9">
            <input type="text"
                   :placeholder="$t('label.name')"
                   class="form-control"
                   v-model="role.name"/>
            <template v-if="nameRequired.required">
              <span class="label-error">{{ nameRequired.message }}</span>
            </template>
          </div>
        </div>
        <div class="form-group row"
             :class="permissionRequired.required ? 'has-error' : null">
          <label class="col-md-3 control-label required">{{ $t('label.permissions') }}</label>
          <div class="col-md-9">
            <multiselect v-model="role.permissions"
                         label="name"
                         :searchable="true"
                         :internal-search="false"
                         @search-change="getPermissions"
                         :multiple="true"
                         :placeholder="$t('string.choosePermissions')"
                         :options="permissions"
                         track-by="name">
              <template slot="noOptions">{{ $t('string.emptyList') }}</template>
            </multiselect>
            <template v-if="permissionRequired.required">
              <span class="label-error">{{ permissionRequired.message }}</span>
            </template>
          </div>
        </div>

        <div class="form-group row">
          <div class="col-md-offset-3 col-md-9">
            <button class="btn btn-primary btn-sm margin-r-5"
                    @click="createRole">
              {{ $t('button.save') }}
            </button>
            <asora-back-button/>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import AsoraBackButton from "../../../components/AsoraBackButton"
  import {debounce} from 'debounce'

  export default {
    name: "Create",
    metaInfo() {
    	return {
    		title: this.$t('string.createNewRole'),
    		titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
    	}
    },
    components: {AsoraBackButton},
    data() {
      return {
        role: {},
        permissions: [],
        validations: null,
      }
    },
    computed: {
      nameRequired() {
        if (this.validations !== null && this.validations.hasOwnProperty('name')) {
          return {
            required: true,
            message: this.validations['name'][0]
          }
        }
        return {
          required: false,
          message: null
        }
      },
      permissionRequired() {
        if (this.validations !== null && this.validations.hasOwnProperty('permissions')) {
          return {
            required: true,
            message: this.validations['permissions'][0]
          }
        }
        return {
          required: false,
          message: null
        }
      }
    },
    methods: {
      createRole() {
        let permissions = []
        if (this.role.permissions && this.role.permissions.length > 0) {
          permissions = this.role.permissions.map(permission => permission.name)
        }
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/role/create', {
          name: this.role.name,
          permissions: permissions,
        }).then((res) => {
          this.onResponseSuccess()
          this.$router.push({name: 'list-role'})
        }).catch((error) => {
          if (error.response.status === 422) {
            this.validations = error.response.data.errors
          } else {
            this.validations = null
            this.onResponseError(error)
          }
        })
      },
      getPermissions: debounce(function (query_text = null) {
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/permission/remote-option', {
          query_text: query_text
        }).then((res) => {
          if (res.data.data) {
            this.permissions = res.data.data
          } else {
            this.permissions = []
          }
        }).catch((error) => {
          this.onResponseError(error)
          this.$router.push({name: 'list-role'})
        })
      }, 200),
    },
    created() {
      this.getPermissions()
    }
  }
</script>

<style scoped>

</style>
