<template>
  <div class="invest">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('list.personalLoanInterestRate') }}</h3>
        <div class="box-tools pull-right">
          <router-link :to="{name: 'PersonalLoanInterestRateCreate'}"
                  class="btn btn-primary btn-sm"
                  data-widget="remove">
            <i class="fa fa-plus-circle"></i> {{ $t('personalLoanInterestRate.newInterestRate') }}
          </router-link>
        </div>
      </div>
      <div class="box-body">
        <table id="personal-loan-interest-rate-table"
               class="table table-hover table-striped table-bordered">
          <thead>
          <tr>
            <th>{{ $t('table.action') }}</th>
            <th>{{ $t('table.createdAt') }}</th>
            <th>{{ $t('table.startAmount') }}</th>
            <th>{{ $t('table.endAmount') }}</th>
            <th>{{ $t('table.startMonth') }}</th>
            <th>{{ $t('table.endMonth') }}</th>
            <th>{{ $t('table.percentage') }}</th>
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
  export default {
    name: 'PersonalLoanInterestRate',
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: 'Personal Loan Interest rate | %s'
    },
    data () {
      return {
        oTable: null
      }
    },
    watch: {
      "$i18n.locale": function () {
        this.oTable.clear()
        this.oTable.destroy()
        this.oTable = this.refreshTable()
        this.oTable.draw(true)
      }
    },
    methods: {
      refreshDataTable () {
        oTable.draw(true)
      },
      deleteInterest (id) {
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
            self.$axios.post(process.env.VUE_APP_API + '/api/v1/interest-rate/personal-loan/delete', {id: id})
              .then((response) => {
                if (response.data.code === 1) {
                  self.refreshDataTable()
                }
                self.$swal.fire(
                  'Delete Interest Rate Request!',
                  response.data.message,
                  response.data.code === 1 ? 'success' : 'error'
                )
              })
          }
        })
      },
      markAsActiveInterestRate (id, active) {
        var self = this
        this.$swal.fire({
          title: 'Are you sure?',
          text: 'You won\'t be able to revert this!',
          type: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: 'Yes, active it!'
        }).then((result) => {
          if (result.value) {
            self.$axios.post(process.env.VUE_APP_API + '/api/v1/interest-rate/mark-as-active', {
              id: id,
              active: active
            })
              .then((response) => {
                if (response.data.code === 1) {
                  self.refreshDataTable()
                }
                self.$swal.fire(
                  'Active Interest Rate Request!',
                  response.data.message,
                  response.data.code === 1 ? 'success' : 'error'
                )
              })
          }
        })
      },
      refreshTable(){
        return $('#personal-loan-interest-rate-table').DataTable({
          stateSave: true,
          processing: true,
          serverSide: true,
          scrollX: true,
          scrollCollapse: true,
          ajax: {
            method: 'POST',
            url: process.env.VUE_APP_API + '/api/v1/interest-rate/personal-loan'
          },
          columns: [
            {data: 'action', name: 'action', searchable: false, orderable: false, width: '2%'},
            {data: 'created_at', name: 'created_at', searchable: false, width: '8%'},
            {data: 'start_amount', name: 'start_amount', width: '8%'},
            {data: 'end_amount', name: 'end_amount', width: '8%'},
            {data: 'start', name: 'start', width: '8%'},
            {data: 'end', name: 'end', width: '8%'},
            {data: 'percentage', name: 'percentage', width: '8%'},
          ],
          order: [[2, 'asc']],
          language: {
            url: `/locale/${localStorage.getItem('locale')}.json`
          },
          fixedColumns: true
        })
      }
    },
    mounted () {
      this.oTable = this.refreshTable()
      var self = this
      $(document).on('click', '.interest-rate-delete', function () {
        self.deleteInterest($(this).attr('data-interest-rate'))
      })
      $(document).on('click', '.interest-rate-mark-as-inactive', function () {
        self.markAsActiveInterestRate($(this).attr('data-interest-rate'), false)
      })
      $(document).on('click', '.interest-rate-mark-as-active', function () {
        self.markAsActiveInterestRate($(this).attr('data-interest-rate'), true)
      })

      $(document).on('click', '.interest-rate-edit', function () {
        var id = $(this).attr('data-interest-rate')
        self.$router.push({
          name: 'PersonalLoanInterestRateEdit',
          params: {
            id: id
          }
        })
      })
    }
  }
</script>

<style scoped>

</style>
