<template>
  <div class="borrow">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('menu.draft') }}</h3>
        <div class="pull-right box-tools d-sm-none d-md-block">
          <template v-if="can([$Permissions.backend.draft.filterColumnTable])">
            <router-link :to="{name: 'switch-table-column-draft'}"
                         class="btn btn-default btn-sm margin-right-5">
              <i class="fa fa-columns"></i> {{ $t('label.showOrHideColumns') }}
            </router-link>
          </template>
          <template v-if="can([$Permissions.backend.draft.export])">
            <a :href="`${baseUrl}/export/applicant/draft`" class="btn btn-info btn-sm">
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
                <div class="margin-right-5">
                  <date-picker
                    v-model="dateRange"
                    :placeholder="$t('placeholder.chooseDateRage')"
                    format="DD/MM/YYYY"
                    range
                    :disabled-date="notBeforeToday"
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
              <table id="borrow-table"
                     class="table table-hover table-striped table-bordered">
                <tbody>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
    <comment-modal :route-view-all-comments="{
      name: 'show-draft',
      params: {
        borrow_id
      }
    }"/>
    <assign-loan-officer-modal @refreshList="oTable.draw()"/>
    <applicant-cancel-modal @refreshList="oTable.draw()"/>
  </div>
</template>

<script>
import {mapState} from 'vuex'
import CommentModal from "@/views/comments/components/CommentModal"
import AssignLoanOfficerModal from "@/views/borrows/_components/AssignLoanOfficerModal"
import ApplicantCancelModal from "@/views/borrows/_components/ApplicantCancelModal"

export default {
  name: 'List',
  components: {ApplicantCancelModal, AssignLoanOfficerModal, CommentModal},
  metaInfo() {
    return {
      title: this.$t('menu.draft'),
      titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
    }
  },
  data() {
    return {
      baseUrl: process.env.VUE_APP_API,
      oTable: null,
      dateRange: null,
      filterColumns: [],
    }
  },
  computed: {
    ...mapState({
      borrow_id: state => state.comment.borrow_id
    }),
    startDate() {
      if (this.dateRange && this.dateRange[0]) {
        return this.$moment(this.dateRange[0]).locale('en').format('YYYY-MM-DD')
      }
    },
    endDate() {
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
          title: this.$t('table.actions'),
          width: '8%'
        },
        {
          data: 'created_at',
          name: 'created_at',
          searchable: false,
          titleKey: 'table.createdAt',
          title: this.$t('table.createdAt'),
          width: '8%'
        },
        {
          data: 'loan_officers',
          name: 'loan_officers',
          title: this.$t('table.loan_officer'),
          titleKey: 'table.loan_officer',
          width: "8%",
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.name',
          name: 'borrow.name',
          titleKey: 'table.name',
          title: this.$t('table.name'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.phone',
          name: 'borrow.phone',
          titleKey: 'table.phone',
          title: this.$t('table.phone'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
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
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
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
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.date_of_birth',
          name: 'borrow.date_of_birth',
          titleKey: 'table.dateOfBirth',
          title: this.$t('table.dateOfBirth'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {data: 'age', name: 'age', titleKey: 'table.age', title: this.$t('table.age'), width: '8%'},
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
          title: this.$t('table.purposeLoan'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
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
          title: this.$t('table.companyType'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.company_name',
          name: 'borrow.company_name',
          titleKey: 'table.companyName',
          title: this.$t('table.companyName'),
          width: '8%',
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
          title: this.$t('table.relativeType'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.relative_name',
          name: 'borrow.relative_name',
          titleKey: 'table.relativeName',
          title: this.$t('table.relativeName'),
          width: '8%',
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
          title: this.$t('table.borrowEducationId'),
          width: '8%',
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
          title: this.$t('table.graduateYear'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        // hidden
        {
          data: 'borrow.email',
          name: 'borrow.email',
          titleKey: 'table.email',
          title: this.$t('table.email'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.address',
          name: 'borrow.address',
          titleKey: 'table.address',
          title: this.$t('table.address'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.national_id_number',
          name: 'borrow.national_id_number',
          titleKey: 'table.nationalIdNumber',
          title: this.$t('table.nationalIdNumber'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.how_long_have_been_living_there',
          name: 'borrow.how_long_have_been_living_there',
          titleKey: 'table.howLongHaveBeenLivingThere',
          title: this.$t('table.howLongHaveBeenLivingThere'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.source_of_information',
          name: 'borrow.source_of_information',
          title: this.$t('table.sourceOfInformation'),
          titleKey: 'table.sourceOfInformation',
          width: "8%",
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.bank_name',
          name: 'borrow.bank_name',
          titleKey: 'table.bankName',
          title: this.$t('table.bankName'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.bank_account_number',
          name: 'borrow.bank_account_number',
          titleKey: 'table.bankAccountNumber',
          title: this.$t('table.bankAccountNumber'),
          width: '8%',
          render: (data, type, row) => data || this.$t('string.na')
        },
        {
          data: 'borrow.facebook_name',
          name: 'borrow.facebook_name',
          titleKey: 'table.facebookName',
          title: this.$t('table.facebookName'),
          width: '8%',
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
  watch: {
    "$i18n.locale"() {
      this.oTable.destroy()
      this.oTable = this.dataTable()
      this.oTable.draw(true)
    },
    dateRange() {
      this.oTable.draw()
    }
  },
  methods: {
    notBeforeToday(date) {
      return date > new Date(new Date().setHours(0, 0, 0, 0));
    },
    toggleColumn(column) {
      column = this.oTable.column(column);
      column.visible(!column.visible());
    },
    onClickDeleteRecord(recordId) {
      const self = this
      this.$swal({
        title: self.$t('string.areYouSure?'),
        text: self.$t('string.youWillNotBeAbleToRevertThis!'),
        type: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: self.$t('string.yesDeleteIt'),
        cancelButtonText: self.$t('button.cancel')
      }).then((result) => {
        if (result.value) {
          this.$axios.post(process.env.VUE_APP_API + '/api/v1/borrows/delete', {id: recordId})
            .then((response) => {
              if (response.data.code === 1) {
                this.oTable.draw(true)
                this.$toastr('success', this.$t('string.theRequestHaveBeenProcessed'), this.$t('string.success'))
              } else {
                this.$toastr('error', response.data.message, this.$t('string.error'))
              }
            })
            .catch((error) => {
              this.onResponseError(error)
            })
        }
      })
    },
    revertToApplicant(recordId) {
      const self = this
      this.$swal({
        title: self.$t("string.moveAsApplication"),
        text: self.$t('string.youWantToMoveTheClient?'),
        type: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: self.$t('string.yesIWantIt'),
        cancelButtonText: self.$t('button.cancel'),
      }).then((result) => {
        if (result.value) {
          this.$axios.post(process.env.VUE_APP_API + '/api/v1/borrows/move-from-draft-to-applicant', {id: recordId})
            .then((response) => {
              if (response.data.code === 1) {
                this.oTable.draw(true)
                this.$swal({
                  title: self.$t('string.moved'),
                  text: self.$t('string.theRequestHaveBeenProceeded'),
                  type: 'success',
                  confirmButtonText: self.$t('button.ok')
                })
              }
              if (response.data.code === 0) {
                if (response.data.code === 0) {
                  this.$toastr('error', response.data.message, self.$t('string.moveApplicant'))
                }
              }
            })
            .catch((error) => {
              this.onResponseError(error)
            })
        }
      })
    },
    dataTable() {
      const self = this
      return $('#borrow-table').DataTable({
        stateSave: true,
        processing: true,
        serverSide: true,
        scrollX: true,
        scrollCollapse: true,
        pageLength: process.env.VUE_APP_PAGE_LENGTH,
        lengthMenu: this.$lengthMenu,
        ajax: {
          method: 'POST',
          url: process.env.VUE_APP_API + '/api/v4/backend/draft/datatable',
          data: (d) => {
            d.status = 'Draft'
            d.labelDelete = self.$t('label.delete')
            d.labelEdit = self.$t('label.edit')
            d.labelToBeApplicant = self.$t('label.toBeApplicant')
            d.noPermission = self.$t('string.noPermission')
            d.commentLabel = self.$t('string.comment')
            d.assignLoanOfficerLabel = self.$t('string.assignLoanOfficer')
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
    enabledAction() {
      this.clearEventHandlers([
        '.borrow-delete',
        '.borrow-to-be-applicant',
        '.borrow-edit',
        '.btn-assign-loan-officer',
        '.borrow-cancel',
        '.btn-comment',
        '.borrow-cancel',
      ])

      const self = this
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
      $(document).on('click', '.borrow-to-be-applicant', function (e) {
        e.preventDefault()
        self.revertToApplicant($(this).attr('data-borrow'))
      })
      $(document).on('click', '.borrow-edit', function (e) {
        e.preventDefault()
        self.$router.push({
          name: 'edit-draft',
          params: {
            borrow_id: $(this).attr('data-borrow')
          }
        })
      })

      // comment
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
      // cancel
      $(document).on('click', '.borrow-cancel', function (e) {
        e.preventDefault()
        self.$store.commit('applicantCancel/SET_APPLICANT_SELECTED', $(this).attr('data-borrow'))
        self.$store.commit('applicantCancel/setBorrowProduct', $(this).attr('data-product-type'))
      })
    },
    async getColumns() {
      if (localStorage.hasOwnProperty('draft_columns')) {
        this.filterColumns = JSON.parse(localStorage.getItem('draft_columns'))
        return 0
      }
      await this.$axios.post(process.env.VUE_APP_API + '/api/v4/backend/filter-table-column/get-option', {
        model_type: 'Draft'
      }).then(({data}) => {
        if (data.data) {
          this.filterColumns = data.data
          localStorage.setItem('draft_columns', JSON.stringify(this.filterColumns))
        }
      })
    }
  },
  async mounted() {
    await this.getColumns().then(() => {
      this.oTable = this.dataTable()
      this.enabledAction()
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
