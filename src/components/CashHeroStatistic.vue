<template>
  <div class="box box-primary">
    <div class="box-header with-border">
      <h3 class="box-title">{{ $t('label.statistic') }}</h3>
    </div>
    <div class="box-body">
      <div class="table-responsive">
        <table class="table table-striped table-bordered table-condensed">
          <thead>
          <tr>
            <th rowspan="2"></th>
            <th rowspan="2" class="text-center">{{ $t('score.totalClient') }}</th>
            <th rowspan="2" class="text-center">{{ $t('score.totalLoans') }}</th>
            <th colspan="4" class="text-center">{{ $t('score.loan') }}</th>
          </tr>
          <tr>
            <th class="text-primary">{{ $t('score.open') }}</th>
            <th class="text-success">{{ $t('score.fullyPaid') }}</th>
            <th class="text-danger">{{ $t('score.defaulted') }}</th>
            <th class="text-warning">{{ $t('score.restructured') }}</th>
          </tr>
          </thead>
          <tbody>
          <template v-if="counts.length > 0">
            <tr v-for="(item, key) in counts" :key="key">
              <td>{{ item.label }}</td>
              <td>{{ item.clients }}</td>
              <td>{{ item.loans }}</td>
              <template v-for="(index, key) in 4">
                <template v-if="item.each_loans_status && item.each_loans_status[key]">
                  <td :key="index">{{ item.each_loans_status[key].count }}</td>
                </template>
                <template v-else>
                  <td :key="index">-</td>
                </template>
              </template>
            </tr>
          </template>
          <template v-else>
            <tr>
              <td class="text-center" colspan="7">{{ $t('string.noMatchingRecordsFound') }}</td>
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

</style>
