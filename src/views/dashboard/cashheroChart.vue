<template>
  <div class="row">
    <div class="col-md-12">
      <div class="row">
        <div class="col-md-12 margin-bottom">
          <div class="btn-group pull-right" role="group">
            <button :class="`btn btn-${eachFilter.active ? 'primary' : 'default'}`"
                    @click="chartRecords(eachFilter)"
                    :key="key"
                    v-for="(eachFilter, key) in filters">
              {{ eachFilter.label }}
            </button>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-md-12">
          <div class="box box-primary">
            <div class="box-header with-border">
              <h3 class="box-title">{{ $t('label.applicant') }}</h3>
            </div>
            <div class="box-body">
              <div class="row">
                <div class="col-md-4 col-sm-6">
                  <cash-hero-block-rate :borrow="applicant"
                                        :label-second-side="$t('label.amount')"
                                        :label-first-side="$t('label.numberOfApplicants')"/>
                </div>
                <div class="col-md-8 col-sm-6">
                  <ve-line :data="applicant"
                           height="300px"
                           :settings="chartSettings"/>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-12">
          <div class="box box-primary">
            <div class="box-header with-border">
              <h3 class="box-title">{{ $t('label.client') }}</h3>
            </div>
            <div class="box-body">
              <div class="row">
                <div class="col-md-4 col-sm-6">
                  <cash-hero-block-rate :borrow="client"
                                        :label-second-side="$t('label.amount')"
                                        :label-first-side="$t('label.numberOfClients')"/>
                </div>
                <div class="col-md-8 col-sm-6">
                  <ve-line :data="client"
                           height="300px"
                           :settings="chartSettings"/>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-12">
          <div class="box box-primary">
            <div class="box-header with-border">
              <h3 class="box-title">{{ $t('label.rejected') }}</h3>
            </div>
            <div class="box-body">
              <div class="row">
                <div class="col-md-4 col-sm-6">
                  <cash-hero-block-rate :borrow="rejected"
                                        :label-second-side="$t('label.amount')"
                                        :label-first-side="$t('label.numberOfRejected')"/>
                </div>
                <div class="col-md-8 col-sm-6">
                  <ve-line :data="rejected"
                           height="300px"
                           :settings="chartSettings"/>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-12">
          <div class="box box-primary">
            <div class="box-header with-border">
              <h3 class="box-title">{{ $t('label.approvedRate') }}</h3>
            </div>
            <div class="box-body">
              <div class="row">
                <div class="col-md-4 col-sm-6">
                  <template v-if="approvedRate.amountRate === 1">
                    <span class="description-percentage text-green text-number">
                      <i class="fa fa-caret-up"></i> {{ approvedRate.amountResult }}%
                    </span>
                  </template>
                  <template v-else-if="approvedRate.amountRate === 0">
                    <span class="description-percentage text-yellow text-number">
                      <i class="fa fa-caret-left"></i> {{ approvedRate.amountResult }}%
                    </span>
                  </template>
                  <template v-else>
                    <span class="description-percentage text-red text-number">
                      <i class="fa fa-caret-down"></i> {{ approvedRate.amountResult }}%
                    </span>
                  </template>
                </div>
                <div class="col-md-8 col-sm-6">
                  <ve-line :data="approvedRate"
                           height="300px"/>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-12">
          <div class="box box-primary">
            <div class="box-header with-border">
              <h3 class="box-title">{{ $t('label.invest') }}</h3>
            </div>
            <div class="box-body">
              <div class="row">
                <div class="col-md-4 col-sm-6">
                  <cash-hero-block-rate :borrow="invest"
                                        :label-second-side="$t('label.amount')"
                                        :label-first-side="$t('label.numberOfInvestors')"/>
                </div>
                <div class="col-md-8 col-sm-6">
                  <ve-line :data="invest"
                           height="300px"
                           :settings="chartSettings"/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import CashHeroBlockRate from "./cashHeroBlockRate";

  export default {
    name: "CashHeroChart",
    components: {CashHeroBlockRate},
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
          columns: ['date', 'total', 'amount'],
          rows: [],
          amount: 0,
          amountRate: 0,
          amountResult: 0,
          total: 0,
          priceRate: 0,
          priceResult: 0,
        },
        client: {
          columns: ['date', 'total', 'amount'],
          rows: [],
          amount: 0,
          amountRate: 0,
          amountResult: 0,
          total: 0,
          priceRate: 0,
          priceResult: 0,
        },
        rejected: {
          columns: ['date', 'total', 'amount'],
          rows: [],
          amount: 0,
          amountRate: 0,
          amountResult: 0,
          total: 0,
          priceRate: 0,
          priceResult: 0,
        },
        invest: {
          columns: ['date', 'total', 'amount'],
          rows: [],
          amount: 0,
          amountRate: 0,
          amountResult: 0,
          total: 0,
          priceRate: 0,
          priceResult: 0,
        },
        approvedRate: {
          columns: ['date', 'approvedRate'],
          rows: [],
          amountRate: 0,
          amountResult: 0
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
          yAxis: {gridIndex: 0}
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
            self.applicant.rows = result.applicant.chartData
            self.applicant.amount = result.applicant.amount
            self.applicant.amountRate = result.applicant.amountRate
            self.applicant.amountResult = result.applicant.amountResult
            self.applicant.total = result.applicant.total
            self.applicant.priceRate = result.applicant.amountRate
            self.applicant.priceResult = result.applicant.priceResult

            self.client.rows = result.client.chartData
            self.client.amount = result.client.amount
            self.client.amountRate = result.client.amountRate
            self.client.amountResult = result.client.amountResult
            self.client.total = result.client.total
            self.client.priceRate = result.client.amountRate
            self.client.priceResult = result.client.priceResult

            self.rejected.rows = result.rejected.chartData
            self.rejected.amount = result.rejected.amount
            self.rejected.amountRate = result.rejected.amountRate
            self.rejected.amountResult = result.rejected.amountResult
            self.rejected.total = result.rejected.total
            self.rejected.priceRate = result.rejected.amountRate
            self.rejected.priceResult = result.rejected.priceResult

            self.invest.rows = result.invest.chartData
            self.invest.amount = result.invest.amount
            self.invest.amountRate = result.invest.amountRate
            self.invest.amountResult = result.invest.amountResult
            self.invest.total = result.invest.total
            self.invest.priceRate = result.invest.amountRate
            self.invest.priceResult = result.invest.priceResult

            self.approvedRate.rows = result.approvedRate.chartData
            self.approvedRate.amountRate = result.approvedRate.amountRate
            self.approvedRate.amountResult = result.approvedRate.amountResult
          }
          self.$isLoading(false)
        })
      },
      currencyFormat(price) {
        return price.toLocaleString('en-US', {
          style: 'currency',
          currency: 'USD',
        })
      }
    },
    mounted() {
      this.chartRecords(this.filters[0])
    }
  }
</script>

<style scoped>
  .text-number {
    font-size: 2.5em;
  }
</style>
