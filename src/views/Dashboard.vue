<template>
  <div class="content-wrapper">
    <sub-header :title="$t('menu.cashhero')"/>
    <section class="content container-fluid">
      <template v-if="can([
        'view-applicant-chart',
        'view-new-client-chart',
        'view-old-client-chart',
        'view-loan-chart',
        'view-rejected-chart',
        'view-approved-rate-chart',
        'view-invest-chart',
      ])">
        <cash-hero-chart/>
      </template>
      <template v-if="can([
        'view-compare-table'
      ])">
        <cash-hero-compare/>
      </template>
    </section>
  </div>
</template>

<script>
  import SubHeader from "../components/SubHeader"
  import CashHeroChart from "./dashboard/cashheroChart"
  import CashHeroCompare from "./dashboard/cashheroCompare"
  import CashHeroBoxCountRecords from "./dashboard/cashHeroBoxCountRecords"

  export default {
    name: 'Dashboard',
    components: {
      CashHeroBoxCountRecords,
      CashHeroCompare,
      CashHeroChart,
      SubHeader
    },
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Dashboard'
    }
  }
</script>

<style scoped></style>
