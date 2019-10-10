<template>
  <div class="row">
    <div class="col-md-12">
      <div class="box box-primary">
        <div class="box-header with-border">
          <h3 class="box-title">{{ title }}</h3>
          <cash-hero-box-tools-action/>
        </div>
        <div class="box-body">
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
        </div>
      </div>
    </div>
  </div>
</template>

<script>
    import CashHeroBlockRate from "./../cashHeroBlockRate"
    import CashHeroBoxToolsAction from "../../../components/CashHeroBoxToolsAction"
    import CashHeroTableWithChart from "./CashHeroTableWithChart"

    export default {
        name: "CashHeroApplicantChart",
        components: {CashHeroTableWithChart, CashHeroBoxToolsAction, CashHeroBlockRate},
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
                        text: this.title
                    },

                    xAxis: {
                        title: {
                            text: 'Date'
                        },
                        categories: []
                    },
                    yAxis: {
                        title: {
                            text: 'Amount'
                        }
                    },

                    legend: {
                        align: 'center',
                        verticalAlign: 'bottom'
                    },

                    plotOptions: {
                        series: {
                            label: {
                                connectorAllowed: false
                            }
                        }
                    },

                    colors: ['red', 'yellow'],

                    series: [],

                    responsive: {
                        rules: [{
                            condition: {
                                maxWidth: 500
                            },
                            chartOptions: {
                                legend: {
                                    layout: 'horizontal',
                                    align: 'center',
                                    verticalAlign: 'bottom'
                                }
                            }
                        }]
                    }
                }
            }
        },
        methods: {
            getApplicantChart() {
                this.$axios.post(process.env.VUE_APP_API + '/api/v1/report/dashboard/get-applicant-chart', {
                    type: 'DAY',
                }).then((response) => {
                    if (response.data.code === 1) {
                        this.chartOptions.series = response.data.data['series']
                        this.chartOptions.xAxis.categories = response.data.data['categories']
                        this.total = response.data.data['series'][0]['data']
                        this.amount = response.data.data['series'][1]['data']
                    }
                })
            }
        },
        created() {
            this.getApplicantChart()
        }
    }
</script>

<style scoped>

</style>
