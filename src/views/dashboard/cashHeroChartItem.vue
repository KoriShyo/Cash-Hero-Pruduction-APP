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
            <div class="col-xs-12">
              <cash-hero-block-rate :borrow="data"
                                    :label-second-side="firstLabel"
                                    :label-first-side="secondLabel"/>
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
    import CashHeroBlockRate from "./cashHeroBlockRate"
    import CashHeroBoxToolsAction from "../../components/CashHeroBoxToolsAction"

    export default {
        name: "cashHeroChartItem",
        components: {CashHeroBoxToolsAction, CashHeroBlockRate},
        props: {
            title: {
                type: String
            },
            data: {
                type: Object
            },
            chartDataTotal: {
                type: Object
            },
            chartDataAmount: {
                type: Object
            },
            chartSettings: {
                type: Object
            },
            firstLabel: {
                type: String
            },
            secondLabel: {
                type: String
            },
            column: {
                type: String,
                default: 'col-md-12'
            }
        },
        data() {
            return {
                chartOptions: {
                    width: '100%',

                    title: {
                        text: this.title
                    },

                    xAxis: {
                        title: {
                            text: 'Date'
                        },
                        categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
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

                    series: [
                        {
                            name: 'Total',
                            data: [43934, 52503, 57177, 69658, 97031, 119931, 137133, 154175]
                        }, {
                            name: 'Amount',
                            data: [24916, 24064, 29742, 29851, 32490, 30282, 38121, 40434]
                        }
                    ],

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
        }
    }
</script>

<style scoped>

</style>
