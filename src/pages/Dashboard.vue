<template>
    <div class="row">
      <div class="col-md-12">
        <div class="row">
          <template v-for="(item, key) in items">
            <template v-if="Object.keys(item).length > 0">
              <template v-for="(subItem, subKey) in item">
                <cash-hero-info-box :title="key"
                                    info-box-type="bg-red"
                                    :sub-title="subKey"
                                    symbol=""
                                    :number="subItem"/>
              </template>
            </template>
            <template v-else>
              <cash-hero-info-box :title="key"
                                  symbol=""
                                  :number="item"/>
            </template>
          </template>
        </div>

        <div class="row">
          <div class="col-md-12">
            <!-- MAP & BOX PANE -->
            <div class="box box-success">
              <div class="box-header with-border">
                <h3 class="box-title">{{ $t('label.report') }}</h3>

                <div class="box-tools pull-right">
                  <button type="button" class="btn btn-box-tool" data-widget="collapse"><i class="fa fa-minus"></i>
                  </button>
                  <button type="button" class="btn btn-box-tool" data-widget="remove"><i class="fa fa-times"></i></button>
                </div>
              </div>
              <!-- /.box-header -->
              <div class="box-body">
                <div class="row">
                  <div class="col-md-12 margin-bottom">
                    <div class="form-inline">
                      <div class="input-group">
                        <datepicker input-class="form-control"
                                    @input="fetchFilterRecords"
                                    v-model="filter.start"/>
                      </div>
                      <div class="input-group">
                        <datepicker input-class="form-control"
                                    @input="fetchFilterRecords"
                                    v-model="filter.end"/>
                      </div>
                    </div>
                  </div>
                  <div class="col-md-12">
                    <div class="table-responsive">
                      <table class="table table-bordered table-striped table-hover">
                        <thead>
                        <tr>
                          <th>Types</th>
                          <th>Total Records</th>
                        </tr>
                        </thead>
                        <tbody>
                        <template v-if="filterItems !== null">
                          <tr>
                            <td>Borrow Pending</td>
                            <td>{{ filterItems.borrows_pending }}</td>
                          </tr>
                          <tr>
                            <td>Borrow Approved</td>
                            <td>{{ filterItems.borrows_approved }}</td>
                          </tr>

                          <tr>
                            <td>Borrow Rejected</td>
                            <td>{{ filterItems.borrows_rejected }}</td>
                          </tr>

                          <tr>
                            <td>Invest</td>
                            <td>{{ filterItems.invests }}</td>
                          </tr>

                          <tr>
                            <td>Referral</td>
                            <td>{{ filterItems.referrals }}</td>
                          </tr>
                        </template>
                        <template v-else>
                          <tr>
                            <td colspan="2" class="text-center">No records</td>
                          </tr>
                        </template>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <!-- /.row -->
              </div>
              <!-- /.box-body -->
            </div>
            <!-- /.box -->
          </div>
        </div>
      </div>
    </div>
</template>

<script>
  import Datepicker from 'vuejs-datepicker'
  import CashHeroInfoBox from '../components/CashHeroInfoBox'

  export default {
    name: 'Dashboard',
    components: {CashHeroInfoBox, Datepicker},
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Dashboard'
    },
    data () {
      return {
        items: null,
        filter: {
          start: new Date(),
          end: new Date()
        },
        filterItems: null
      }
    },
    methods: {
      fetchTotalRecords () {
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/report')
          .then((response) => {
            if (response.data.code === 1) {
              this.items = response.data.data
            }
          })
      },
      fetchFilterRecords () {
        var start = this.$moment(this.filter.start).format('YYYY-MM-DD')
        var end = this.$moment(this.filter.end).format('YYYY-MM-DD')
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/report/filter-records', {
          start: start,
          end: end
        }).then((response) => {
          if (response.data.code === 1) {
            this.filterItems = response.data.data
          }
        })
      }
    },
    mounted () {
      this.fetchTotalRecords()
      this.fetchFilterRecords()
    }
  }
</script>

<style scoped>

</style>
