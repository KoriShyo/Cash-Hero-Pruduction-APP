<template>
  <div class="borrow">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('menu.borrower') }}</h3>
        <div class="pull-right box-tools d-sm-none d-md-block">
          <a :href="`${baseUrl}/export/approved`" class="btn btn-info btn-sm">
            <i class="fa fa-file-excel-o"></i> {{ $t('label.exportAsExcel') }}
          </a>
        </div>
      </div>
      <div class="box-body">
        <div class="row">
          <div class="dataTables_row_up">
            <div class="col-xs-8 col-sm-6 margin-bottom">
              <div class="btn-group">
                <button type="button" class="btn btn-default">{{ $t('label.showOrHideColumns') }}</button>
                <button type="button" class="btn btn-default dropdown-toggle" data-toggle="dropdown"
                        aria-haspopup="true" aria-expanded="false">
                  <span class="caret"></span>
                  <span class="sr-only">Toggle Dropdown</span>
                </button>
                <ul class="dropdown-menu"
                    aria-labelledby="showColumnRow">
                  <template v-for="(column, columnIndex) in columns">
                    <li @click="toggleColumn(columnIndex)"
                        :key="columnIndex">
                      <a href="javascript:void(0)"
                         :class="`${(!oTable || oTable.columns().visible()[columnIndex]) ? 'text-blue' : 'text-red'}`">
                        <i
                          :class="`fa fa-${(!oTable || oTable.columns().visible()[columnIndex]) ? 'eye' : 'eye-slash'}`"></i>
                        {{ $t(column.titleKey) }}
                      </a>
                    </li>
                  </template>
                </ul>
              </div>
            </div>
            <div class="col-xs-4 col-sm-6 margin-bottom d-md-none d-sm-block">
              <div class="pull-right box-tools">
                <a :href="`${baseUrl}/export/pending`" class="btn btn-info btn-sm">
                  <i class="fa fa-file-excel-o"></i> Excel
                </a>
              </div>
            </div>
          </div>
          <div class="col-md-12">
            <div>
              <table id="borrow-table" class="table table-hover table-striped table-bordered">
                <thead>
                <tr>
                  <th>{{ $t('table.actions') }}</th>
                  <th>{{ $t('table.createdAt') }}</th>
                  <th>{{ $t('table.borrowerId') }}</th>
                  <th>{{ $t('table.name') }}</th>
                  <th>{{ $t('table.gender') }}</th>
                  <th>{{ $t('table.phone') }}</th>
                  <th>{{ $t('table.email') }}</th>
                  <th>{{ $t('table.sourceData') }}</th>
                  <th>{{ $t('table.amount') }}</th>
                  <th>{{ $t('table.duration') }}</th>
                  <th>{{ $t('table.purposeLoan') }}</th>
                  <th>{{ $t('table.dateOfBirth') }}</th>
                  <th>{{ $t('table.address') }}</th>
                  <th>{{ $t('table.province') }}</th>
                  <th>{{ $t('table.nationalIdNumber') }}</th>
                  <th>{{ $t('table.relativeName') }}</th>
                  <th>{{ $t('table.relativeContactPhone') }}</th>
                  <th>{{ $t('table.occupation') }}</th>
                  <th>{{ $t('table.companyName') }}</th>
                  <th>{{ $t('table.companyContactPhone') }}</th>
                  <th>{{ $t('table.grossMonthlyIncome') }}</th>
                  <th>{{ $t('table.maritalStatus') }}</th>
                  <th>{{ $t('table.borrowEducationId') }}</th>
                  <th>{{ $t('table.loanType') }}</th>
                  <th>{{ $t('table.companyType') }}</th>
                  <th>{{ $t('table.schoolName') }}</th>
                  <th>{{ $t('table.sourceOfInformation') }}</th>
                  <th>{{ $t('table.bankName') }}</th>
                  <th>{{ $t('table.bankAccountNumber') }}</th>
                  <th>{{ $t('table.facebookLink') }}</th>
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
        name: 'Borrower',
        metaInfo: {
            title: process.env.VUE_APP_NAME,
            titleTemplate: '%s | Borrower'
        },
        computed: {
            columns() {
                return [
                    {
                        data: 'action',
                        name: 'action',
                        searchable: false,
                        orderable: false,
                        title: this.$t('table.action'),
                        titleKey: 'table.actions',
                        width: "8%"
                    },
                    {
                        data: 'marked_at',
                        name: 'marked_at',
                        searchable: false,
                        title: this.$t('table.approvedAt'),
                        titleKey: 'table.approvedAt',
                        width: "8%"
                    },
                    {
                        data: 'borrower_id',
                        name: 'borrower_id',
                        title: this.$t('table.borrowerId'),
                        titleKey: 'table.borrowerId',
                        width: "8%"
                    },
                    {data: 'name', name: 'name', title: this.$t('table.name'), titleKey: 'table.name', width: "8%"},
                    {
                        data: 'gender',
                        name: 'gender',
                        title: this.$t('table.gender'),
                        titleKey: 'table.gender',
                        width: "8%"
                    },
                    {data: 'phone', name: 'phone', title: this.$t('table.phone'), titleKey: 'table.phone', width: "8%"},
                    {data: 'email', name: 'email', title: this.$t('table.email'), titleKey: 'table.email', width: "8%"},
                    {
                        data: 'source_data',
                        name: 'source_data',
                        title: this.$t('table.sourceData'),
                        titleKey: 'table.sourceData',
                        width: "8%"
                    },
                    {
                        data: 'amount',
                        name: 'amount',
                        title: this.$t('table.amount'),
                        titleKey: 'table.amount',
                        width: "8%"
                    },
                    {
                        data: 'duration',
                        name: 'duration',
                        title: this.$t('table.duration'),
                        titleKey: 'table.duration',
                        width: "8%"
                    },
                    {
                        data: 'type',
                        name: 'type',
                        title: this.$t('table.loanTypeId'),
                        titleKey: 'table.loanTypeId',
                        width: "8%"
                    },
                    {
                        data: 'date_of_birth',
                        name: 'date_of_birth',
                        title: this.$t('table.dateOfBirth'),
                        titleKey: 'table.dateOfBirth',
                        width: "8%"
                    },
                    {
                        data: 'address',
                        name: 'address',
                        title: this.$t('table.address'),
                        titleKey: 'table.address',
                        width: "8%"
                    },
                    {
                        data: 'province',
                        name: 'province',
                        title: this.$t('table.province'),
                        titleKey: 'table.province',
                        width: "8%"
                    },
                    {
                        data: 'national_id_number',
                        name: 'national_id_number',
                        title: this.$t('table.nationalIdNumber'),
                        titleKey: 'table.nationalIdNumber',
                        width: "8%"
                    },
                    {
                        data: 'relative_name',
                        name: 'relative_name',
                        title: this.$t('table.relativeName'),
                        titleKey: 'table.relativeName',
                        width: "8%"
                    },
                    {
                        data: 'relative_contact_phone',
                        name: 'relative_contact_phone',
                        title: this.$t('table.relativeContactPhone'),
                        titleKey: 'table.relativeContactPhone',
                        width: "8%"
                    },
                    {
                        data: 'occupation',
                        name: 'occupation',
                        title: this.$t('table.occupation'),
                        titleKey: 'table.occupation',
                        width: "8%"
                    },
                    {
                        data: 'company_name',
                        name: 'company_name',
                        title: this.$t('table.companyName'),
                        titleKey: 'table.companyName',
                        width: "8%"
                    },
                    {
                        data: 'company_contact_phone',
                        name: 'company_contact_phone',
                        title: this.$t('table.companyContactPhone'),
                        titleKey: 'table.companyContactPhone',
                        width: "8%"
                    },
                    {
                        data: 'gross_monthly_income',
                        name: 'gross_monthly_income',
                        title: this.$t('table.grossMonthlyIncome'),
                        titleKey: 'table.grossMonthlyIncome',
                        width: "8%"
                    },
                    {
                        data: 'marital_status',
                        name: 'marital_status',
                        title: this.$t('table.maritalStatus'),
                        titleKey: 'table.maritalStatus',
                        width: "8%"
                    },
                    {
                        data: 'borrow_education.name',
                        name: 'borrowEducation.name',
                        title: this.$t('table.borrowEducationId'),
                        titleKey: 'table.borrowEducationId',
                        width: "8%"
                    },
                    {
                        data: 'loan_type.name',
                        name: 'loanType.name',
                        title: this.$t('table.purposeLoan'),
                        titleKey: 'table.purposeLoan',
                        width: "8%"
                    },
                    {
                        data: 'company_type',
                        name: 'company_type',
                        title: this.$t('table.companyType'),
                        titleKey: 'table.companyType',
                        width: "8%"
                    },
                    {
                        data: 'school_name',
                        name: 'school_name',
                        title: this.$t('table.schoolName'),
                        titleKey: 'table.schoolName',
                        width: "8%"
                    },
                    {
                        data: 'source_of_information',
                        name: 'source_of_information',
                        title: this.$t('table.sourceOfInformation'),
                        titleKey: 'table.sourceOfInformation',
                        width: "8%"
                    },
                    {
                        data: 'bank_name',
                        name: 'bank_name',
                        title: this.$t('table.bankName'),
                        titleKey: 'table.bankName',
                        width: "8%"
                    },
                    {
                        data: 'bank_account_number',
                        name: 'bank_account_number',
                        title: this.$t('table.bankAccountNumber'),
                        titleKey: 'table.bankAccountNumber',
                        width: "8%"
                    },
                    {
                        data: 'facebook_link',
                        name: 'facebook_link',
                        title: this.$t('table.facebookLink'),
                        titleKey: 'table.facebookLink',
                        width: "8%"
                    },
                ]
            }
        },
        watch: {
            "$i18n.locale": function () {
                this.oTable.destroy()
                this.oTable = this.dataTable()
                this.oTable.draw(true)
            },
            'oTable': function () {
                this.setButtonAction()
            }
        },
        data() {
            return {
                baseUrl: process.env.VUE_APP_API,
                oTable: null,
            }
        },
        methods: {
            toggleColumn(column) {
                column = this.oTable.column(column);
                column.visible(!column.visible());
            },
            onClickDeleteRecord(recordId) {
                var self = this
                this.$swal({
                    title: this.$t('string.areYouSure?'),
                    text: this.$t('string.youWillNotBeRevert'),
                    type: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#3085d6',
                    cancelButtonColor: '#d33',
                    confirmButtonText: this.$t('string.yesIDeleteIt!'),
                    cancelButtonText: this.$t('string.cancel')
                }).then((result) => {
                    if (result.value) {
                        this.$axios.post(process.env.VUE_APP_API + '/api/v1/borrows/delete', {id: recordId})
                            .then((response) => {
                                if (response.data.code === 1) {
                                    self.oTable.draw(true)
                                }
                                self.$swal.fire(
                                    this.$t('string.deleted'),
                                    this.$t('string.theRequestHaveBeenProceeded'),
                                    'success'
                                )
                            })
                    }
                })
            },
            dataTable() {
                let self = this
                return $('#borrow-table').DataTable({
                    stateSave: true,
                    processing: true,
                    serverSide: true,
                    scrollX: true,
                    scrollCollapse: true,
                    pageLength: 100,
                    ajax: {
                        method: 'POST',
                        url: process.env.VUE_APP_API + '/api/v1/borrows',
                        data: (d) => {
                            d.status = 'Approved'
                            d.labelShow = self.labelShow
                            d.labelEdit = self.labelEdit
                            d.labelAddLoan = self.labelAddLoan
                            d.labelDelete = self.labelDelete
                        }
                    },
                    columns: self.columns,
                    order: [
                        [2, 'desc']
                    ],
                    language: {
                        url: `/locale/${localStorage.getItem('locale')}.json`
                    }
                })
            },
            updateToLoandisk(id) {
                var self = this
                this.$swal.fire({
                    title: 'Are you sure?',
                    text: 'You want to update client to Loandisk system.',
                    type: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#3085d6',
                    cancelButtonColor: '#d33',
                    confirmButtonText: 'Yes, I am sure!'
                }).then((result) => {
                    if (result.value) {
                        this.$isLoading(true)
                        this.$axios.post(process.env.VUE_APP_API + '/api/v1/borrows/update-to-loandisk', {id: id})
                            .then((response) => {
                                if (response.data.code === 1) {
                                    self.oTable.draw(true)
                                    self.$swal.fire(
                                        'Update to Loandisk',
                                        'Uploaded',
                                        'success'
                                    )
                                } else {
                                    if (response.data.message.length > 0) {
                                        let messages = response.data.message
                                        let html = '<ul>';
                                        messages.forEach((message) => {
                                            html += '<li>'+message+'</li>'
                                        })
                                        html += '</ul>'
                                        self.$toastr('warning', html, 'Loandisk Integration')
                                    } else {
                                        self.$toastr('warning', response.data.message, 'Loandisk Integration')
                                    }
                                }
                            }).finally((response) => {
                            this.$isLoading(false)
                        })
                    }
                })
            },
            setButtonAction() {
                this.clearEventHandlers([
                    '.borrow-delete',
                    '.borrow-show',
                    '.borrow-edit',
                    '.borrow-new-loan',
                    '.borrow-update-to-loandisk'
                ])
                let self = this
                $(document).on('click', '.borrow-update-to-loandisk', function (e) {
                    self.updateToLoandisk($(this).attr('data-borrow'))
                })
                $(document).on('click', '.borrow-delete', function (e) {
                    e.preventDefault()
                    self.onClickDeleteRecord($(this).attr('data-borrow'))
                })
                $(document).on('click', '.borrow-show', function (e) {
                    e.preventDefault()
                    self.$router.push({
                        name: 'BorrowerShow',
                        params: {
                            id: $(this).attr('data-borrow')
                        }
                    })
                })
                $(document).on('click', '.borrow-edit', function (e) {
                    e.preventDefault()
                    self.$router.push({
                        name: 'BorrowerEdit',
                        params: {
                            id: $(this).attr('data-borrow')
                        }
                    })
                })
                $(document).on('click', '.borrow-new-loan', function (e) {
                    e.preventDefault()
                    let borrowerId = $(this).attr('data-borrow')
                    self.newLoan(borrowerId)
                })
            },
            newLoan(borrowerId) {
                let self = this
                this.$swal({
                    title: 'Are you sure?',
                    text: 'You need to add new loan for this client?',
                    type: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#3085d6',
                    cancelButtonColor: '#d33',
                    confirmButtonText: `Yes, I want it!`
                }).then((result) => {
                    if (result.value) {
                        self.$router.push({
                            name: 'NewLoan',
                            params: {
                                borrowerId: borrowerId
                            }
                        })
                    }
                })
            }
        },
        mounted() {
            const self = this
            this.$nextTick(() => {
                $(function () {
                    $.fn.DataTable.ext.pager.numbers_length = 4
                    self.oTable = self.dataTable()
                })
            })
        }
    }
</script>

<style scoped>

</style>
