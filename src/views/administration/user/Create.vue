<template>
  <div class="box box-primary">
    <div class="box-header with-border">
      <h3 class="box-title">{{ $t('label.newUser') }}</h3>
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
                   v-model="user.name"/>
            <template v-if="nameRequired.required">
              <span class="label-error">{{ nameRequired.message }}</span>
            </template>
          </div>
        </div>

        <div class="form-group row"
             :class="emailRequired.required ? ' has-error' : null">
          <label class="col-md-3 control-label required">{{ $t('label.email') }}</label>
          <div class="col-md-9">
            <input type="email"
                   :placeholder="$t('label.email')"
                   class="form-control"
                   v-model="user.email"/>
            <template v-if="emailRequired.required">
              <span class="label-error">{{ emailRequired.message }}</span>
            </template>
          </div>
        </div>

        <div class="form-group row"
             :class="passwordRequired.required ? ' has-error' : null">
          <label class="col-md-3 control-label required">{{ $t('label.password') }}</label>
          <div class="col-md-9">
            <input type="password"
                   :placeholder="$t('label.password')"
                   class="form-control"
                   v-model="user.password"/>
            <template v-if="passwordRequired.required">
              <span class="label-error">{{ passwordRequired.message }}</span>
            </template>
          </div>
        </div>

        <div class="form-group row"
             :class="rolesRequired.required ? 'has-error' : null">
          <label class="col-md-3 control-label required">{{ $t('label.roles') }}</label>
          <div class="col-md-9">
            <multiselect v-model="user.roles"
                         label="name"
                         :multiple="true"
                         :placeholder="$t('string.chooseRoles')"
                         :options="roles"
                         track-by="name">
              <template slot="noOptions">{{ $t('string.emptyList') }}</template>
            </multiselect>
            <template v-if="rolesRequired.required">
              <span class="label-error">{{ rolesRequired.message }}</span>
            </template>
          </div>
        </div>

        <div class="form-group row">
          <label class="col-md-3 control-label">{{ $t('label.permissions') }}</label>
          <div class="col-md-9">
            <multiselect v-model="user.permissions"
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
          </div>
        </div>

        <div class="form-group row">
          <div class="col-md-offset-3 col-md-9">
            <button class="btn btn-primary btn-sm margin-r-5"
                    @click="createUser">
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
    		title: this.$t('string.createNewUser'),
    		titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
    	}
    },
    components: {AsoraBackButton},
    data() {
      return {
        user: {},
        permissions: [],
        roles: [],
        validations: null,
      }
    },
    methods: {
      createUser() {
        let roles = []
        if (this.user.roles && this.user.roles.length > 0) {
          roles = this.user.roles.map(role => role.name)
        }

        let permissions = []
        if (this.user.permissions && this.user.permissions.length > 0) {
          permissions = this.user.permissions.map(permission => permission.name)
        }

        this.$axios.post(process.env.VUE_APP_API + '/api/v1/user/create', {
          name: this.user.name,
          email: this.user.email,
          password: this.user.password,
          permissions: permissions,
          roles: roles,
        }).then((res) => {
          this.onResponseSuccess()
          this.$router.push({name: 'list-user'})
        }).catch((error) => {
          if (error.response.status === 422) {
            this.validations = error.response.data.errors
          } else {
            this.validations = null
            this.onResponseError(error)
          }
        })
      },
      getRoles() {
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/role/get-option')
          .then((res) => {
            if (res.data.data) {
              this.roles = res.data.data
            } else {
              this.roles = []
            }
          })
          .catch((error) => {
            this.onResponseError(error)
            this.$router.push({name: 'list-user'})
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
          this.$router.push({name: 'list-user'})
        })
      }, 200),
    },
    created() {
      this.getRoles()
      this.getPermissions()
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
      emailRequired() {
        if (this.validations !== null && this.validations.hasOwnProperty('email')) {
          return {
            required: true,
            message: this.validations['email'][0]
          }
        }
        return {
          required: false,
          message: null
        }
      },
      passwordRequired() {
        if (this.validations !== null && this.validations.hasOwnProperty('password')) {
          return {
            required: true,
            message: this.validations['password'][0]
          }
        }
        return {
          required: false,
          message: null
        }
      },
      rolesRequired() {
        if (this.validations !== null && this.validations.hasOwnProperty('roles')) {
          return {
            required: true,
            message: this.validations['roles'][0]
          }
        }
        return {
          required: false,
          message: null
        }
      }
    },
  }
</script>

<style scoped>

</style>
