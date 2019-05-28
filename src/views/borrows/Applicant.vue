<template>
  <div class="borrow">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('menu.applicant') }}</h3>
        <div class="pull-right box-tools">
          <a :href="`${baseUrl}/export/pending`" class="btn btn-info btn-sm">
            <i class="fa fa-file-excel-o"></i> {{ $t('label.exportAsExcel') }}
          </a>
        </div>
      </div>
      <div class="box-body">
        <div class="row">
          <div class="col-md-12 margin-bottom">
            <div class="btn-group">
              <button type="button" class="btn btn-default">{{ $t('label.showOrHideColumns') }}</button>
              <button type="button" class="btn btn-default dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                <span class="caret"></span>
                <span class="sr-only">Toggle Dropdown</span>
              </button>
              <ul class="dropdown-menu"
                  aria-labelledby="showColumnRow">
                <template v-for="(column, columnIndex) in columns">
                  <li @click="toggleColumn(column)"
                      :key="columnIndex">
                    <a href="javascript:void(0)"
                       :class="`${column.active ? 'text-blue' : 'text-red'}`">
                      <i :class="`fa fa-${column.active ? 'eye' : 'eye-slash'}`"></i>
                      {{ toTitle(column.title) }}
                    </a>
                  </li>
                </template>
              </ul>
            </div>
          </div>
          <div class="col-md-12">
            <div class="table-responsive">
              <table id="applicant-table"
                     class="table table-hover table-striped table-bordered">
                <thead>
                <tr>
                  <th>{{ $t('table.nationalIdNumber') }}</th>
                  <th>{{ $t('table.name') }}</th>
                  <th>{{ $t('table.amount') }}</th>
                  <th>{{ $t('table.duration') }}</th>
                  <th>{{ $t('table.type') }}</th>
                  <th>{{ $t('table.phone') }}</th>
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
        baseUrl: process.env.VUE_APP_API,
        columns: [
          {data: 'national_id_number', name: 'national_id_number', active: true, title: this.$t('table.nationalIdNumber')},
          {data: 'name', name: 'name', active: true, title: this.$t('table.name')},
          {data: 'amount', name: 'amount', active: true, title: this.$t('table.amount')},
          {data: 'duration', name: 'duration', active: true, title: this.$t('table.duration')},
          {data: 'type', name: 'type', active: true, title: this.$t('table.type')},
          {data: 'phone', name: 'phone', active: true, title: this.$t('table.phone')},
          {data: 'created_at', name: 'created_at', searchable: false, active: true, title: this.$t('table.createdAt')},
          {data: 'action', name: 'action', searchable: false, orderable: false, active: true, title: this.$t('table.action')}
        ]
      }
    },
    methods: {
      toTitle (str) {
        return str.replace(/\w\S*/g, (txt) => {
            return (txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()).replace(new RegExp('_', 'g'), ' ');
          }
        )
      },
      toggleColumn (column) {
        column.active = !column.active
        var localColumn = oTable.column(this.columns.indexOf(column))
        localColumn.visible(!localColumn.visible())
      },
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
      this.$nextTick(() => {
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
            columns: self.columns,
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
      })
    }
  }
</script>

<style scoped>

</style>
