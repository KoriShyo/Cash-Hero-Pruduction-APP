<template>
  <cash-hero-card title="Statistic">
    <div class="row">
      <div class="col-md-12">
        <div class="form-inline">
          <select class="form-control"
                  v-model="selectedColumn">
            <option v-for="(option, key) in columns"
                    :key="key"
                    :value="option">{{ option.label }}
            </option>
          </select>
        </div>
      </div>
      <div class="col-md-12">
        <highcharts :options="chartOptions"></highcharts>
      </div>
    </div>
  </cash-hero-card>
</template>

<script>
    import CashHeroCard from "./CashHeroCard";

    export default {
        name: "CashHeroStatistic",
        components: {CashHeroCard},
        data() {
            return {
                selectedColumn: {label: this.$t('label.gender'), column: 'gender'},
                columns: [
                    {label: this.$t('label.gender'), column: 'gender'},
                    {label: this.$t('label.province'), column: 'province'},
                    {label: this.$t('label.addressDuration'), column: 'how_long_have_been_living_there'},
                    {label: this.$t('label.educationLevel'), column: 'education_level_id'},
                    {label: this.$t('label.schoolName'), column: 'school_name'},
                    {label: this.$t('label.occupation'), column: 'occupation'},
                    {label: this.$t('label.companyName'), column: 'company_name'},
                    {label: this.$t('label.companyType'), column: 'company_type'},
                    {label: this.$t('label.grossMonthlyIncome'), column: 'gross_monthly_income'},
                    {label: this.$t('label.studyMajor'), column: 'study_major'},
                    {label: this.$t('label.age'), column: 'age'},
                    {label: this.$t('label.loanPurpose'), column: 'loan_type_id'},
                    {label: this.$t('label.maritalStatus'), column: 'marital_status'},
                    {label: this.$t('label.district'), column: 'district'}

                ],
                chartOptions: {
                    chart: {
                        type: 'column'
                    },
                    title: {
                        text: 'Browser market shares. January, 2018'
                    },
                    subtitle: {
                        text: 'Click the columns to view versions. Source: <a href="http://statcounter.com" target="_blank">statcounter.com</a>'
                    },
                    xAxis: {
                        type: 'category'
                    },
                    yAxis: {
                        title: {
                            text: 'Total percent market share'
                        }

                    },
                    legend: {
                        enabled: false
                    },
                    plotOptions: {
                        series: {
                            borderWidth: 0,
                            dataLabels: {
                                enabled: true,
                                format: '{point.y:.0f}'
                            }
                        }
                    },

                    tooltip: {
                        headerFormat: '<span style="font-size:11px">{series.name}</span><br>',
                        pointFormat: '<span style="color:{point.color}">{point.name}</span>: <b>{point.y:.0f}</b> of total<br/>'
                    },

                    series: [
                        {
                            name: "Browsers",
                            colorByPoint: true,
                            data: []
                        }
                    ]
                }
            }
        },
        watch: {
            selectedColumn () {
                this.getStatisticByColumn()
            }
        },
        methods: {
            getStatisticByColumn() {
                this.$axios.post(process.env.VUE_APP_API + '/api/v1/report/get-statistic-by-column', {
                    column: this.selectedColumn.column
                }).then((response) => {
                    if (response.data.code === 1) {
                        this.chartOptions.series[0].data = response.data.data
                    }
                })
            }
        },
        mounted() {
            this.getStatisticByColumn()
        }
    }
</script>

<style scoped>

</style>
