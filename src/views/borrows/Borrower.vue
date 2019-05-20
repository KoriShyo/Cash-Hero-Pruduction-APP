<template>
  <div class="borrow">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('list.borrowers') }}</h3>
        <div class="pull-right box-tools">
          <a :href="`${baseUrl}/export/approved`" class="btn btn-info btn-sm">
            <i class="fa fa-file-excel-o"></i> {{ $t('label.exportAsExcel') }}
          </a>
        </div>
      </div>
      <div class="box-body">
        <div class="table-responsive">
          <table id="borrow-table" class="table table-hover table-striped table-bordered">
            <thead>
            <tr>
              <th>{{ $t('table.borrowerId') }}</th>
              <th>{{ $t('table.name') }}</th>
              <th>{{ $t('table.amount') }}</th>
              <th>{{ $t('table.duration') }}</th>
              <th>{{ $t('table.type') }}</th>
              <th>{{ $t('table.phone') }}</th>
              <!--<th>{{ $t('table.nationalIdNumber') }}</th>-->
              <!--<th>{{ $t('table.dateOfBirth') }}</th>-->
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
    name: 'Borrower',
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Borrower'
    },
    data () {
      return {
        baseUrl: process.env.VUE_APP_API,
      }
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
      const self = this
      oTable = $('#borrow-table').DataTable({
        stateSave: true,
        processing: true,
        serverSide: true,
        ajax: {
          method: 'POST',
          url: process.env.VUE_APP_API + '/api/v1/borrows',
          data: (d) => {
            d.status = 'Approved'
          }
        },
        columns: [
          {data: 'borrower_id', name: 'borrower_id'},
          {data: 'name', name: 'name'},
          {data: 'amount', name: 'amount'},
          {data: 'duration', name: 'duration'},
          {data: 'type', name: 'type'},
          {data: 'phone', name: 'phone'},
          // {data: 'national_id_number', name: 'national_id_number'},
          // {data: 'date_of_birth', name: 'date_of_birth'},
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

      $(document).on('click', '.borrow-delete', function () {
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
      $(document).on('click', '.borrow-edit', function () {
        self.$router.push({
          name: 'BorrowerEdit',
          params: {
            id: $(this).attr('data-borrow')
          }
        })
      })
      $(document).on('click', '.borrow-new-loan', function () {
        self.$router.push({
          name: 'NewLoan',
          params: {
            borrowerId: $(this).attr('data-borrow')
          }
        })
      })
    }
  }
</script>

<style scoped>

</style>
