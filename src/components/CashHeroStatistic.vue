<template>
  <cash-hero-card :title="$t('label.statistic')">
    <div class="row">
      <div class="col-md-12 margin-bottom">
        <div class="form-inline">
          <select class="form-control"
                  v-model="selectedColumn">
            <option v-for="(option, key) in columns"
                    :key="key"
                    :value="option">{{ option.label }}
            </option>
          </select>
        </div>
      </div>
      <div class="col-md-12">
        <table id="statistic-table"
               style="width: 100%"
               class="table table-hover table-striped table-bordered">
          <thead>
          <tr>
            <th>{{ $t('table.label') }}</th>
            <th>{{ $t('table.total') }}</th>
          </tr>
          </thead>
          <tbody>
          </tbody>
        </table>
      </div>
    </div>
  </cash-hero-card>
</template>

<script>
    import CashHeroCard from "./CashHeroCard";

    export default {
        name: "CashHeroStatistic",
        components: {CashHeroCard},
        data() {
            return {
                selectedColumn: {label: this.$t('label.gender'), column: 'gender'},
                columns: [
                    {label: this.$t('label.gender'), column: 'gender'},
                    {label: this.$t('label.province'), column: 'province'},
                    {label: this.$t('label.addressDuration'), column: 'how_long_have_been_living_there'},
                    {label: this.$t('label.educationLevel'), column: 'education_level_id'},
                    {label: this.$t('label.schoolName'), column: 'school_name'},
                    {label: this.$t('label.occupation'), column: 'occupation'},
                    {label: this.$t('label.companyName'), column: 'company_name'},
                    {label: this.$t('label.companyType'), column: 'company_type'},
                    {label: this.$t('label.grossMonthlyIncome'), column: 'gross_monthly_income'},
                    {label: this.$t('label.studyMajor'), column: 'study_major'},
                    {label: this.$t('label.age'), column: 'age'},
                    {label: this.$t('label.loanPurpose'), column: 'loan_type_id'},
                    {label: this.$t('label.maritalStatus'), column: 'marital_status'},
                    {label: this.$t('label.district'), column: 'district'}
                ]
            }
        },
        watch: {
            selectedColumn () {
                this.oTable.draw(true)
            },
            '$i18n.locale' () {
                this.columns =[
                    {label: this.$t('label.gender'), column: 'gender'},
                    {label: this.$t('label.province'), column: 'province'},
                    {label: this.$t('label.addressDuration'), column: 'how_long_have_been_living_there'},
                    {label: this.$t('label.educationLevel'), column: 'education_level_id'},
                    {label: this.$t('label.schoolName'), column: 'school_name'},
                    {label: this.$t('label.occupation'), column: 'occupation'},
                    {label: this.$t('label.companyName'), column: 'company_name'},
                    {label: this.$t('label.companyType'), column: 'company_type'},
                    {label: this.$t('label.grossMonthlyIncome'), column: 'gross_monthly_income'},
                    {label: this.$t('label.studyMajor'), column: 'study_major'},
                    {label: this.$t('label.age'), column: 'age'},
                    {label: this.$t('label.loanPurpose'), column: 'loan_type_id'},
                    {label: this.$t('label.maritalStatus'), column: 'marital_status'},
                    {label: this.$t('label.district'), column: 'district'}
                ]
                this.oTable.clear()
                this.oTable.destroy()
                this.oTable = this.refreshTable()
                this.oTable.draw(true)
                this.selectedColumn = this.columns[0]
            }
        },
        methods: {
            refreshTable() {
                console.log(this.selectedColumn.value)
                let self = this
                return $('#statistic-table').DataTable({
                    stateSave: true,
                    processing: true,
                    serverSide: true,
                    scrollX: true,
                    scrollCollapse: true,
                    pageLength: 100,
                    ajax: {
                        method: 'POST',
                        url: process.env.VUE_APP_API + '/api/v1/report/get-statistic-by-column',
                        data: (d) => {
                            d.column = self.selectedColumn.column
                        }
                    },
                    columns: [
                        {
                            data: 'label',
                            name: 'label',
                            searchable: false,
                            title: this.$t('table.label'),
                            orderable: false
                        },
                        {
                            data: 'total',
                            name: 'total',
                            title: this.$t('table.total'),
                            searchable: false,
                            orderable: false
                        }
                    ],
                    language: {
                        url: `/locale/${localStorage.getItem('locale')}.json`
                    }
                })
            },
        },
        mounted() {
            this.oTable = this.refreshTable()
        }
    }
</script>

<style scoped>

</style>
