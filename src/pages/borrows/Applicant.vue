<template>
  <div class="borrow">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('list.applicant') }}</h3>
      </div>
      <div class="box-body">
        <div class="table-responsive">
          <table id="applicant-table" class="table table-hover table-striped table-bordered">
            <thead>
            <tr>
              <th>{{ $t('table.name') }}</th>
              <th>{{ $t('table.phone') }}</th>
              <th>{{ $t('table.nationalIdNumber') }}</th>
              <th>{{ $t('table.dateOfBirth') }}</th>
              <th>{{ $t('table.createdAt') }}</th>
              <th>{{ $t('table.actions') }}</th>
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
    name: 'Applicant',
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Applicant'
    },
    mounted () {
      $(function () {
        $('#applicant-table').DataTable({
          stateSave: true,
          processing: true,
          serverSide: true,
          ajax: {
            method: 'POST',
            url: process.env.VUE_APP_API + '/api/v1/borrows',
            data: (d) => {
              d.status = 'Pending'
            }
          },
          columns: [
            {data: 'name', name: 'name'},
            {data: 'phone', name: 'phone'},
            {data: 'national_id_number', name: 'national_id_number'},
            {data: 'date_of_birth', name: 'date_of_birth'},
            {data: 'created_at', name: 'created_at', searchable: false},
            {data: 'action', name: 'action', searchable: false, orderable: false}
          ],
          order: [
            [4, 'desc']
          ]
        })
      })
    }
  }
</script>

<style scoped>

</style>
