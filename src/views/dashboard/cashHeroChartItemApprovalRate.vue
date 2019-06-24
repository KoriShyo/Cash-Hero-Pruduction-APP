<template>
  <div class="col-md-12">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('label.approvedRate') }}</h3>
        <cash-hero-box-tools-action/>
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
              <span class="description-percentage text-black text-number">
                0%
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
                     :colors="['#FF0000']"
                     height="300px"/>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import CashHeroBoxToolsAction from "../../components/CashHeroBoxToolsAction"
  export default {
    name: "cashHeroChartItemApprovalRate",
    components: {CashHeroBoxToolsAction},
    props: {
      approvedRate: {
        type: Object
      }
    }
  }
</script>

<style scoped>
  .description-percentage {
    font-size: 2em;
  }
</style>
