<template>
  <div class="row">
    <div class="col-md-12">
      <div class="box box-primary">
        <div class="box-header with-border">
          <h3 class="box-title">{{ $t('string.approvalRate') }}</h3>
          <cash-hero-box-tools-action/>
        </div>
        <div class="box-body">
          <div class="row">
            <template v-if="preventRate !== null && currentRate !== null">
              <div class="col-xs-12">
                <div class="table-responsive">
                  <table class="table table-hover table-bordered">
                    <thead>
                    <tr>
                      <th></th>
                      <th>{{ $t('label.current') }}</th>
                      <th>{{ $t('label.previous') }}</th>
                      <th>{{ $t('label.percentage') }}</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr>
                      <td>{{ $t('string.approvalRate') }}</td>
                      <td>
                        <p class="text-number">{{ currentRate }}%</p>
                      </td>
                      <td>
                        <p class="text-number">{{ preventRate }}%</p>
                      </td>
                      <td>
                        <template v-if="currentRate > preventRate">
                          <span class="description-percentage text-green">
                            <i class="fa fa-caret-up"></i>
                            <template v-if="preventRate > 0">
                              {{(((currentRate-preventRate)/preventRate) * 100).toFixed(2) }}%
                            </template>
                            <template v-else>
                              {{ currentRate * 100 }}%
                            </template>
                          </span>
                        </template>
                        <template v-else-if="currentRate === preventRate">
                          <span class="description-percentage text-black">
                            0%
                          </span>
                        </template>
                        <template v-else>
                          <span class="description-percentage text-red">
                            <i class="fa fa-caret-down"></i>
                            <template v-if="preventRate > 0">
                              {{((-1) * ((currentRate-preventRate)/preventRate) * 100).toFixed(2) }}%
                            </template>
                            <template v-else>
                              {{ currentRate * 100 }}%
                            </template>
                          </span>
                        </template>
                      </td>
                    </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </template>
            <div class="col-xs-12">
              <highcharts :options="chartOptions"></highcharts>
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
    import CashHeroTableWithChart from "./CashHeroTableWithChart"

    export default {
        name: "CashHeroApprovalRateChart",
        components: {CashHeroTableWithChart, CashHeroBoxToolsAction, CashHeroBlockRate},
        data() {
            return {
                preventRate: null,
                currentRate: null,
                chartOptions: {
                    title: {
                        text: this.$t('string.approvalRate')
                    },
                    subtitle: {
                        text: null,
                    },
                    colors: ['blue'],
                    xAxis: {
                        categories: [],
                        title: {
                            enabled: false
                        }
                    },
                    yAxis: {
                        title: {
                            text: this.$t('string.percentage')
                        },
                        labels: {
                            formatter: function () {
                                return this.value;
                            }
                        }
                    },
                    tooltip: {
                        split: true,
                        valueSuffix: ' %'
                    },
                    series: [
                        {
                            type: 'spline',
                            name: this.$t('string.approvalRate'),
                            data: []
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
                this.getApprovalRateChart()
                this.chartOptions.title.text = this.$t('string.approvalRate')
                this.chartOptions.subtitle.text = `${this.$t('string.approvalRateDisplayBy:')} ${this.type.label}`
                this.chartOptions.yAxis.title = this.$t('string.percentage')
                this.chartOptions.series[0].name = this.$t('string.approvalRate')
            },
            type() {
                this.getApprovalRateChart()
                this.chartOptions.subtitle.text = `${this.$t('string.approvalRateDisplayBy:')} ${this.type.label}`
            }
        },
        methods: {
            getApprovalRateChart() {
                this.$axios.post(process.env.VUE_APP_API + '/api/v1/report/dashboard/get-approval-rate-chart', {
                    type: this.type.value.toUpperCase(),
                }).then((response) => {
                    if (response.data.code === 1) {
                        let rates = response.data.data['rates']
                        if (rates.length >= 2) {
                            this.chartOptions.series[0].data = rates
                            this.chartOptions.xAxis.categories = response.data.data['categories']
                            this.preventRate = rates[rates.length - 2]
                            this.currentRate = rates[rates.length - 1]
                        }
                    }
                })
            }
        },
        mounted() {
            if (this.type !== null) {
                this.getApprovalRateChart()
                this.chartOptions.subtitle.text = `${this.$t('string.approvalRateDisplayBy:')} ${this.type.label}`
            }
        }
    }
</script>

<style scoped>

</style>
