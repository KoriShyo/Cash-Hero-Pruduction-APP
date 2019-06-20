<template>
  <div class="row">
    <div class="col-md-12">
      <div class="row">
        <div class="col-md-12 margin-bottom">
          <div class="btn-group" role="group">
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
                <div class="col-md-3">
                </div>
                <div class="col-md-9">
                  <ve-line :data="applicant"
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
                <div class="col-md-3">
                </div>
                <div class="col-md-9">
                  <ve-line :data="client"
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
                <div class="col-md-3">
                </div>
                <div class="col-md-9">
                  <ve-line :data="rejected"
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
                <div class="col-md-3">
                </div>
                <div class="col-md-9">
                  <ve-line :data="approvedRate"/>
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
                <div class="col-md-3">
                </div>
                <div class="col-md-9">
                  <ve-line :data="invest"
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
  export default {
    name: "CashHeroChart",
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
          columns: ['date', 'amount', 'price'],
          rows: [],
          total: 0,
          price: 0
        },
        client: {
          columns: ['date', 'amount', 'price'],
          rows: [],
          total: 0,
          price: 0
        },
        rejected: {
          columns: ['date', 'amount', 'price'],
          rows: [],
          total: 0,
          price: 0
        },
        invest: {
          columns: ['date', 'amount', 'price'],
          rows: [],
          total: 0,
          price: 0
        },
        approvedRate: {
          columns: ['date', 'approvedRate'],
          rows: [],
          total: 0,
          price: 0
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
          axisSite: { right: ['price'] },
          yAxisType: ['normal', 'normal'],
          yAxisName: ['amount', 'price']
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
            self.applicant.total = result.applicant.total
            self.applicant.price = result.applicant.price

            self.client.rows = result.client.chartData
            self.client.total = result.client.total
            self.client.price = result.client.price

            self.rejected.rows = result.rejected.chartData
            self.rejected.total = result.rejected.total
            self.rejected.price = result.rejected.price

            self.invest.rows = result.invest.chartData
            self.invest.total = result.invest.total
            self.invest.price = result.invest.price

            self.approvedRate.rows = result.approvedRate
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

</style>
