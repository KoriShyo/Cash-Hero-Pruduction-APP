<template>
  <div class="row">
    <div class="col-md-6">
      <div class="box box-primary">
        <div class="box-header with-border">
          <h3 class="box-title">{{ $t('string.applicantCancelled') }}</h3>
          <cash-hero-box-tools-action/>
        </div>
        <div class="box-body">
          <div class="row">
            <div class="col-xs-12" v-if="borrowAmount && borrowAmount">
              <cash-hero-table-with-chart :title-primary="$t('string.amountApplicantCancelled')"
                                          :current-amount="borrowAmount[borrowAmount.length - 1]"
                                          :previous-amount="borrowAmount[borrowAmount.length - 2]"
                                          :current-total="borrowTotal[borrowTotal.length - 1]"
                                          :previous-total="borrowTotal[borrowTotal.length - 2]"
                                          :title-secondary="$t('string.totalApplicantCancelled')"/>
            </div>
            <div class="col-xs-12">
              <highcharts :options="borrowChartOptions"></highcharts>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col-md-6">
      <div class="box box-primary">
        <div class="box-header with-border">
          <h3 class="box-title">{{ $t('string.loanCancelled') }}</h3>
          <cash-hero-box-tools-action/>
        </div>
        <div class="box-body">
          <div class="row">
            <div class="col-xs-12" v-if="loanAmount && loanTotal">
              <cash-hero-table-with-chart :title-primary="$t('string.amountLoanCancelled')"
                                          :current-amount="loanAmount[loanAmount.length - 1]"
                                          :previous-amount="loanAmount[loanAmount.length - 2]"
                                          :current-total="loanTotal[loanTotal.length - 1]"
                                          :previous-total="loanTotal[loanTotal.length - 2]"
                                          :title-secondary="$t('string.totalLoanCancelled')"/>
            </div>
            <div class="col-xs-12">
              <highcharts :options="loanChartOptions"></highcharts>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {mapState} from 'vuex'
import CashHeroBlockRate from "./../cashHeroBlockRate"
import CashHeroBoxToolsAction from "../../../components/CashHeroBoxToolsAction"
import CashHeroTableWithChart from "@/views/dashboard/charts/CashHeroTableWithChart"

export default {
  name: "ApplicantLoanCancelBoxChart",
  components: {
    CashHeroTableWithChart,
    CashHeroBoxToolsAction,
    CashHeroBlockRate,
  },
  data() {
    return {
      borrowAmount: null,
      borrowTotal: null,
      borrowChartOptions: {
        width: '100%',

        title: {
          text: this.title,
        },
        xAxis: [
          {
            categories: [],
          }
        ],
        yAxis: [
          {
            gridLineWidth: 1,
            labels: {
              format: '{value} $',
              style: {
                color: 'black'
              }
            },
            title: {
              text: 'Dollar of applicants',
              style: {
                color: 'black'
              }
            },
            opposite: true
          },
          {
            gridLineWidth: 0,
            title: {
              text: 'Applicant',
              style: {
                color: 'black'
              }
            },
            labels: {
              format: '{value}',
              style: {
                color: 'black'
              }
            },
            opposite: false
          }
        ],
        tooltip: {
          shared: true
        },
        colors: ['blue', 'gold'],
        series: [
          {
            name: 'Applicant',
            type: 'spline',
            yAxis: 1,
            data: [],
            tooltip: {
              valueSuffix: ' Applicants'
            }
          },
          {
            name: 'Dollar of applicants',
            type: 'spline',
            data: [],
            tooltip: {
              valueSuffix: ' $'
            }
          }
        ]
      },
      loanAmount: null,
      loanTotal: null,
      loanChartOptions: {
        width: '100%',

        title: {
          text: this.title,
        },
        xAxis: [
          {
            categories: [],
          }
        ],
        yAxis: [
          {
            gridLineWidth: 1,
            labels: {
              format: '{value} $',
              style: {
                color: 'black'
              }
            },
            title: {
              text: 'Dollar of loans',
              style: {
                color: 'black'
              }
            },
            opposite: true
          },
          {
            gridLineWidth: 0,
            title: {
              text: 'Loans',
              style: {
                color: 'black'
              }
            },
            labels: {
              format: '{value}',
              style: {
                color: 'black'
              }
            },
            opposite: false
          }
        ],
        tooltip: {
          shared: true
        },
        colors: ['blue', 'gold'],
        series: [
          {
            name: 'Loans',
            type: 'spline',
            yAxis: 1,
            data: [],
            tooltip: {
              valueSuffix: ' Loans'
            }
          },
          {
            name: 'Dollar of Loans',
            type: 'spline',
            data: [],
            tooltip: {
              valueSuffix: ' $'
            }
          }
        ]
      },
    }
  },
  computed: {
    ...mapState({
      type: state => state.dashboard.buttonGroupActive
    })
  },
  watch: {
    "$i18n.locale"() {
      this.chartOptions.title.text = this.title
    },
    type() {
      this.getApplicantChart()
    }
  },
  methods: {
    getApplicantChart() {
      this.$axios.post(process.env.VUE_APP_API + '/api/v1/report/dashboard/get-data-cancelled', {
        type: this.type.value.toUpperCase(),
      }).then((response) => {
        if (response.data && response.data.data) {
          const data = response.data.data
          const borrow = data['borrow']
          const loan = data['loan']
          // borrow
          this.borrowChartOptions.series = borrow['series']
          this.borrowChartOptions.xAxis[0].categories = borrow['categories']
          this.borrowTotal = borrow['series'][0]['data']
          this.borrowAmount = borrow['series'][1]['data']

          // loan
          this.loanChartOptions.series = loan['series']
          this.loanChartOptions.xAxis[0].categories = loan['categories']
          this.loanTotal = loan['series'][0]['data']
          this.loanAmount = loan['series'][1]['data']
        }
      })
    }
  },
  mounted() {
    if (this.type !== null) {
      this.getApplicantChart()
    }
  }
}
</script>

<style scoped>

</style>
