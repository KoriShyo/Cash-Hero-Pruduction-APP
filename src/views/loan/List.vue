<template>
  <div class="referral">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ title }}</h3>
      </div>
      <div class="box-body">
        <table id="loan-table" class="table table-hover table-striped table-bordered">
          <thead>
          <tr>
            <th>{{ $t('table.action') }}</th>
            <th>{{ $t('table.lendingDate') }}</th>
            <th>{{ $t('table.refundDate') }}</th>
            <th>{{ $t('table.loanId') }}</th>
            <th>{{ $t('table.borrowerId') }}</th>
            <th>{{ $t('table.borrower') }}</th>
            <th>{{ $t('table.amount') }}</th>
            <th>{{ $t('table.estPaybackDate') }}</th>
            <th>{{ $t('table.actPaybackDate') }}</th>
            <th>{{ $t('table.dayDifference') }}</th>
            <th>{{ $t('table.daysOverdue') }}</th>
            <th>{{ $t('table.monthlyInterest') }}</th>
            <th>{{ $t('table.estPaybackAmount') }}</th>
            <th>{{ $t('table.actPaybackAmount') }}</th>
            <th>{{ $t('table.monthYearPayback') }}</th>
            <th>{{ $t('table.principal') }}</th>
            <th>{{ $t('table.interestIncome') }}</th>
            <th>{{ $t('table.lateFee') }}</th>
            <th>{{ $t('table.collacteralNumber') }}</th>
            <th>{{ $t('table.typeOfCollacteral') }}</th>
            <th>{{ $t('table.isRepeatBorrower') }}</th>
            <th>{{ $t('table.needToCollect') }}</th>
            <th>{{ $t('table.moneySent') }}</th>
            <th>{{ $t('table.payback') }}</th>
            <th>{{ $t('table.provideCollateral') }}</th>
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
  let oTable = null
  export default {
    name: 'LoanList',
    props: {
      filter: {
        type: String
      },
      title: {
        type: String
      }
    },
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
      },
      dataTable() {
        let self = this
        oTable = $('#loan-table').DataTable({
          stateSave: true,
          processing: true,
          serverSide: true,
          scrollX: true,
          scrollCollapse: true,
          ajax: {
            method: 'POST',
            url: process.env.VUE_APP_API + '/api/v1/loan',
            data: (d) => {
              d.filter = self.filter
            }
          },
          columns: [
            {data: 'action', name: 'action', searchable: false, orderable: false},
            {data: 'start', name: 'start', searchable: false, orderable: false},
            {data: 'end', name: 'end', searchable: false, orderable: false},
            {data: 'loan_id', name: 'loan_id'},
            {data: 'borrower.borrower_id', name: 'borrower.borrower_id'},
            {data: 'borrower.name', name: 'borrower.name'},
            {data: 'amount', name: 'amount'},
            {data: 'est_payback_date', name: 'est_payback_date'},
            {data: 'act_payback_date', name: 'act_payback_date'},
            {data: 'day_difference', name: 'day_difference'},
            {data: 'days_overdue', name: 'days_overdue'},
            {data: 'monthly_interest', name: 'monthly_interest'},
            {data: 'est_payback_amount', name: 'est_payback_amount'},
            {data: 'act_payback_amount', name: 'act_payback_amount'},
            {data: 'month_year_payback', name: 'month_year_payback'},
            {data: 'principal', name: 'principal'},
            {data: 'interest_income', name: 'interest_income'},
            {data: 'late_fee', name: 'late_fee'},
            {data: 'collacteral_number', name: 'collacteral_number'},
            {data: 'type_of_collacteral', name: 'type_of_collacteral'},
            {data: 'is_repeat_borrower', name: 'is_repeat_borrower'},
            {data: 'need_to_collect', name: 'need_to_collect'},
            {data: 'money_sent', name: 'money_sent'},
            {data: 'payback', name: 'payback'},
            {data: 'provide_collateral', name: 'provide_collateral'},
          ],
          language: {
            url: `/locale/${localStorage.getItem('locale')}.json`
          },
          columnDefs: [
            { width: 250, targets: [0, 1, 2, 3, 4, 5, 6]},
          ],
          fixedColumns: true
        })

      },
      setButtonAction() {
        let self = this
        $(document).on('click', '.refund', function () {
          let id = $(this).attr('data-loan')
          self.refundOrRevert(id, 'refund')
        })
        $(document).on('click', '.edit', function () {
          let loanId = $(this).attr('data-loan')
          let borrowerId = $(this).attr('data-borrow')
          self.$router.push({
            name: 'NewLoan',
            params: {
              borrowerId: borrowerId,
              loanId: loanId,
            }
          })
        })
        $(document).on('click', '.revert', function () {
          let id = $(this).attr('data-loan')
          self.refundOrRevert(id, 'revert')
        })
      }
    },
    mounted() {
      this.dataTable()
      this.setButtonAction()
    }
  }
</script>

<style scoped>

</style>
