<template>
  <div class="row">
    <div class="col-md-12">
      <div class="row">
        <div class="col-md-12">
          <div class="flex">
            <div>{{ labelFirstSide }}</div>
            <div class="text-number">{{ borrow.total }}</div>
            <div>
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
            </div>
          </div>
        </div>
        <div class="col-md-12">
          <div class="flex">
            <div>{{ labelSecondSide }}</div>
            <div class="text-number">$ {{ borrow.amount }}</div>
            <div>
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
            </div>
          </div>
        </div>
      </div>
    </div>
    <!--<div class="col-md-12">-->
      <!--<div class="description-block border-right">-->
        <!--<template v-if="borrow.amountRate === 1">-->
          <!--<span class="description-percentage text-green">-->
          <!--<i class="fa fa-caret-up"></i> {{ borrow.amountResult }}%-->
        <!--</span>-->
        <!--</template>-->
        <!--<template v-else-if="borrow.amountRate === 0">-->
          <!--<span class="description-percentage text-yellow">-->
          <!--<i class="fa fa-caret-left"></i> {{ borrow.amountResult }}%-->
        <!--</span>-->
        <!--</template>-->
        <!--<template v-else>-->
          <!--<span class="description-percentage text-red">-->
          <!--<i class="fa fa-caret-down"></i> {{ borrow.amountResult }}%-->
        <!--</span>-->
        <!--</template>-->
        <!--<h5 class="description-header">{{ borrow.amount }}</h5>-->
        <!--&lt;!&ndash;<span class="description-text">{{ labelFirstSide}}</span>&ndash;&gt;-->
      <!--</div>-->
    <!--</div>-->
    <!--<div class="col-md-12">-->
      <!--<div class="description-block border-right">-->
        <!--<template v-if="borrow.priceRate === 1">-->
          <!--<span class="description-percentage text-green">-->
          <!--<i class="fa fa-caret-up"></i> {{ borrow.priceResult }}%-->
        <!--</span>-->
        <!--</template>-->
        <!--<template v-else-if="borrow.priceRate === 0">-->
          <!--<span class="description-percentage text-yellow">-->
          <!--<i class="fa fa-caret-left"></i> {{ borrow.priceResult }}%-->
        <!--</span>-->
        <!--</template>-->
        <!--<template v-else>-->
          <!--<span class="description-percentage text-red">-->
          <!--<i class="fa fa-caret-down"></i> {{ borrow.priceResult }}%-->
        <!--</span>-->
        <!--</template>-->
        <!--<h5 class="description-header">$ {{ borrow.price }}</h5>-->
        <!--&lt;!&ndash;<span class="description-text">{{ labelSecondSide }}</span>&ndash;&gt;-->
      <!--</div>-->
    <!--</div>-->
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
  .flex {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #ddd;
    padding: 10px;
  }
  .text-number {
    font-size: 2em;
    font-weight: 800;
  }
</style>
