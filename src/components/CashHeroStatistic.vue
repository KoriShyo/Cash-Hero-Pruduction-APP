<template>
  <div class="box box-primary">
    <div class="box-header with-border">
      <h3 class="box-title">{{ $t('label.statistic') }}</h3>
    </div>
    <div class="box-body">
      <div class="table-responsive">
        <table style="width: 100%;   border-collapse: collapse;">
          <thead>
          <tr class="bg-gray text-uppercase">
            <th rowspan="3"></th>
            <th rowspan="3" class="text-center">{{ $t('score.totalClient') }}</th>
            <th rowspan="3" class="text-center">{{ $t('score.totalLoan') }}</th>
            <th colspan="5" class="text-center">{{ $t('score.loan') }}</th>
          </tr>
          <tr class="bg-gray text-uppercase">
            <th class="text-primary text-center" rowspan="2">{{ $t('score.open') }}</th>
            <th class="text-danger text-center" colspan="2">{{ $t('score.defaulted') }}</th>
            <th class="text-success text-center" rowspan="2">{{ $t('score.fullyPaid') }}</th>
            <th class="text-warning text-center" rowspan="2">{{ $t('score.restructured') }}</th>
          </tr>
          <tr class="bg-gray text-uppercase">
            <th class="text-center">{{ $t('score.amount') }}</th>
            <th class="text-center">{{ $t('score.percentage') }}</th>
          </tr>
          </thead>
          <tbody>
          <template v-if="counts.length > 0">
            <tr v-for="(item, key) in counts" :key="key">
              <td>{{ item.label }}</td>
              <td>{{ item.clients }}</td>
              <td>{{ item.loans }}</td>
              <template v-for="(loan, index) in item.each_loans_status">
                <template v-if="index === 1">
                  <td :key="index">{{ loan.count }}</td>
                  <td>{{ (loan.count/item.clients) | percentage }}</td>
                </template>
                <template v-else>
                  <td>{{ loan.count }}</td>
                </template>
              </template>
            </tr>
          </template>
          <template v-else>
            <tr>
              <td class="text-center" colspan="8">{{ $t('string.noMatchingRecordsFound') }}</td>
            </tr>
          </template>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
  import {mapState} from 'vuex'
  import CashHeroCard from "./CashHeroCard"

  export default {
    name: "CashHeroStatistic",
    components: {CashHeroCard},
    data() {
      return {
        column: 'age',
        counts: []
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
        this.getData()
      },
      '$i18n.locale'() {
        if (this.oTable !== null) {
          this.oTable.destroy()
          this.oTable = this.refreshTable()
          this.oTable.draw(true)
        }
      }
    },
    methods: {
      setColumn() {
        switch (this.selectedCriteria.name_en) {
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
            this.column = 'borrow_education_id'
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
      },
      getData() {
        this.$isLoading(true)
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/profile-scoring/get-data', {
          column: this.column,
        }).then((response) => {
          if (response.data.code === 1) {
            this.counts = response.data.data
          }
        }).finally((response) => {
          this.$isLoading(false)
        })
      }
    },
    mounted() {
      this.getData()
    }
  }
</script>

<style scoped>
  table, th, td {
    border: 1px solid black;
    padding-left: 6px;
    padding-right: 6px;
  }
</style>
