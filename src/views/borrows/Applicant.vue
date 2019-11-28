<template>
  <div class="borrow">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('menu.applicant') }}</h3>
        <div class="pull-right box-tools d-sm-none d-md-block">
          <a :href="`${baseUrl}/export/pending`" class="btn btn-info btn-sm margin-right-5">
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
                        aria-haspopup="true"
                        aria-expanded="false">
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
              <table id="applicant-table"
                     class="table table-hover table-striped table-bordered">
                <thead>
                <tr>
                  <th>{{ $t('table.actions') }}</th>
                  <th>{{ $t('table.createdAt') }}</th>
                  <th>{{ $t('table.borrowerId') }}</th>
                  <th>{{ $t('table.name') }}</th>
                  <th>{{ $t('table.score') }}</th>
                  <th>{{ $t('table.nationalIdNumber') }}</th>
                  <th>{{ $t('table.phone') }}</th>
                  <th>{{ $t('table.email') }}</th>
                  <th>{{ $t('table.amount') }}</th>
                  <th>{{ $t('table.duration') }}</th>
                  <th>{{ $t('table.type') }}</th>
                  <th>{{ $t('table.gender') }}</th>
                  <th>{{ $t('table.dateOfBirth') }}</th>
                  <th>{{ $t('table.age') }}</th>
                  <th>{{ $t('table.maritalStatus') }}</th>
                  <th>{{ $t('table.address') }}</th>
                  <th>{{ $t('table.commune')}}</th>
                  <th>{{ $t('table.district') }}</th>
                  <th>{{ $t('table.province') }}</th>
                  <th>{{ $t('table.howLongHaveBeenLivingThere') }}</th>
                  <th>{{ $t('table.borrowEducationId') }}</th>
                  <th>{{ $t('table.schoolName') }}</th>
                  <th>{{ $t('table.graduateYear') }}</th>
                  <th>{{ $t('table.studyMajor') }}</th>
                  <th>{{ $t('table.purposeLoan') }}</th>
                  <th>{{ $t('table.companyName') }}</th>
                  <th>{{ $t('table.companyType') }}</th>
                  <th>{{ $t('table.occupation') }}</th>
                  <th>{{ $t('table.grossMonthlyIncome') }}</th>
                  <th>{{ $t('table.companyContactName') }}</th>
                  <th>{{ $t('table.companyContactPhone') }}</th>
                  <th>{{ $t('table.relativeName') }}</th>
                  <th>{{ $t('table.relativeContactPhone') }}</th>
                  <th>{{ $t('table.relativeType') }}</th>
                  <th>{{ $t('table.bankName') }}</th>
                  <th>{{ $t('table.bankAccountNumber') }}</th>
                  <th>{{ $t('table.facebookName') }}</th>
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
    <show-score-description-modal/>
    <approved-repeated-client-modal @refreshDatatable="refreshDatatable"/>
  </div>
</template>

<script>
    import ShowScoreDescriptionModal from "./includes/ShowScoreDescriptionModal";
    import ApprovedRepeatedClientModal from "./includes/ApprovedRepeatedClientModal";

    export default {
        name: 'Applicant',
        components: {ApprovedRepeatedClientModal, ShowScoreDescriptionModal},
        metaInfo: {
            title: process.env.VUE_APP_NAME,
            titleTemplate: '%s | Applicant'
        },
        computed: {
            columns() {
                return [
                    {
                        data: 'action',
                        name: 'action',
                        searchable: false,
                        orderable: false,
                        titleKey: 'table.action',
                        title: this.$t('table.actions'), width: '8%'
                    },
                    {
                        data: 'updated_at',
                        name: 'updated_at',
                        searchable: false,
                        titleKey: 'table.createdAt',
                        title: this.$t('table.createdAt'), width: '8%'
                    },
                    {
                        data: 'borrower_id',
                        name: 'borrower_id',
                        title: this.$t('table.borrowerId'),
                        titleKey: 'table.borrowerId',
                        width: "8%"
                    },
                    {data: 'name', name: 'name', titleKey: 'table.name', title: this.$t('table.name'), width: '8%'},
                    {data: 'score', name: 'score', titleKey: 'table.score', title: this.$t('table.score'), width: '8%'},
                    {data: 'phone', name: 'phone', titleKey: 'table.phone', title: this.$t('table.phone'), width: '8%'},
                    {data: 'type', name: 'type', titleKey: 'table.type', title: this.$t('table.type'), width: '8%'},
                    {
                        data: 'amount',
                        name: 'amount',
                        titleKey: 'table.amount',
                        title: this.$t('table.amount'),
                        width: '8%'
                    },
                    {
                        data: 'duration',
                        name: 'duration',
                        titleKey: 'table.duration',
                        title: this.$t('table.duration'),
                        width: '8%'
                    },
                    {
                        data: 'gross_monthly_income',
                        name: 'gross_monthly_income',
                        titleKey: 'table.grossMonthlyIncome',
                        title: this.$t('table.grossMonthlyIncome'),
                        width: '8%'
                    },
                    {
                        data: 'gender',
                        name: 'gender',
                        titleKey: 'table.gender',
                        title: this.$t('table.gender'),
                        width: '8%'
                    },
                    {
                        data: 'date_of_birth',
                        name: 'date_of_birth',
                        titleKey: 'table.dateOfBirth',
                        title: this.$t('table.dateOfBirth'), width: '8%'
                    },
                    {data: 'age', name: 'age', titleKey: 'table.age', title: this.$t('table.age'), width: '8%'},
                    {
                        data: 'marital_status',
                        name: 'marital_status',
                        titleKey: 'table.maritalStatus',
                        title: this.$t('table.maritalStatus'), width: '8%'
                    },
                    {
                        data: 'loanTypeName',
                        name: 'loanTypeName',
                        titleKey: 'table.purposeLoan',
                        title: this.$t('table.purposeLoan'), width: '8%'
                    },
                    {
                        data: 'occupation',
                        name: 'occupation',
                        titleKey: 'table.occupation',
                        title: this.$t('table.occupation'),
                        width: '8%'
                    },
                    {
                        data: 'company_type',
                        name: 'company_type',
                        titleKey: 'table.companyType',
                        title: this.$t('table.companyType'), width: '8%'
                    },
                    {
                        data: 'company_name',
                        name: 'company_name',
                        titleKey: 'table.companyName',
                        title: this.$t('table.companyName'), width: '8%'
                    },
                    {
                        data: 'company_contact_name',
                        name: 'company_contact_name',
                        titleKey: 'table.companyContactName',
                        title: this.$t('table.companyContactName'),
                        width: '8%'
                    },
                    {
                        data: 'company_contact_phone',
                        name: 'company_contact_phone',
                        titleKey: 'table.companyContactPhone',
                        title: this.$t('table.companyContactPhone'),
                        width: '8%'
                    },
                    {
                        data: 'relative_type',
                        name: 'relative_type',
                        titleKey: 'table.relativeType',
                        title: this.$t('table.relativeType'), width: '8%'
                    },
                    {
                        data: 'relative_name',
                        name: 'relative_name',
                        titleKey: 'table.relativeName',
                        title: this.$t('table.relativeName'), width: '8%'
                    },
                    {
                        data: 'relative_contact_phone',
                        name: 'relative_contact_phone',
                        titleKey: 'table.relativeContactPhone',
                        title: this.$t('table.relativeContactPhone'),
                        width: '8%'
                    },
                    {
                        data: 'province',
                        name: 'province',
                        titleKey: 'table.province',
                        title: this.$t('table.province'),
                        width: '8%'
                    },
                    {
                        data: 'district',
                        name: 'district',
                        titleKey: 'table.district',
                        title: this.$t('table.district'),
                        width: '8%'
                    },
                    {
                        data: 'commune',
                        name: 'commune',
                        titleKey: 'table.commune',
                        title: this.$t('table.commune'),
                        width: '8%'
                    },
                    {
                        data: 'borrowEducationName',
                        name: 'borrowEducationName',
                        titleKey: 'table.borrowEducationId',
                        title: this.$t('table.borrowEducationId'), width: '8%'
                    },
                    {
                        data: 'school_name',
                        name: 'school_name',
                        titleKey: 'table.schoolName',
                        title: this.$t('table.schoolName'),
                        width: '8%'
                    },
                    {
                        data: 'study_major',
                        name: 'study_major',
                        titleKey: 'table.studyMajor',
                        title: this.$t('table.studyMajor'),
                        width: '8%'
                    },
                    {
                        data: 'graduate_year',
                        name: 'graduate_year',
                        titleKey: 'table.graduateYear',
                        title: this.$t('table.graduateYear'), width: '8%'
                    },
                    // hidden
                    {data: 'email', name: 'email', titleKey: 'table.email', title: this.$t('table.email')},
                    {data: 'address', name: 'address', titleKey: 'table.address', title: this.$t('table.address')},
                    {
                        data: 'national_id_number',
                        name: 'national_id_number',
                        titleKey: 'table.nationalIdNumber',
                        title: this.$t('table.nationalIdNumber')
                    },
                    {
                        data: 'how_long_have_been_living_there',
                        name: 'how_long_have_been_living_there',
                        titleKey: 'table.howLongHaveBeenLivingThere',
                        title: this.$t('table.howLongHaveBeenLivingThere')
                    },
                    {
                        data: 'bank_name',
                        name: 'bank_name',
                        titleKey: 'table.bankName',
                        title: this.$t('table.bankName')
                    },
                    {
                        data: 'bank_account_number',
                        name: 'bank_account_number',
                        titleKey: 'table.bankAccountNumber',
                        title: this.$t('table.bankAccountNumber')
                    },
                    {
                        data: 'facebook_name',
                        name: 'facebook_name',
                        titleKey: 'table.facebookName',
                        title: this.$t('table.facebookName')
                    },

                ]
            },
            trackWindowSize() {
                this.windowSize <= 722 ? this.showPaging = false : this.showPaging = true
                if (this.oTable) {
                    this.oTable.draw(true)
                }

            }
        },
        data() {
            return {
                baseUrl: process.env.VUE_APP_API,
                oTable: null,
                windowSize: 0,
                showPaging: true
            }
        },
        watch: {
            "$i18n.locale": function () {
                this.oTable.clear()
                this.oTable.destroy()
                this.oTable = this.dataTable()
                this.oTable.draw(true)
            },
            'oTable': function () {
                this.setButtonAction()
            },
        },
        methods: {
            refreshDatatable() {
                this.oTable.draw(true)
            },
            toggleColumn(column) {
                column = this.oTable.column(column);
                column.visible(!column.visible());
            },
            onClickApprovedOrRejected(borrowId, status, isNewLoan = null) {
                var self = this
                this.$swal.fire({
                    title: this.$t('string.areYouSure?'),
                    text: this.$t('string.youWillNotBeRevert'),
                    type: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#3085d6',
                    cancelButtonColor: '#d33',
                    cancelButtonText: this.$t('string.cancel'),
                    confirmButtonText: `Yes, ${status}!`
                }).then((result) => {
                    if (result.value) {
                        this.$isLoading(true)
                        this.$axios.post(process.env.VUE_APP_API + '/api/v1/borrows/approved', {
                            id: borrowId,
                            status: status
                        }).then((response) => {
                            let type = response.data.code === 1 ? 'success' : 'error'
                            let message = response.data.message
                            let title = `${status} Applicant Request!`

                            if (response.data.code === 1) {
                                self.oTable.draw(true)
                                self.$toastr(type, message, title)
                                if (status === 'Approved') {
                                    this.$router.push({name: 'Borrower'})
                                } else {
                                    this.$router.push({name: 'Applicant'})
                                }
                            } else {
                                if (status === 'Approved') {
                                    if (response.data.code === 0) {
                                        if (response.data.message.length > 0) {
                                            let messages = response.data.message
                                            let html = '<ul>';
                                            messages.forEach((message) => {
                                                html += '<li>' + message + '</li>'
                                            })
                                            html += '</ul>'
                                            self.$toastr('warning', html, 'Loandisk Integration')
                                        }

                                    }
                                } else {
                                    self.$toastr(type, message, title)
                                }
                            }

                        }).finally((response) => {
                            this.$isLoading(false)
                        })
                    }
                })
            },
            onClickDeleteRecord(recordId) {
                var self = this
                this.$swal.fire({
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
                                    self.$swal.fire(
                                        this.$t('string.deleted'),
                                        this.$t('string.theRequestHaveBeenProceeded'),
                                        'success'
                                    )
                                } else {
                                    this.$toastr('warning', response.data.message, 'Delete Applicant')
                                }
                            })
                    }
                })
            },
            dataTable() {
                let self = this
                return $('#applicant-table').DataTable({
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
                            d.status = 'Pending'
                            d.labelShow = self.labelShow
                            d.labelEdit = self.labelEdit
                            d.labelApproved = self.labelApproved
                            d.labelRejected = self.labelRejected
                            d.labelDelete = self.labelDelete
                        }
                    },
                    columns: self.columns,
                    order: [
                        [1, 'desc']
                    ],
                    language: {
                        url: `/locale/${localStorage.getItem('locale')}.json`
                    }
                })
            },
            setButtonAction() {
                let self = this
                this.clearEventHandlers([
                    '.borrow-approved',
                    '.borrow-rejected',
                    '.borrow-delete',
                    '.borrow-edit',
                    '.borrow-show',
                    '.show-score-description',
                    '.btn-approved-repeated-client'
                ])

                $(document).on('click', '.show-score-description', function (e) {
                    self.$axios.post(process.env.VUE_APP_API + '/api/v1/profile-scoring/show-score-description', {
                        borrow_uuid: $(this).attr('data-uuid')
                    }).then((response) => {
                        self.$store.commit('setScoreDescription', response.data.data)
                    })
                })
                $(document).on('click', '.btn-approved-repeated-client', function (e) {
                    self.$store.commit('approvedRepeatedClient/setApprovedRepeatedData', {
                        previous_id: $(this).attr('data-previous-id'),
                        current_id: $(this).attr('data-current-id'),
                    })
                })
                $(document).on('click', '.borrow-approved', function (e) {
                    self.onClickApprovedOrRejected($(this).attr('data-borrow'), 'Approved', true)
                })
                $(document).on('click', '.borrow-rejected', function (e) {
                    self.onClickApprovedOrRejected($(this).attr('data-borrow'), 'Rejected')
                })
                $(document).on('click', '.borrow-delete', function (e) {
                    self.onClickDeleteRecord($(this).attr('data-borrow'))
                })
                $(document).on('click', '.borrow-edit', function () {
                    self.$router.push({
                        name: 'BorrowerEdit',
                        params: {
                            id: $(this).attr('data-borrow')
                        }
                    })
                })
                $(document).on('click', '.borrow-show', function () {
                    self.$router.push({
                        name: 'BorrowerShow',
                        params: {
                            id: $(this).attr('data-borrow')
                        }
                    })
                })
            },
        },
        mounted() {
            let self = this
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
