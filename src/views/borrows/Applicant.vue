<template>
  <div class="borrow">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('list.applicant') }}</h3>
        <div class="pull-right box-tools">
          <a :href="`${baseUrl}/export`" class="btn btn-info btn-sm">
            <i class="fa fa-file-excel-o"></i> Export as Excel
          </a>
        </div>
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
  var oTable = null
  export default {
    name: 'Applicant',
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Applicant'
    },
    data () {
      return {
        baseUrl: process.env.VUE_APP_API
      }
    },
    methods: {
      onClickApprovedOrRejected (borrowId, status) {
        var self = this
        this.$swal.fire({
          title: 'Are you sure?',
          text: 'You won\'t be able to revert this!',
          type: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: `Yes, ${status}!`
        }).then((result) => {
          if (result.value) {
            this.$axios.post(process.env.VUE_APP_API + '/api/v1/borrows/approved', {
              id: borrowId,
              status: status
            })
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
      },
      onClickDeleteRecord (recordId) {
        var self = this
        this.$swal.fire({
          title: 'Are you sure?',
          text: 'You won\'t be able to revert this!',
          type: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
          if (result.value) {
            this.$axios.post(process.env.VUE_APP_API + '/api/v1/borrows/delete', {id: recordId})
              .then((response) => {
                if (response.data.code === 1) {
                  oTable.draw(true)
                }
                self.$swal.fire(
                  'Delete Applicant Request!',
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
      $(function () {
        oTable = $('#applicant-table').DataTable({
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
          ],
          language: {
            url: `/locale/${localStorage.getItem('locale')}.json`
          }
        })
        $(document).on('click', '.borrow-approved', function (e) {
          self.onClickApprovedOrRejected($(this).attr('data-borrow'), 'Approved')
        })
        $(document).on('click', '.borrow-rejected', function (e) {
          self.onClickApprovedOrRejected($(this).attr('data-borrow'), 'Rejected')
        })
        $(document).on('click', '.borrow-delete', function (e) {
          self.onClickDeleteRecord($(this).attr('data-borrow'))
        })
        $(document).on('click', '.borrow-show', function () {
          self.$router.push({
            name: 'BorrowerShow',
            params: {
              id: $(this).attr('data-borrow')
            }
          })
        })
      })
    }
  }
</script>

<style scoped>

</style>
