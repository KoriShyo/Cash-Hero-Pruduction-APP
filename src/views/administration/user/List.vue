<template>
  <div class="box box-primary">
    <div class="box-header with-border">
      <h3 class="box-title">{{ $t('label.userList') }}</h3>
      <div class="box-tools">
        <template v-if="can(['create-user'])">
          <router-link :to="{name: 'create-user'}" class="btn btn-primary btn-sm">
            <i class="fa fa-plus"></i> {{ $t('string.add')}}
          </router-link>
        </template>
      </div>
    </div>
    <div class="box-body">
      <table class="table table-hover table-striped table-bordered user-list">
        <thead>
        <tr>
          <th>{{ $t('table.createdAt') }}</th>
          <th>{{ $t('table.action') }}</th>
          <th>{{ $t('table.name') }}</th>
          <th>{{ $t('table.username') }}</th>
          <th>{{ $t('table.roles') }}</th>
        </tr>
        </thead>
      </table>
    </div>
  </div>
</template>

<script>
  export default {
    name: "List",
    metaInfo() {
    	return {
    		title: this.$t('menu.userList'),
    		titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
    	}
    },
    data() {
      return {
        oTable: null,
      }
    },
    watch: {
      '$i18n.locale'() {
        this.oTable.clear()
        this.oTable.destroy()
        this.oTable = this.datatable()
        this.enabledAction()
        this.oTable.draw(true)
      }
    },
    methods: {
      datatable() {
        return $('.user-list').DataTable({
          stateSave: true,
          processing: true,
          serverSide: true,
          scrollX: true,
          pageLength: process.env.VUE_APP_PAGE_LENGTH,
          lengthMenu: this.$lengthMenu,
          ajax: {
            method: 'POST',
            url: process.env.VUE_APP_API + '/api/v1/user/datatable',
            data: (d) => {
              d.show = this.$t('string.show')
              d.edit = this.$t('string.edit')
              d.delete = this.$t('string.delete')
              d.na = this.$t('string.na')
              d.active = this.$t('string.active')
              d.deactivate = this.$t('string.deactivate')
              d.resetPassword = this.$t('string.restPassword')
              d.noPermission = this.$t('string.noPermission')
            },
            error: (xhr, error, code) => {
              this.onAccessDenied(xhr)
            }
          },
          columns: [
            {
              data: 'created_at',
              name: 'created_at',
              searchable: false,
              title: this.$t('table.createdAt')
            },
            {
              data: 'action',
              name: 'action',
              searchable: false,
              orderable: false,
              title: this.$t('table.action')
            },
            {
              data: 'name',
              name: 'name',
              title: this.$t('table.name')
            },
            {
              data: 'username',
              name: 'username',
              title: this.$t('table.username')
            },
            {
              data: 'role_list',
              name: 'role_list',
              title: this.$t('table.roles'),
            },
          ],
          language: {
            url: `/locale/${this.$i18n.locale}.json`
          },
        })
      },
      deleteUser(id) {
        const self = this
        this.$swal({
          title: self.$t('string.areYouSure?'),
          text: self.$t('string.youWillNotBeAbleToRevertThis!'),
          type: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: self.$t('string.yesDeleteIt'),
          cancelButtonText: self.$t('button.cancel')
        }).then((result) => {
          if (result.value) {
            this.$axios.post(process.env.VUE_APP_API + '/api/v1/user/delete', {
              user_id: id
            }).then((response) => {
              if (response.data.code === 1) {
                this.oTable.draw(true)
                this.onResponseSuccess()
              }
            })
          }
        }).catch((error) => {
          this.onResponseError(error)
        })
      },
      activeUser(id) {
        const self = this
        this.$swal({
          title: self.$t('string.areYouSure?'),
          text: self.$t('string.youWillNotBeAbleToRevertThis!'),
          type: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: self.$t('string.yesIWantIt'),
          cancelButtonText: self.$t('button.cancel')
        }).then((result) => {
          if (result.value) {
            this.$axios.post(process.env.VUE_APP_API + '/api/v1/user/active', {
              user_id: id
            }).then((response) => {
              if (response.data.code === 1) {
                this.oTable.draw(true)
              }
              this.onResponseSuccess()
            })
          }
        })
      },
      deactivateUser(id) {
        const self = this
        this.$swal({
          title: self.$t('string.areYouSure?'),
          text: self.$t('string.youWillNotBeAbleToRevertThis!'),
          type: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: self.$t('string.yesDeactivateIt!'),
          cancelButtonText: self.$t('button.cancel')
        }).then((result) => {
          if (result.value) {
            this.$axios.post(process.env.VUE_APP_API + '/api/v1/user/deactivate', {
              user_id: id
            }).then((response) => {
              if (response.data.code === 1) {
                this.oTable.draw(true)
              }
              this.onResponseSuccess()
            })
          }
        })
      },
      enabledAction() {
        const self = this
        this.clearAllEventListener([
          '.btn-show',
          '.btn-edit',
          '.btn-delete',
          '.btn-active',
          '.btn-deactivate',
          '.btn-reset-password'
        ])
        $(document).on('click', '.btn-delete', function () {
          self.deleteUser($(this).attr('data-id'))
        })
        $(document).on('click', '.btn-active', function () {
          self.activeUser($(this).attr('data-id'))
        })
        $(document).on('click', '.btn-deactivate', function () {
          self.deactivateUser($(this).attr('data-id'))
        })
        $(document).on('click', '.btn-show', function () {
          self.$router.push({
            name: 'show-user',
            params: {
              user_id: $(this).attr('data-id'),
            }
          })
        })
        $(document).on('click', '.btn-edit', function () {
          self.$router.push({
            name: 'edit-user',
            params: {
              user_id: $(this).attr('data-id'),
            }
          })
        })
        $(document).on('click', '.btn-reset-password', function () {
          self.$router.push({
            name: 'reset-password',
            params: {
              user_id: $(this).attr('data-id'),
            }
          })
        })
      },
    },
    mounted() {
      this.oTable = this.datatable()
      this.enabledAction()
    }
  }
</script>

<style scoped>

</style>
