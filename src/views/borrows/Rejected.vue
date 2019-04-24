<template>
  <div class="borrow">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('list.rejected') }}</h3>
      </div>
      <div class="box-body">
        <div class="table-responsive">
          <table id="rejected-table" class="table table-hover table-striped table-bordered">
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
  var oTable = null
  export default {
    name: 'Rejected',
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Rejected'
    },
    methods: {
      onClickDeleteRecord (recordId) {
        var self = this
        this.$swal.fire({
          title: 'Are you sure?',
          text: 'You won\'t be able to revert this!',
          type: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: `Yes, I delete it!`
        }).then((result) => {
          if (result.value) {
            this.$axios.post(process.env.VUE_APP_API + '/api/v1/borrows/delete', {id: recordId})
              .then((response) => {
                if (response.data.code === 1) {
                  oTable.draw(true)
                }
                self.$swal.fire(
                  `${status} Applicant Request!`,
                  response.data.message,
                  response.data.code === 1 ? 'success' : 'error'
                )
              })
          }
        })
      }
    },
    mounted () {
      var self = this
      oTable = $('#rejected-table').DataTable({
        stateSave: true,
        processing: true,
        serverSide: true,
        ajax: {
          method: 'POST',
          url: process.env.VUE_APP_API + '/api/v1/borrows',
          data: (d) => {
            d.status = 'Rejected'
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
        ],
        language: {
          url: `/locale/${localStorage.getItem('locale')}.json`
        }
      })

      $(document).on('click', '.borrow-delete', function (e) {
        self.onClickDeleteRecord($(this).attr('data-borrow'))
      })
    }
  }
</script>

<style scoped>

</style>
