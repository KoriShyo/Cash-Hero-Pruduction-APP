<template>
  <div class="row">
    <div class="col-md-12">
      <div class="row">
        <div class="col-md-12">
          <div class="btn-group pull-right margin-bottom" role="group">
            <button :class="`btn btn-${eachFilter.active ? 'primary' : 'default'}`"
                    :key="key"
                    @click="chartRecords(eachFilter)"
                    v-for="(eachFilter, key) in filters">
              {{ eachFilter.label }}
            </button>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-md-6">
          <cash-hero-applicant-chart :first-label="$t('label.amount')"
                                     :second-label="$t('label.numberOfApplicants')"
                                     :title="$t('label.applicant')"/>
        </div>
        <div class="col-md-6">
          <cash-hero-client-chart :first-label="$t('label.amount')"
                                  :second-label="$t('label.numberOfClients')"
                                  :title="$t('label.client')"/>
        </div>
        <div class="col-md-6">
          <cash-hero-rejected-chart :first-label="$t('label.amount')"
                                    :second-label="$t('label.numberOfRejected')"
                                    :title="$t('label.rejected')"/>
        </div>
        <div class="col-md-6">
          <cash-hero-chart-item-approval-rate :approved-rate="approvedRate"/>
        </div>
        <div class="col-md-12">
          <cash-hero-chart-item :chart-data-amount="invest.amountChart"
                                :chart-data-total="invest.totalChart"
                                :chart-settings="chartSettings"
                                :data="invest"
                                :first-label="$t('label.amount')"
                                :second-label="$t('label.numberOfInvestors')"
                                :title="$t('label.invest')"/>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
    import CashHeroBlockRate from "./cashHeroBlockRate";
    import CashHeroBoxToolsAction from "../../components/CashHeroBoxToolsAction";
    import CashHeroChartItem from "./cashHeroChartItem";
    import CashHeroChartItemApprovalRate from "./cashHeroChartItemApprovalRate";
    import CashHeroApplicantChart from "./charts/CashHeroApplicantChart";
    import CashHeroClientChart from "./charts/CashHeroClientChart";
    import CashHeroRejectedChart from "./charts/CashHeroRejectedChart";

    export default {
        name: "CashHeroChart",
        components: {
            CashHeroRejectedChart,
            CashHeroClientChart,
            CashHeroApplicantChart,
            CashHeroChartItemApprovalRate, CashHeroChartItem, CashHeroBoxToolsAction, CashHeroBlockRate
        },
        data() {
            return {
                filters: [
                    {label: this.$t('filter.day'), value: 'day', active: true},
                    {label: this.$t('filter.week'), value: 'week', active: false},
                    {label: this.$t('filter.month'), value: 'month', active: false},
                    {label: this.$t('filter.year'), value: 'year', active: false},
                    {label: this.$t('filter.lifetime'), value: 'life_time', active: false},
                ],
                applicant: {
                    amountChart: {
                        columns: ['date', 'amount'],
                        rows: []
                    },
                    totalChart: {
                        columns: ['date', 'total'],
                        rows: [],
                    },
                    currentAmount: 0,
                    amountRate: 0,
                    amountResult: 0,
                    currentTotal: 0,
                    priceRate: 0,
                    priceResult: 0,
                    previousAmount: 0,
                    previousTotal: 0,
                },
                client: {
                    amountChart: {
                        columns: ['date', 'amount'],
                        rows: [],
                    },
                    totalChart: {
                        columns: ['date', 'total'],
                        rows: [],
                    },
                    currentAmount: 0,
                    amountRate: 0,
                    amountResult: 0,
                    currentTotal: 0,
                    priceRate: 0,
                    priceResult: 0,
                    previousAmount: 0,
                    previousTotal: 0,
                },
                rejected: {
                    amountChart: {
                        columns: ['date', 'amount'],
                        rows: [],
                    },
                    totalChart: {
                        columns: ['date', 'total'],
                        rows: [],
                    },
                    currentAmount: 0,
                    amountRate: 0,
                    amountResult: 0,
                    currentTotal: 0,
                    priceRate: 0,
                    priceResult: 0,
                    previousAmount: 0,
                    previousTotal: 0,
                },
                invest: {
                    amountChart: {
                        columns: ['date', 'amount'],
                        rows: [],
                    },
                    totalChart: {
                        columns: ['date', 'total'],
                        rows: [],
                    },
                    currentAmount: 0,
                    amountRate: 0,
                    amountResult: 0,
                    currentTotal: 0,
                    priceRate: 0,
                    priceResult: 0,
                    previousAmount: 0,
                    previousTotal: 0,
                },
                approvedRate: {
                    columns: ['date', 'approvedRate'],
                    rows: [],
                    amountRate: 0,
                    amountResult: 0,
                    approvedRateNow: 0,
                    approvedRatePrev: 0
                },
                markPoint: {
                    data: [
                        {
                            name: 'max',
                            type: 'max'
                        }
                    ]
                },
                chartSettings: {
                    axisSite: {right: ['amount']},
                    yAxisType: ['normal', 'normal'],
                    yAxisName: ['total', 'amount'],
                    yAxis: {gridIndex: 100000}
                }
            }
        },
        watch: {
            "$i18n.locale": function () {
                this.filters = []
                this.filters = [
                    {label: this.$t('filter.day'), value: 'day', active: true},
                    {label: this.$t('filter.week'), value: 'week', active: false},
                    {label: this.$t('filter.month'), value: 'month', active: false},
                    {label: this.$t('filter.year'), value: 'year', active: false},
                    {label: this.$t('filter.lifetime'), value: 'life_time', active: false},
                ]
            }
        },
        methods: {
            onFilterData(eachFilter) {
                this.filters.forEach((item) => {
                    if (item.value === eachFilter.value) {
                        item.active = true
                    } else {
                        item.active = false
                    }
                })
            },
            chartRecords(eachFilter) {
                this.onFilterData(eachFilter)
                this.$isLoading(true)
                let self = this
                self.$axios.post(process.env.VUE_APP_API + '/api/v1/report/chart-records', {
                    type: eachFilter.value
                }).then((response) => {
                    if (response.data.code === 1) {
                        let result = response.data.data
                        self.applicant.amountChart.rows = result.applicant.chartData
                        self.applicant.totalChart.rows = result.applicant.chartData
                        self.applicant.currentAmount = result.applicant.currentAmount
                        self.applicant.currentTotal = result.applicant.currentTotal
                        self.applicant.previousAmount = result.applicant.previousAmount
                        self.applicant.previousTotal = result.applicant.previousTotal
                        self.applicant.amountRate = result.applicant.amountRate
                        self.applicant.amountResult = result.applicant.amountResult
                        self.applicant.priceRate = result.applicant.priceRate
                        self.applicant.priceResult = result.applicant.priceResult

                        self.client.amountChart.rows = result.client.chartData
                        self.client.totalChart.rows = result.client.chartData
                        self.client.currentAmount = result.client.currentAmount
                        self.client.currentTotal = result.client.currentTotal
                        self.client.previousAmount = result.client.previousAmount
                        self.client.previousTotal = result.client.previousTotal
                        self.client.amountRate = result.client.amountRate
                        self.client.amountResult = result.client.amountResult
                        self.client.priceRate = result.client.priceRate
                        self.client.priceResult = result.client.priceResult

                        self.rejected.amountChart.rows = result.rejected.chartData
                        self.rejected.totalChart.rows = result.rejected.chartData
                        self.rejected.currentAmount = result.rejected.currentAmount
                        self.rejected.currentTotal = result.rejected.currentTotal
                        self.rejected.previousTotal = result.rejected.previousTotal
                        self.rejected.previousAmount = result.rejected.previousAmount
                        self.rejected.amountRate = result.rejected.amountRate
                        self.rejected.amountResult = result.rejected.amountResult
                        self.rejected.priceRate = result.rejected.priceRate
                        self.rejected.priceResult = result.rejected.priceResult

                        self.invest.amountChart.rows = result.invest.chartData
                        self.invest.totalChart.rows = result.invest.chartData
                        self.invest.currentAmount = result.invest.currentAmount
                        self.invest.currentTotal = result.invest.currentTotal
                        self.invest.previousAmount = result.invest.previousAmount
                        self.invest.previousTotal = result.invest.previousTotal
                        self.invest.amountRate = result.invest.amountRate
                        self.invest.amountResult = result.invest.amountResult
                        self.invest.priceRate = result.invest.priceRate
                        self.invest.priceResult = result.invest.priceResult

                        self.approvedRate.rows = result.approvedRate.chartData
                        self.approvedRate.amountRate = result.approvedRate.amountRate
                        self.approvedRate.amountResult = result.approvedRate.amountResult
                        self.approvedRate.approvedRateNow = result.approvedRate.approvedRateNow
                        self.approvedRate.approvedRatePrev = result.approvedRate.approvedRatePrev
                    }
                    self.$isLoading(false)
                })
            }
        },
        mounted() {
            this.chartRecords(this.filters[0])
        }
    }
</script>

<style scoped></style>
