<template>
  <div :class="column">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ title }}</h3>
        <cash-hero-box-tools-action/>
      </div>
      <div class="box-body">
        <div class="row">
          <div class="col-md-4">
            <cash-hero-block-rate :borrow="data"
                                  :label-second-side="firstLabel"
                                  :label-first-side="secondLabel"/>
          </div>
          <div class="col-md-8">
            <div class="row">
              <div class="col-md-6">
                <ve-line :data="chartDataTotal"
                         :colors="['#FF0000']"
                         height="300px"/>
              </div>
              <div class="col-md-6">
                <ve-line :data="chartDataAmount"
                         :colors="['#0000FF']"
                         height="300px"/>
              </div>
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
        }
    }
</script>

<style scoped>

</style>
