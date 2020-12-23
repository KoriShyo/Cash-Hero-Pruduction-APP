<template>
  <div class="box box-primary">
    <div class="box-header with-border">
      <h3 class="box-title">{{ $t('label.permissionList') }}</h3>
    </div>
    <div class="box-body">
      <table class="table table-hover table-striped table-bordered permission-list">
        <thead>
        <tr>
          <th>{{ $t('table.createdAt') }}</th>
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
    		title: this.$t('menu.permissionList'),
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
        this.oTable.draw(true)
      }
    },
    methods: {
      datatable() {
        return $('.permission-list').DataTable({
          stateSave: true,
          processing: true,
          serverSide: true,
          scrollX: true,
          pageLength: process.env.VUE_APP_PAGE_LENGTH,
          lengthMenu: this.$lengthMenu,
          ajax: {
            method: 'POST',
            url: process.env.VUE_APP_API + '/api/v1/permission/datatable',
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
      }
    },
    mounted() {
      this.oTable = this.datatable()
    }
  }
</script>

<style scoped>

</style>
