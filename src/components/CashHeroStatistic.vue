<template>
  <cash-hero-card :title="$t('label.statistic')">
    <div class="row">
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
    import {mapState} from 'vuex'
    import CashHeroCard from "./CashHeroCard"

    export default {
        name: "CashHeroStatistic",
        components: {CashHeroCard},
        data() {
            return {
                column: 'age'
            }
        },
        computed: {
            ...mapState({
                selectedCriteria: state => state.profileScoring.selectedCriteria
            })
        },
        watch: {
            selectedCriteria() {
                this.setColumn()
                this.oTable.draw(true)
            },
            '$i18n.locale'() {
                this.oTable.clear()
                this.oTable.destroy()
                this.oTable = this.refreshTable()
                this.oTable.draw(true)
            }
        },
        methods: {
            refreshTable() {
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
                            d.column = self.column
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
            setColumn() {
                switch (this.selectedCriteria.name) {
                    case 'Gender':
                        this.column = 'gender'
                        break
                    case 'Marital Status':
                        this.column = 'marital_status'
                        break
                    case 'Age':
                        this.column = 'age'
                        break
                    case 'Province':
                        this.column = 'province'
                        break
                    case 'District':
                        this.column = 'district'
                        break
                    case 'Address Duration':
                        this.column = 'how_long_have_been_living_there'
                        break
                    case 'Loan Purpose':
                        this.column = 'loan_type_id'
                        break
                    case 'Education Level':
                        this.column = 'education_level_id'
                        break
                    case 'School Name':
                        this.column = 'school_name'
                        break
                    case 'Occupation':
                        this.column = 'occupation'
                        break
                    case 'Company Name':
                        this.column = 'company_name'
                        break
                    case 'Company Type':
                        this.column = 'company_type'
                        break
                    case 'Gross Monthly Income':
                        this.column = 'gross_monthly_income'
                        break
                    case 'Study Major':
                        this.column = 'study_major'
                        break
                    default:
                        break
                }
            }
        },
        mounted() {
            this.oTable = this.refreshTable()
        }
    }
</script>

<style scoped>

</style>
