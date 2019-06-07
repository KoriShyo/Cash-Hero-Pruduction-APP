<template>
  <div class="content-wrapper">
    <sub-header :title="$t('menu.cashhero')"/>
    <section class="content container-fluid">
      <div class="row">
        <div class="col-md-12">
          <div class="row" v-if="items !== null">
            <cash-hero-info-box :title="$t('menu.applicant')"
                                info-box-type="bg-teal"
                                icon="fa fa-users"
                                symbol=""
                                :sub-title="`$ ${items['borrowers']['applicant']['amount']}`"
                                :number="items['borrowers']['applicant']['total']"/>
            <cash-hero-info-box :title="$t('menu.borrower')"
                                info-box-type="bg-blue"
                                icon="fa fa-address-book"
                                symbol=""
                                :sub-title="`$ ${items['borrowers']['client']['amount']}`"
                                :number="items['borrowers']['client']['total']"/>
            <cash-hero-info-box :title="$t('menu.invest')"
                                icon="fa fa-vcard-o"
                                info-box-type="bg-green"
                                symbol=""
                                :sub-title="`$ ${items['invests']['amount']}`"
                                :number="items['invests']['total']"/>
            <cash-hero-info-box :title="$t('menu.referral')"
                                icon="fa fa-paper-plane"
                                info-box-type="bg-yellow"
                                symbol=""
                                :number="items['referrals']"/>
            <cash-hero-info-box :title="$t('menu.rejected')"
                                icon="fa fa-window-close-o"
                                info-box-type="bg-dark-blue"
                                symbol=""
                                :number="items['borrowers']['rejected']['total']"
                                :sub-title="`$ ${items['borrowers']['rejected']['amount']}`"/>
            <cash-hero-info-box :title="$t('menu.approvedRate')"
                                icon="fa fa-balance-scale"
                                info-box-type="bg-light-blue"
                                symbol=""
                                :number="`${approval}%`"/>
          </div>

          <div class="row">
            <div class="col-md-12">
              <!-- MAP & BOX PANE -->
              <div class="box box-success">
                <div class="box-header with-border">
                  <h3 class="box-title">{{ $t('label.compare') }}</h3>

                  <div class="box-tools pull-right">
                    <button type="button" class="btn btn-box-tool" data-widget="collapse"><i class="fa fa-minus"></i>
                    </button>
                    <button type="button" class="btn btn-box-tool" data-widget="remove"><i class="fa fa-times"></i></button>
                  </div>
                </div>
                <!-- /.box-header -->
                <div class="box-body">
                  <div class="row">
                    <div class="col-xs-12 col-sm-6 col-md-6 col-lg-6 border-right">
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
                              <th>{{ $t('label.types') }}</th>
                              <th>{{ $t('label.totalRecords') }}</th>
                              <th>{{ $t('label.amount') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <template v-if="filterItems !== null">
                              <tr>
                                <td>{{ $t('menu.applicant') }}</td>
                                <td>{{ filterItems.borrows_pending.total }}</td>
                                <td>$ {{ filterItems.borrows_pending.amount }}</td>
                              </tr>
                              <tr>
                                <td>{{ $t('menu.borrower') }}</td>
                                <td>{{ filterItems.borrows_approved.total }}</td>
                                <td>$ {{ filterItems.borrows_approved.amount }}</td>
                              </tr>

                              <tr>
                                <td>{{ $t('menu.rejected') }}</td>
                                <td>{{ filterItems.borrows_rejected.total }}</td>
                                <td>$ {{ filterItems.borrows_rejected.amount }}</td>
                              </tr>

                              <tr>
                                <td>{{ $t('menu.invest') }}</td>
                                <td>{{ filterItems.invests.total }}</td>
                                <td>$ {{ filterItems.invests.amount }}</td>
                              </tr>

                              <tr>
                                <td>{{ $t('menu.referral') }}</td>
                                <td colspan="2">{{ filterItems.referrals }}</td>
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
                    <div class="col-xs-12 col-sm-6 col-md-6 col-lg-6">
                      <div class="col-md-12 margin-bottom">
                        <div class="form-inline">
                          <div class="input-group">
                            <datepicker input-class="form-control"
                                        @input="fetchSecondFilterRecords"
                                        v-model="secondFilter.filter.start"/>
                          </div>
                          <div class="input-group">
                            <datepicker input-class="form-control"
                                        @input="fetchSecondFilterRecords"
                                        v-model="secondFilter.filter.end"/>
                          </div>
                        </div>
                      </div>
                      <div class="col-md-12">
                        <div class="table-responsive">
                          <table class="table table-bordered table-striped table-hover">
                            <thead>
                            <tr>
                              <th>{{ $t('label.types') }}</th>
                              <th>{{ $t('label.totalRecords') }}</th>
                              <th>{{ $t('label.amount') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <template v-if="secondFilter.filterItems !== null">
                              <tr>
                                <td>{{ $t('menu.applicant') }}</td>
                                <td>{{ secondFilter.filterItems.borrows_pending.total }}</td>
                                <td>$ {{ secondFilter.filterItems.borrows_pending.amount }}</td>
                              </tr>
                              <tr>
                                <td>{{ $t('menu.borrower') }}</td>
                                <td>{{ secondFilter.filterItems.borrows_approved.total }}</td>
                                <td>$ {{ secondFilter.filterItems.borrows_approved.amount }}</td>
                              </tr>

                              <tr>
                                <td>{{ $t('menu.rejected') }}</td>
                                <td>{{ secondFilter.filterItems.borrows_rejected.total }}</td>
                                <td>$ {{ secondFilter.filterItems.borrows_rejected.amount }}</td>
                              </tr>

                              <tr>
                                <td>{{ $t('menu.invest') }}</td>
                                <td>{{ secondFilter.filterItems.invests.total }}</td>
                                <td>$ {{ secondFilter.filterItems.invests.amount }}</td>
                              </tr>

                              <tr>
                                <td>{{ $t('menu.referral') }}</td>
                                <td colspan="2">{{ secondFilter.filterItems.referrals }}</td>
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
                    <!--total records diff-->
                    <div class="col-md-12" v-if="">
                      <div class="col-md-12 margin-bottom">
                        <hr/>
                        <h3>{{ $t('label.result') }}</h3>
                        <div class="table-responsive">
                          <table class="table table-bordered table-striped table-hover">
                            <thead>
                            <tr>
                              <th>{{ $t('label.types') }}</th>
                              <th>{{ $t('label.totalRecordsDifferences') }}</th>
                              <th>{{ $t('label.amountDifferences') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <template v-if="secondFilter.filterItems !== null && filterItems !== null">
                              <tr>
                                <td>{{ $t('menu.applicant') }}</td>
                                <td>{{ secondFilter.filterItems.borrows_pending.total - filterItems.borrows_pending.total }}</td>
                                <td>$ {{ secondFilter.filterItems.borrows_pending.amount - filterItems.borrows_pending.amount }}</td>
                              </tr>
                              <tr>
                                <td>{{ $t('menu.borrower') }}</td>
                                <td>{{ secondFilter.filterItems.borrows_approved.total - filterItems.borrows_approved.total }}</td>
                                <td>$ {{ secondFilter.filterItems.borrows_approved.amount - filterItems.borrows_approved.amount }}</td>
                              </tr>

                              <tr>
                                <td>{{ $t('menu.rejected') }}</td>
                                <td>{{ secondFilter.filterItems.borrows_rejected.total - filterItems.borrows_rejected.total }}</td>
                                <td>$ {{ secondFilter.filterItems.borrows_rejected.amount - filterItems.borrows_rejected.amount }}</td>
                              </tr>

                              <tr>
                                <td>{{ $t('menu.invest') }}</td>
                                <td>{{ secondFilter.filterItems.invests.total - filterItems.invests.total }}</td>
                                <td>$ {{ secondFilter.filterItems.invests.amount - filterItems.invests.amount }}</td>
                              </tr>

                              <tr>
                                <td>{{ $t('menu.referral') }}</td>
                                <td colspan="2">{{ secondFilter.filterItems.referrals }}</td>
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
                    <!--end total records diff-->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
  import Datepicker from 'vuejs-datepicker'
  import CashHeroInfoBox from '../components/CashHeroInfoBox'
  import SubHeader from "../components/SubHeader";

  export default {
    name: 'Dashboard',
    components: {SubHeader, CashHeroInfoBox, Datepicker},
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Dashboard'
    },
    data () {
      return {
        items: null,
        approval: 0,
        filter: {
          start: new Date(),
          end: new Date()
        },
        filterItems: null,
        secondFilter: {
          filter: {
            start: new Date(),
            end: new Date()
          },
          filterItems: null,
        }
      }
    },
    methods: {
      fetchTotalRecords () {
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/report')
          .then((response) => {
            if (response.data.code === 1) {
              this.items = response.data.data
              let client = parseFloat(this.items['borrowers']['client']['total'])
              let rejected = parseFloat(this.items['borrowers']['rejected']['total'])
              this.approval = Math.ceil(100 * (client / ( client + rejected )))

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
      },
      fetchSecondFilterRecords () {
        var start = this.$moment(this.secondFilter.filter.start).format('YYYY-MM-DD')
        var end = this.$moment(this.secondFilter.filter.end).format('YYYY-MM-DD')
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/report/filter-records', {
          start: start,
          end: end
        }).then((response) => {
          if (response.data.code === 1) {
            this.secondFilter.filterItems = response.data.data
          }
        })
      }
    },
    mounted () {
      this.fetchTotalRecords()
      this.fetchFilterRecords()
      this.fetchSecondFilterRecords()
    }
  }
</script>

<style scoped>
  .border-right {
    border-right: 1px solid #ddd;
  }
</style>
