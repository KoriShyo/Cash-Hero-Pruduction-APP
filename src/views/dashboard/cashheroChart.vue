<template>
  <div class="row">
    <div class="col-md-12">
      <div class="row">
        <div class="col-md-12">
          <div class="btn-group pull-right margin-bottom" role="group">
            <button :class="`btn btn-${eachFilter.active ? 'primary' : 'default'}`"
                    :key="key"
                    @click="onFilterData(eachFilter)"
                    v-for="(eachFilter, key) in filters">
              {{ eachFilter.label }}
            </button>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-md-6">
          <template v-if="can(['view-applicant-chart'])">
            <cash-hero-applicant-chart :first-label="$t('label.$Requested')"
                                       :second-label="$t('label.applicant')"
                                       :title="$t('label.applicant')"/>
          </template>
        </div>
        <div class="col-md-6">
          <template v-if="can(['view-new-client-chart'])">
            <cash-hero-new-client-chart :first-label="$t('label.$newClient')"
                                        :second-label="$t('label.newClient')"
                                        :title="$t('label.newClient')"/>
          </template>
        </div>
        <div class="col-md-6">
          <template v-if="can(['view-old-client-chart'])">
            <cash-hero-old-client-chart :first-label="$t('label.$oldClient')"
                                        :second-label="$t('label.oldClient')"
                                        :title="$t('label.oldClient')"/>
          </template>
        </div>
        <div class="col-md-6">
          <template v-if="can(['view-loan-client-chart'])">
            <cash-hero-loan-chart :first-label="$t('label.$Loan')"
                                  :second-label="$t('label.loan')"
                                  :title="$t('label.loan')"/>
          </template>
        </div>
        <div class="col-md-6">
          <template v-if="can(['view-rejected-chart'])">
            <cash-hero-rejected-chart :first-label="$t('label.$Rejected')"
                                      :second-label="$t('label.rejected')"
                                      :title="$t('label.rejected')"/>
          </template>
        </div>
        <div class="col-md-6">
          <template v-if="can(['view-approved-chart'])">
            <cash-hero-approval-rate-chart/>
          </template>
        </div>
        <div class="col-md-12">
          <applicant-loan-cancel-box-chart/>
        </div>
        <div class="col-md-12">
          <template v-if="can(['view-invest-chart'])">
            <cash-hero-invest-chart :first-label="$t('label.$Invested')"
                                    :second-label="$t('label.invest')"
                                    :title="$t('label.invest')"/>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
    import {mapState} from 'vuex'
    import CashHeroBlockRate from "./cashHeroBlockRate"
    import CashHeroBoxToolsAction from "../../components/CashHeroBoxToolsAction"
    import CashHeroChartItem from "./cashHeroChartItem"
    import CashHeroChartItemApprovalRate from "./cashHeroChartItemApprovalRate"
    import CashHeroApplicantChart from "./charts/CashHeroApplicantChart"
    import CashHeroClientChart from "./charts/CashHeroClientChart"
    import CashHeroRejectedChart from "./charts/CashHeroRejectedChart"
    import CashHeroInvestChart from "./charts/CashHeroInvestChart"
    import CashHeroApprovalRateChart from "./charts/CashHeroApprovalRateChart"
    import CashHeroLoanChart from "./charts/CashHeroLoanChart"
    import CashHeroNewClientChart from "./charts/CashHeroNewClientChart"
    import CashHeroOldClientChart from "./charts/CashHeroOldClientChart"
    import ApplicantLoanCancelBoxChart from "@/views/dashboard/_components/ApplicantLoanCancelBoxChart"

    export default {
        name: "CashHeroChart",
        components: {
          ApplicantLoanCancelBoxChart,
            CashHeroOldClientChart,
            CashHeroNewClientChart,
            CashHeroLoanChart,
            CashHeroApprovalRateChart,
            CashHeroInvestChart,
            CashHeroRejectedChart,
            CashHeroClientChart,
            CashHeroApplicantChart,
            CashHeroChartItemApprovalRate,
            CashHeroChartItem,
            CashHeroBoxToolsAction,
            CashHeroBlockRate
        },
        computed: {
            ...mapState({
                filters: state => state.dashboard.filters,
                selectedFilter: state => state.dashboard.buttonGroupActive
            })
        },
        watch: {
            "$i18n.locale": function () {
                this.$store.commit('dashboard/setFilters', [
                    {label: this.$t('filter.day'), value: 'day', active: true},
                    {label: this.$t('filter.week'), value: 'week', active: false},
                    {label: this.$t('filter.month'), value: 'month', active: false},
                    {label: this.$t('filter.year'), value: 'year', active: false},
                    {label: this.$t('filter.lifetime'), value: 'life_time', active: false},
                ])
            }
        },
        methods: {
            onFilterData(filter) {
                this.$store.commit('dashboard/changeButtonGroupActive', filter)
            }
        },
        mounted() {
            this.$store.dispatch('dashboard/setButtonGroupActive', {
                label: this.$t('filter.day'),
                value: 'day',
                active: true
            })
            this.$store.commit('dashboard/setFilters', [
                {label: this.$t('filter.day'), value: 'day', active: true},
                {label: this.$t('filter.week'), value: 'week', active: false},
                {label: this.$t('filter.month'), value: 'month', active: false},
                {label: this.$t('filter.year'), value: 'year', active: false},
                {label: this.$t('filter.lifetime'), value: 'life_time', active: false},
            ])
        }
    }
</script>

<style scoped></style>
