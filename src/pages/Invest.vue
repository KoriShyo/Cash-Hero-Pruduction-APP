<template>
  <div class="invest">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('list.Investors') }}</h3>
      </div>
      <div class="box-body">
        <div class="table-responsive">
          <table id="invest-table" class="table table-hover table-striped table-bordered">
            <thead>
            <tr>
              <th>{{ $t('table.name') }}</th>
              <th>{{ $t('table.type') }}</th>
              <th>{{ $t('table.amount') }}</th>
              <th>{{ $t('table.phone') }}</th>
              <th>{{ $t('table.createdAt') }}</th>
              <th>{{ $t('table.action') }}</th>
            </tr>
            </thead>
            <tbody>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'Invest',
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Invest'
    },
    mounted () {
      $(function () {
        $('#invest-table').DataTable({
          stateSave: true,
          processing: true,
          serverSide: true,
          ajax: {
            method: 'POST',
            url: process.env.VUE_APP_API + '/api/v1/invests'
          },
          columns: [
            {data: 'name', name: 'name'},
            {data: 'invest_type.name', name: 'name'},
            {data: 'amount', name: 'amount'},
            {data: 'phone', name: 'phone'},
            {data: 'created_at', name: 'created_at', searchable: false},
            {data: 'action', name: 'action', searchable: false, orderable: false}
          ]
        })
      })
    }
  }
</script>

<style scoped>

</style>
