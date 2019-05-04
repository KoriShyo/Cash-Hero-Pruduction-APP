<template>
  <div class="referral">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('list.loan') }}</h3>
      </div>
      <div class="box-body">
        <table id="loan-table" class="table table-hover table-striped table-bordered">
          <thead>
          <tr>
            <th>{{ $t('table.id') }}</th>
            <th>{{ $t('table.loanId') }}</th>
            <th>{{ $t('table.borrower') }}</th>
            <th>{{ $t('table.amount') }}</th>
            <th>{{ $t('table.lendingDate') }}</th>
            <th>{{ $t('table.refundDate') }}</th>
            <!--<th>{{ $t('table.createdAt') }}</th>-->
            <th>{{ $t('table.action') }}</th>
          </tr>
          </thead>
          <tbody>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
  var oTable = null
  export default {
    name: 'LoanList',
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Loan'
    },
    methods: {
      refreshDataTable() {
        oTable.draw(true)
      },
      refundOrRevert(id, type) {
        this.$isLoading(true)
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/loan/refund', {
          id: id,
          type: type
        }).then((response) => {
          if (response.data.code === 1) {
            this.refreshDataTable()
            this.$isLoading(false)
          }
        })
      }
    },
    mounted() {
      let self = this
      oTable = $('#loan-table').DataTable({
        stateSave: true,
        processing: true,
        serverSide: true,
        ajax: {
          method: 'POST',
          url: process.env.VUE_APP_API + '/api/v1/loan'
        },
        columns: [
          {data: 'borrower.id', name: 'borrower.id'},
          {data: 'borrower.loan_id', name: 'borrower.loan_id'},
          {data: 'borrower.name', name: 'borrower.name'},
          {data: 'amount', name: 'amount'},
          {data: 'start', name: 'start', searchable: false, orderable: false},
          {data: 'end', name: 'end', searchable: false, orderable: false},
          // {data: 'created_at', name: 'created_at', searchable: false, orderable: false},
          {data: 'action', name: 'action', searchable: false, orderable: false}
        ],
        language: {
          url: `/locale/${localStorage.getItem('locale')}.json`
        }
      })

      $(document).on('click', '.refund', function () {
        var id = $(this).attr('data-loan')
        self.refundOrRevert(id, 'refund')
      })
      $(document).on('click', '.revert', function () {
        var id = $(this).attr('data-loan')
        self.refundOrRevert(id, 'revert')
      })
    }
  }
</script>

<style scoped>

</style>
