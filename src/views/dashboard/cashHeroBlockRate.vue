<template>
  <div class="row">
    <div class="col-md-6 col-sm-6 col-xs-6 col-lg-6">
      <div class="description-block border-right">
        <template v-if="borrow.amountRate === 1">
          <span class="description-percentage text-green">
          <i class="fa fa-caret-up"></i> {{ borrow.amountResult }}%
        </span>
        </template>
        <template v-else-if="borrow.amountRate === 0">
          <span class="description-percentage text-yellow">
          <i class="fa fa-caret-left"></i> {{ borrow.amountResult }}%
        </span>
        </template>
        <template v-else>
          <span class="description-percentage text-red">
          <i class="fa fa-caret-down"></i> {{ borrow.amountResult }}%
        </span>
        </template>
        <h5 class="description-header">{{ borrow.amount }}</h5>
        <span class="description-text">{{ labelFirstSide}}</span>
      </div>
    </div>
    <div class="col-md-6 col-sm-6 col-xs-6 col-lg-6">
      <div class="description-block border-right">
        <template v-if="borrow.priceRate === 1">
          <span class="description-percentage text-green">
          <i class="fa fa-caret-up"></i> {{ borrow.priceResult }}%
        </span>
        </template>
        <template v-else-if="borrow.priceRate === 0">
          <span class="description-percentage text-yellow">
          <i class="fa fa-caret-left"></i> {{ borrow.priceResult }}%
        </span>
        </template>
        <template v-else>
          <span class="description-percentage text-red">
          <i class="fa fa-caret-down"></i> {{ borrow.priceResult }}%
        </span>
        </template>
        <h5 class="description-header">$ {{ borrow.price }}</h5>
        <span class="description-text">{{ labelSecondSide }}</span>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: "CashHeroBlockRate",
    props: {
      borrow: {
        type: Object
      },
      labelFirstSide: {
        type: String,
      },
      labelSecondSide: {
        type: String
      }
    }
  }
</script>

<style scoped>
  .description-header {
    font-size: 1.8em;
  }
</style>
