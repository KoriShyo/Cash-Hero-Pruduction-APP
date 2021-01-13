<template>
  <div class="borrow">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('menu.applicant') }}</h3>
        <div class="pull-right box-tools d-sm-none d-md-block">
          <router-link :to="{name: 'switch-table-column-applicant'}"
                       class="btn btn-default btn-sm margin-right-5">
            <i class="fa fa-columns"></i> {{ $t('label.showOrHideColumns') }}
          </router-link>
          <template v-if="can(['export-applicant'])">
            <a :href="`${baseUrl}/export/applicant/pending`" class="btn btn-info btn-sm margin-right-5">
              <i class="fa fa-file-excel-o"></i> {{ $t('label.exportAsExcel') }}
            </a>
          </template>
        </div>
      </div>
      <div class="box-body">
        <div class="row">
          <div class="dataTables_row_up">
            <div class="col-xs-8 col-sm-6 margin-bottom">
              <div class="d-flex">
                <div class="btn-group mr-2">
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
                <div class="margin-right-5">
                  <date-picker
                    v-model="dateRange"
                    :placeholder="$t('placeholder.chooseDateRage')"
                    format="DD/MM/YYYY"
                    range
                    :lang="$datepickerlocale[$i18n.locale]['lang']"/>
                </div>
              </div>
            </div>
            <div class="col-xs-4 col-sm-6 margin-bottom d-md-none d-sm-block">
              <div class="pull-right box-tools">
                <a :href="`${baseUrl}/export/pending`" class="btn btn-info btn-sm">
                  <i class="fa fa-file-excel-o"></i> {{ $t('label.exportAsExcel') }}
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
                  <th>{{ $t('table.loan_officer') }}</th>
                  <th>{{ $t('table.borrowerId') }}</th>
                  <th>{{ $t('table.name') }}</th>
                  <th>{{ $t('table.score') }}</th>
                  <th>{{ $t('table.nationalIdNumber') }}</th>
                  <th>{{ $t('table.phone') }}</th>
                  <th>{{ $t('table.amount_applies') }}</th>
                  <th>{{ $t('table.email') }}</th>
                  <th>{{ $t('table.amount') }}</th>
                  <th>{{ $t('table.duration') }}</th>
                  <th>{{ $t('table.type') }}</th>
                  <th>{{ $t('table.gender') }}</th>
                  <th>{{ $t('table.dateOfBirth') }}</th>
                  <th>{{ $t('table.age') }}</th>
                  <th>{{ $t('table.maritalStatus') }}</th>
                  <th>{{ $t('table.address') }}</th>
                  <th>{{ $t('table.commune') }}</th>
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
    <applicant-cancel-modal/>
    <comment-modal :route-view-all-comments="{
      name: 'comments-applicant',
      params: {
        borrow_id
      }
    }"/>
    <assign-loan-officer-modal @refreshList="oTable.draw()"/>
  </div>
</template>

<script>
import {mapGetters, mapState} from "vuex"
import CommentModal from "@/views/comments/components/CommentModal"
import ShowScoreDescriptionModal from "../includes/ShowScoreDescriptionModal"
import ApprovedRepeatedClientModal from "../includes/ApprovedRepeatedClientModal"
import ApplicantCancelModal from "@/views/borrows/_components/ApplicantCancelModal"
import AssignLoanOfficerModal from "@/views/borrows/_components/AssignLoanOfficerModal"

export default {
  name: 'List',
  components: {
    AssignLoanOfficerModal,
    CommentModal,
    ApplicantCancelModal,
    ApprovedRepeatedClientModal,
    ShowScoreDescriptionModal,
  },
  metaInfo() {
    return {
      title: this.$t('menu.applicant'),
      titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
    }
  },
  computed: {
    ...mapState({
      borrow_id: state => state.comment.borrow_id
    }),
    ...mapGetters({
      reloadOTable: 'applicantCancel/getReloadOTable',
    }),
    startDate () {
      if (this.dateRange && this.dateRange[0]) {
        return this.$moment(this.dateRange[0]).locale('en').format('YYYY-MM-DD')
      }
    },
    endDate () {
      if (this.dateRange && this.dateRange[1]) {
        return this.$moment(this.dateRange[1]).locale('en').format('YYYY-MM-DD')
      }
    },
    columns() {
      const tst = [
        {
          data: 'action',
          name: 'action',
          searchable: false,
          orderable: false,
          titleKey: 'table.action',
          title: this.$t('table.actions'), width: '8%'
        },
        {
          data: 'pending_at',
          name: 'pending_at',
          searchable: false,
          titleKey: 'table.createdAt',
          title: this.$t('table.createdAt'),
          width: '8%'
        },
        {
          data: 'loan_officer',
          name: 'loan_officer',
          title: this.$t('table.loan_officer'),
          titleKey: 'table.loan_officer',
          width: "8%"
        },
        {
          data: 'borrow.search_borrower_id',
          name: 'borrow.search_borrower_id',
          title: this.$t('table.borrowerId'),
          titleKey: 'table.borrowerId',
          width: "8%"
        },
        {
          data: 'borrow.name',
          name: 'borrow.name',
          titleKey: 'table.name',
          title: this.$t('table.name'),
          width: '8%'
        },
        {
          data: 'borrow.score',
          name: 'borrow.score',
          titleKey: 'table.score',
          title: this.$t('table.score'),
          width: '8%'
        },
        {
          data: 'borrow.phone',
          name: 'borrow.phone',
          titleKey: 'table.phone',
          title: this.$t('table.phone'),
          width: '8%'
        },
        {
          data: 'borrow.amount_applies',
          name: 'borrow.amount_applies',
          titleKey: 'table.amount_applies',
          title: this.$t('table.amount_applies'),
          width: '8%'
        },
        {
          data: 'loan_type',
          name: 'loan_type',
          titleKey: 'table.type',
          title: this.$t('table.type'),
          width: '8%'
        },
        {
          data: 'amount',
          name: 'amount',
          titleKey: 'table.amount',
          title: this.$t('table.amount'),
          width: '8%',
          render: (data, type, row) => `${this.currentFormat(data)}`
        },
        {
          data: 'duration',
          name: 'duration',
          titleKey: 'table.duration',
          title: this.$t('table.duration'),
          width: '8%',
          render: (data, type, row) => row['loan_type'] === 'Payday' ? `${data} Day(s)` : `${data} Month(s)`
        },
        {
          data: 'borrow.gross_monthly_income',
          name: 'borrow.gross_monthly_income',
          titleKey: 'table.grossMonthlyIncome',
          title: this.$t('table.grossMonthlyIncome'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.gender',
          name: 'borrow.gender',
          titleKey: 'table.gender',
          title: this.$t('table.gender'),
          width: '8%'
        },
        {
          data: 'date_of_birth',
          name: 'date_of_birth',
          titleKey: 'table.dateOfBirth',
          title: this.$t('table.dateOfBirth'),
          width: '8%'
        },
        {
          data: 'age',
          name: 'age',
          titleKey: 'table.age',
          title: this.$t('table.age'), width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.marital_status',
          name: 'borrow.marital_status',
          titleKey: 'table.maritalStatus',
          title: this.$t('table.maritalStatus'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'purpose_loan',
          name: 'purpose_loan',
          titleKey: 'table.purposeLoan',
          title: this.$t('table.purposeLoan'), width: '8%'
        },
        {
          data: 'borrow.occupation',
          name: 'borrow.occupation',
          titleKey: 'table.occupation',
          title: this.$t('table.occupation'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.company_type',
          name: 'borrow.company_type',
          titleKey: 'table.companyType',
          title: this.$t('table.companyType'), width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.company_name',
          name: 'borrow.company_name',
          titleKey: 'table.companyName',
          title: this.$t('table.companyName'), width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.company_contact_name',
          name: 'borrow.company_contact_name',
          titleKey: 'table.companyContactName',
          title: this.$t('table.companyContactName'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.company_contact_phone',
          name: 'borrow.company_contact_phone',
          titleKey: 'table.companyContactPhone',
          title: this.$t('table.companyContactPhone'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.relative_type',
          name: 'borrow.relative_type',
          titleKey: 'table.relativeType',
          title: this.$t('table.relativeType'), width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.relative_name',
          name: 'borrow.relative_name',
          titleKey: 'table.relativeName',
          title: this.$t('table.relativeName'), width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.relative_contact_phone',
          name: 'borrow.relative_contact_phone',
          titleKey: 'table.relativeContactPhone',
          title: this.$t('table.relativeContactPhone'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.province',
          name: 'borrow.province',
          titleKey: 'table.province',
          title: this.$t('table.province'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.district',
          name: 'borrow.district',
          titleKey: 'table.district',
          title: this.$t('table.district'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.commune',
          name: 'borrow.commune',
          titleKey: 'table.commune',
          title: this.$t('table.commune'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrowEducationName',
          name: 'borrowEducationName',
          titleKey: 'table.borrowEducationId',
          title: this.$t('table.borrowEducationId'), width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.school_name',
          name: 'borrow.school_name',
          titleKey: 'table.schoolName',
          title: this.$t('table.schoolName'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.study_major',
          name: 'borrow.study_major',
          titleKey: 'table.studyMajor',
          title: this.$t('table.studyMajor'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.graduate_year',
          name: 'borrow.graduate_year',
          titleKey: 'table.graduateYear',
          title: this.$t('table.graduateYear'), width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        // hidden
        {
          data: 'borrow.email',
          name: 'borrow.email',
          titleKey: 'table.email',
          title: this.$t('table.email'),
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.address',
          name: 'borrow.address',
          titleKey: 'table.address',
          title: this.$t('table.address'),
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.national_id_number',
          name: 'borrow.national_id_number',
          titleKey: 'table.nationalIdNumber',
          title: this.$t('table.nationalIdNumber'),
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.how_long_have_been_living_there',
          name: 'borrow.how_long_have_been_living_there',
          titleKey: 'table.howLongHaveBeenLivingThere',
          title: this.$t('table.howLongHaveBeenLivingThere'),
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.bank_name',
          name: 'borrow.bank_name',
          titleKey: 'table.bankName',
          title: this.$t('table.bankName'),
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.bank_account_number',
          name: 'borrow.bank_account_number',
          titleKey: 'table.bankAccountNumber',
          title: this.$t('table.bankAccountNumber'),
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.facebook_name',
          name: 'borrow.facebook_name',
          titleKey: 'table.facebookName',
          title: this.$t('table.facebookName'),
          render: (data, type, row) => data || this.$t('string.na')
        },

      ]
      if (this.filterColumns.length) {
        return this.filterColumns.map((filterColumn) => {
          const column = JSON.parse(filterColumn.option)
          this.$set(column, 'title', this.$t(column.titleKey))
          return column
        })
      }
    }
  },
  data() {
    return {
      baseUrl: process.env.VUE_APP_API,
      filterColumns: [],
      oTable: null,
      dateRange: null,
    }
  },
  watch: {
    "$i18n.locale"() {
      this.oTable.destroy()
      this.oTable = this.dataTable()
      this.oTable.draw(true)
    },
    reloadOTable() {
      if (this.reloadOTable) {
        this.oTable.draw(true)
      }
    },
    dateRange () {
      this.oTable.draw()
    }
  },
  methods: {
    refreshDatatable() {
      this.oTable.draw(true)
    },
    toggleColumn(column) {
      column = this.oTable.column(column);
      column.visible(!column.visible());
    },
    onApproved(borrowId, loanUuid) {
      this.$swal({
        title: this.$t('string.approvalApplication'),
        text: this.$t('string.doYouWantToApproveThisApplicant?'),
        type: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        cancelButtonText: this.$t('string.cancel'),
        confirmButtonText: this.$t('string.yesIWant')
      }).then((result) => {
        if (result.value) {
          this.$isLoading(true)
          this.$axios.post(process.env.VUE_APP_API + '/api/v1/borrows/approved', {
            id: borrowId,
            status: 'Approved',
            loan_uuid: loanUuid
          }).then((response) => {
            if (response.data.code === 1) {
              this.oTable.draw(true)
              this.$toastr('success', this.$t('string.theRequestHaveBeenProcessed'), this.$t('string.success'))
            } else {
              if (response.data.code === 0) {
                if (typeof response.data.message === 'string') {
                  this.$toastr('error', response.data.message, this.$t('string.error'))
                } else {
                  if (response.data.message.length > 0) {
                    let messages = response.data.message
                    try {
                      let html = '<ul>';
                      messages.forEach((message) => {
                        html += '<li>' + message + '</li>'
                      })
                      html += '</ul>'
                      this.$toastr('warning', html, this.$t('string.loandiskIntegration'))
                    } catch (e) {
                      this.$toastr('warning', "Problem on returning message.", this.$t('string.loandiskIntegration'))
                    }
                  }
                }
              }
            }
          }).catch((error) => {
            this.onResponseError(error)
          }).finally(() => {
            this.$isLoading(false)
          })
        }
      })
    },
    onRejected(borrowId) {
      this.$swal({
        title: this.$t('string.rejectedApplication'),
        text: this.$t('string.youWantToRejectThisApplicant?'),
        type: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        cancelButtonText: this.$t('string.cancel'),
        confirmButtonText: this.$t('string.yesRejectIt!')
      }).then((result) => {
        if (result.value) {
          this.$isLoading(true)
          this.$axios.post(process.env.VUE_APP_API + '/api/v1/borrows/rejected', {
            id: borrowId,
            status: 'Rejected'
          }).then((response) => {
            if (response.data.code === 1) {
              this.$toastr('success', this.$t('string.theRequestHaveBeenProcessed'), this.$t('string.success'))
              this.oTable.draw(true)
            } else {
              this.$toastr('error', response.data.message, this.$t('string.error'))
            }
          }).catch((error) => {
            this.onResponseError(error)
          }).finally(() => {
            this.$isLoading(false)
          })
        }
      })
    },
    onClickDeleteRecord(recordId) {
      const self = this
      this.$swal({
        title: this.$t('string.deleteApplication'),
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
                self.$swal(
                  this.$t('string.deleted'),
                  this.$t('string.theRequestHaveBeenProceeded'),
                  'success'
                )
              } else {
                this.$toastr('warning', response.data.message, 'Delete Applicant')
              }
            })
            .catch((error) => {
              this.onResponseError(error)
            })
        }
      })
    },
    onCancelApplicant(borrowId) {
      this.$swal({
        title: this.$t('string.canApplicant'),
        text: this.$t('string.youWantToCancelThisApplicant?'),
        type: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        cancelButtonText: this.$t('string.cancel'),
        confirmButtonText: this.$t('string.yesCancel!')
      }).then((result) => {
        if (result.value) {
          this.$isLoading(true)
          this.$axios.post(process.env.VUE_APP_API + '/api/v1/status-cancel/cancel-applicant', {
            borrow_id: borrowId,
          }).then((response) => {
            if (response.data.code === 1) {
              this.$toastr('success', this.$t('string.theRequestHaveBeenProcessed'), this.$t('string.success'))
              this.oTable.draw(true)
            } else {
              this.$toastr('error', response.data.message, this.$t('string.error'))
            }
          }).catch((error) => {
            this.onResponseError(error)
          }).finally(() => {
            this.$isLoading(false)
          })
        }
      })
    },
    dataTable() {
      const self = this
      return $('#applicant-table').DataTable({
        stateSave: true,
        processing: true,
        serverSide: true,
        scrollX: true,
        scrollCollapse: true,
        pageLength: process.env.VUE_APP_PAGE_LENGTH,
        lengthMenu: this.$lengthMenu,
        ajax: {
          method: 'POST',
          url: process.env.VUE_APP_API + '/api/v4/backend/applicant/datatable',
          data: (d) => {
            d.status = 'Pending'
            d.labelShow = self.$t('label.show')
            d.labelEdit = self.$t('label.edit')
            d.labelApproved = self.$t('label.approved')
            d.labelRejected = self.$t('label.rejected')
            d.labelDelete = self.$t('label.delete')
            d.noPermission = self.$t('string.noPermission')
            d.assignLoanOfficerLabel = self.$t('string.assignLoanOfficer')
            d.commentLabel = self.$t('string.comment')
            d.na = self.$t('string.na')
            d.startDate = self.startDate
            d.endDate = self.endDate
          },
          error: (xhr, error, code) => {
            this.onAccessDenied(xhr)
          }
        },
        columns: self.columns,
        order: [
          [1, 'desc']
        ],
        language: {
          url: `/locale/${this.$i18n.locale}.json`
        }
      })
    },
    setButtonAction() {
      const self = this
      this.clearEventHandlers([
        '.borrow-approved',
        '.borrow-rejected',
        '.borrow-delete',
        '.borrow-edit',
        '.borrow-show',
        '.show-score-description',
        '.btn-approved-repeated-client',
        '.borrow-cancel',
        '.btn-comment',
        '.btn-assign-loan-officer',
      ])

      $(document).on('click', '.show-score-description', function (e) {
        e.preventDefault()
        self.$axios.post(process.env.VUE_APP_API + '/api/v1/profile-scoring/show-score-description', {
          borrow_uuid: $(this).attr('data-uuid')
        }).then((response) => {
          self.$store.commit('setScoreDescription', response.data.data)
        })
      })
      $(document).on('click', '.btn-approved-repeated-client', function (e) {
        e.preventDefault()
        self.$store.commit('approvedRepeatedClient/setApprovedRepeatedData', {
          previous_id: $(this).attr('data-previous-id'),
          current_id: $(this).attr('data-current-id'),
          loan_uuid: $(this).attr('data-loan-uuid'),
        })
      })
      $(document).on('click', '.borrow-approved', function (e) {
        e.preventDefault()
        const borrow_id = $(this).attr('data-borrow')
        const loan_uuid = $(this).attr('data-loan-uuid')
        self.onApproved(borrow_id, loan_uuid)
      })
      $(document).on('click', '.borrow-rejected', function (e) {
        e.preventDefault()
        self.onRejected($(this).attr('data-borrow'))
      })
      $(document).on('click', '.borrow-delete', function (e) {
        e.preventDefault()
        self.onClickDeleteRecord($(this).attr('data-borrow'))
      })
      $(document).on('click', '.borrow-edit', function (e) {
        e.preventDefault()
        self.$router.push({
          name: 'edit-applicant',
          params: {
            id: $(this).attr('data-borrow')
          }
        })
      })
      $(document).on('click', '.borrow-show', function (e) {
        e.preventDefault()
        self.$router.push({
          name: 'show-applicant',
          params: {
            id: $(this).attr('data-borrow')
          }
        })
      })
      $(document).on('click', '.borrow-cancel', function (e) {
        e.preventDefault()
        self.$store.commit('applicantCancel/SET_APPLICANT_SELECTED', $(this).attr('data-borrow'))
      })

      // comment feature
      $(document).on('click', '.btn-comment', function (e) {
        e.preventDefault()
        self.$store.commit('comment/openCommentModal')
        self.$store.commit('comment/setBorrowId', $(this).attr('data-borrow'))
      })
      // assign loan officer
      $(document).on('click', '.btn-assign-loan-officer', function (e) {
        e.preventDefault()
        self.$store.commit('loanOfficerAssignment/toggleAssignLoanOfficerModal')
        self.$store.commit('loanOfficerAssignment/setBorrowId', $(this).attr('data-borrow'))
      })
    },
    async getColumns() {
      await this.$axios.post(process.env.VUE_APP_API + '/api/v4/backend/filter-table-column/get-option', {
        model_type: 'loan'
      }).then(({data}) => {
        if (data.data) {
          this.filterColumns = data.data
        }
      })
    }
  },
  async mounted() {
    await this.getColumns()
    .then(() => {
      this.oTable = this.dataTable()
      this.setButtonAction()
    })
  },
  beforeDestroy() {
    this.oTable.clear()
    this.oTable.destroy()
  }
}
</script>

<style scoped>

</style>
