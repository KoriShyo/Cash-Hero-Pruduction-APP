<template>
  <div class="borrow">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('menu.draft') }}</h3>
        <div class="pull-right box-tools">
          <a :href="`${baseUrl}/export/approved`" class="btn btn-info btn-sm">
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
                       :class="`${(!oTable || oTable.columns().visible()[columnIndex]) ? 'text-blue' : 'text-red'}`">
                      <i :class="`fa fa-${(!oTable || oTable.columns().visible()[columnIndex]) ? 'eye' : 'eye-slash'}`"></i>
                      {{ $t(column.titleKey) }}
                    </a>
                  </li>
                </template>
              </ul>
            </div>
          </div>
          <div class="col-md-12">
            <div>
              <table id="borrow-table" class="table table-hover table-striped table-bordered">
                <thead>
                <tr>
                  <th>{{ $t('table.nationalIdNumber') }}</th>
                  <th>{{ $t('table.name') }}</th>
                  <th>{{ $t('table.amount') }}</th>
                  <th>{{ $t('table.duration') }}</th>
                  <th>{{ $t('table.loanTypeId') }}</th>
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
    name: 'Draft',
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Draft'
    },
    computed: {
      columns () {
        return [
          {data: 'national_id_number', name: 'national_id_number', title: this.$t('table.nationalIdNumber'), titleKey: 'table.nationalIdNumber'},
          {data: 'name', name: 'name', title: this.$t('table.name'), titleKey: 'table.name'},
          {data: 'amount', name: 'amount', title: this.$t('table.amount'), titleKey: 'table.amount'},
          {data: 'duration', name: 'duration', title: this.$t('table.duration'), titleKey: 'table.duration'},
          {data: 'type', name: 'type', title: this.$t('table.loanTypeId'), titleKey: 'table.loanTypeId'},
          {data: 'phone', name: 'phone', title: this.$t('table.phone'), titleKey: 'table.phone'},
          {data: 'created_at', name: 'created_at', searchable: false, title: this.$t('table.createdAt'), titleKey: 'table.createdAt'},
          {data: 'action', name: 'action', searchable: false, orderable: false, title: this.$t('table.action'), titleKey: 'table.actions'},
        ]
      }
    },
    watch: {
      "$i18n.locale": function() {
        this.oTable.destroy()
        this.oTable = this.dataTable()
        this.oTable.draw(true)
      },
      'oTable': function () {
        this.setButtonAction()
      }
    },
    data () {
      return {
        baseUrl: process.env.VUE_APP_API,
        oTable: null,
      }
    },
    methods: {
      toggleColumn (column) {
        column = this.oTable.column(column);
        column.visible( ! column.visible() );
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
          confirmButtonText: `Yes, I delete it!`
        }).then((result) => {
          if (result.value) {
            this.$axios.post(process.env.VUE_APP_API + '/api/v1/borrows/delete', {id: recordId})
              .then((response) => {
                if (response.data.code === 1) {
                  self.oTable.draw(true)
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
      revertToApplicant (recordId) {
        var self = this
        this.$swal.fire({
          title: 'Are you sure?',
          text: 'You won\'t be able to revert this!',
          type: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: `Yes, I revert it!`
        }).then((result) => {
          if (result.value) {
            this.$axios.post(process.env.VUE_APP_API + '/api/v1/borrows/move-from-draft-to-applicant', {id: recordId})
              .then((response) => {
                if (response.data.code === 1) {
                  self.oTable.draw(true)
                }
                self.$swal.fire(
                  `The applicant was moved`,
                  response.data.message,
                  response.data.code === 1 ? 'success' : 'error'
                )
              })
          }
        })
      },
      dataTable () {
        let self = this
        return $('#borrow-table').DataTable({
          stateSave: true,
          processing: true,
          serverSide: true,
          scrollX: true,
          scrollCollapse: true,
          ajax: {
            method: 'POST',
            url: process.env.VUE_APP_API + '/api/v1/borrows',
            data: (d) => {
              d.status = 'Draft'
            }
          },
          columns: self.columns,
          order: [
            [4, 'desc']
          ],
          language: {
            url: `/locale/${localStorage.getItem('locale')}.json`
          },
          columnDefs: [
            { width: 250, targets: self.columns.map((n, i) => i)},
          ],
          fixedColumns: true
        })
      },
      setButtonAction () {
        let self = this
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
        $(document).on('click', '.borrow-to-be-applicant', function () {
          self.revertToApplicant($(this).attr('data-borrow'))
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
    },
    mounted () {
      const self = this
      this.$nextTick(() => {
        $(function () {
          self.oTable = self.dataTable()
        })
      })
    }
  }
</script>

<style scoped>

</style>
