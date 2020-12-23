<template>
  <div class="box box-primary">
    <div class="box-header with-border">
      <h3 class="box-title">{{ $t('label.roleList') }}</h3>
      <div class="box-tools">
        <template v-if="can(['create-role'])">
          <router-link :to="{name: 'create-role'}" class="btn btn-primary btn-sm">
            <i class="fa fa-plus"></i> {{ $t('string.add')}}
          </router-link>
        </template>
      </div>
    </div>
    <div class="box-body">
      <table class="table table-hover table-striped table-bordered role-list">
        <thead>
        <tr>
          <th>{{ $t('table.createdAt') }}</th>
          <th>{{ $t('table.action') }}</th>
          <th>{{ $t('table.name') }}</th>
          <th>{{ $t('table.guardName') }}</th>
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
    		title: this.$t('menu.roleList'),
    		titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
    	}
    },
    data() {
      return {
        oTable: null,
      }
    },
    watch: {
      '$i18n.locale': function () {
        this.oTable.clear()
        this.oTable.destroy()
        this.oTable = this.datatable()
        this.enabledAction()
        this.oTable.draw(true)
      }
    },
    methods: {
      datatable() {
        return $('.role-list').DataTable({
          stateSave: true,
          processing: true,
          serverSide: true,
          scrollX: true,
          pageLength: process.env.VUE_APP_PAGE_LENGTH,
          lengthMenu: this.$lengthMenu,
          ajax: {
            method: 'POST',
            url: process.env.VUE_APP_API + '/api/v1/role/datatable',
            data: (d) => {
              d.show = this.$t('string.show')
              d.edit = this.$t('string.edit')
              d.delete = this.$t('string.delete')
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
              data: 'guard_name',
              name: 'guard_name',
              title: this.$t('table.guardName')
            },
          ],
          language: {
            url: `/locale/${this.$i18n.locale}.json`
          },
        })
      },
      deleteRole(id) {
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
            this.$axios.post(process.env.VUE_APP_API + '/api/v1/role/delete', {
              role_id: id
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
      enabledAction() {
        const self = this
        this.clearAllEventListener([
          '.btn-show',
          '.btn-edit',
          '.btn-delete'
        ])
        $(document).on('click', '.btn-delete', function () {
          self.deleteRole($(this).attr('data-id'))
        })
        $(document).on('click', '.btn-show', function () {
          self.$router.push({
            name: 'show-role',
            params: {
              role_id: $(this).attr('data-id'),
            }
          })
        })
        $(document).on('click', '.btn-edit', function () {
          self.$router.push({
            name: 'edit-role',
            params: {
              role_id: $(this).attr('data-id'),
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
