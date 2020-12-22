<template>
  <x-box :title="title" tool>
    <template slot="box-tools">
      <cash-hero-box-tools-action/>
    </template>
    <div class="row">
      <div class="col-xs-12" v-if="amount !== null && total !== null">
        <cash-hero-table-with-chart :title-primary="secondLabel"
                                    :current-amount="amount[amount.length - 1]"
                                    :previous-amount="amount[amount.length - 2]"
                                    :current-total="total[total.length - 1]"
                                    :previous-total="total[total.length - 2]"
                                    :title-secondary="firstLabel"/>
      </div>
      <div class="col-xs-12">
        <highcharts :options="chartOptions"></highcharts>
      </div>
    </div>
  </x-box>
</template>

<script>
import {mapState} from 'vuex'
import CashHeroBoxToolsAction from "@/components/CashHeroBoxToolsAction"
import CashHeroTableWithChart from "./CashHeroTableWithChart"

export default {
  name: "CashHeroDraftChart",
  components: {CashHeroTableWithChart, CashHeroBoxToolsAction},
  props: {
    title: {
      type: String
    },
    firstLabel: {
      type: String
    },
    secondLabel: {
      type: String
    }
  },
  data() {
    return {
      amount: null,
      total: null,
      chartOptions: {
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
      }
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
      this.$axios.post(process.env.VUE_APP_API + '/api/v1/report/dashboard/get-draft-chart', {
        type: this.type.value.toUpperCase(),
      }).then((response) => {
        if (response.data.code === 1) {
          this.chartOptions.series = response.data.data['series']
          this.chartOptions.xAxis[0].categories = response.data.data['categories']
          this.total = response.data.data['series'][0]['data']
          this.amount = response.data.data['series'][1]['data']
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
