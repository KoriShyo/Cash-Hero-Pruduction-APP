<template>
  <div class="row">
    <div class="col-md-12">
      <div class="box box-primary">
        <div class="box-header with-border">
          <h3 class="box-title">Approval Rate</h3>
          <cash-hero-box-tools-action/>
        </div>
        <div class="box-body">
          <div class="row">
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
                amount: null,
                total: null,
                chartOptions: {
                    chart: {
                        type: 'area'
                    },
                    title: {
                        text: 'Historic and Estimated Worldwide Population Growth by Region'
                    },
                    subtitle: {
                        text: 'Source: Wikipedia.org'
                    },
                    xAxis: {
                        categories: [],
                        tickmarkPlacement: 'on',
                        title: {
                            enabled: false
                        }
                    },
                    yAxis: {
                        title: {
                            text: 'Percentage'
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
                    plotOptions: {
                        area: {
                            stacking: 'normal',
                            lineColor: '#666666',
                            lineWidth: 1,
                            marker: {
                                lineWidth: 1,
                                lineColor: '#666666'
                            }
                        }
                    },
                    series: [
                        {
                            name: 'Approval Rate',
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
            type() {
                this.getApprovalRateChart()
            }
        },
        methods: {
            getApprovalRateChart() {
                this.$axios.post(process.env.VUE_APP_API + '/api/v1/report/dashboard/get-approval-rate-chart', {
                    type: this.type.value.toUpperCase(),
                }).then((response) => {
                    if (response.data.code === 1) {
                        this.chartOptions.series[0].data = response.data.data['rates']
                        this.chartOptions.xAxis.categories = response.data.data['categories']
                    }
                })
            }
        },
        mounted() {
            if (this.type !== null) {
                this.getApprovalRateChart()
            }
        }
    }
</script>

<style scoped>

</style>
