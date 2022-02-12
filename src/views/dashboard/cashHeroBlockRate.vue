<template>
  <div class="row">
    <div class="col-md-12">
      <div class="table-responsive">
        <table class="table table-hover table-bordered">
          <thead>
            <tr>
              <th />
              <th>{{ $t('label.current') }}</th>
              <th>{{ $t('label.previous') }}</th>
              <th>{{ $t('label.percentage') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{{ labelFirstSide }}</td>
              <td>
                <p class="text-number">
                  {{ borrow.currentTotal }}
                </p>
              </td>
              <td>
                <p class="text-number">
                  {{ borrow.previousTotal }}
                </p>
              </td>
              <td>
                <template v-if="borrow.amountRate === 1">
                  <span class="description-percentage text-green">
                    <i class="fa fa-caret-up" /> {{ borrow.amountResult }}%
                  </span>
                </template>
                <template v-else-if="borrow.amountRate === 0">
                  <span class="description-percentage text-black">
                    0%
                  </span>
                </template>
                <template v-else>
                  <span class="description-percentage text-red">
                    <i class="fa fa-caret-down" /> {{ borrow.amountResult }}%
                  </span>
                </template>
              </td>
            </tr>
            <tr>
              <td>{{ labelSecondSide }}</td>
              <td>
                <p class="text-number">
                  {{ currencyFormat(parseFloat(borrow.currentAmount)) }}
                </p>
              </td>
              <td>
                <p class="text-number">
                  {{ currencyFormat(parseFloat(borrow.previousAmount)) }}
                </p>
              </td>
              <td>
                <template v-if="borrow.priceRate === 1">
                  <span class="description-percentage text-green">
                    <i class="fa fa-caret-up" /> {{ borrow.priceResult }}%
                  </span>
                </template>
                <template v-else-if="borrow.priceRate === 0">
                  <span class="description-percentage text-black">
                    0%
                  </span>
                </template>
                <template v-else>
                  <span class="description-percentage text-red">
                    <i class="fa fa-caret-down" /> {{ borrow.priceResult }}%
                  </span>
                </template>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CashHeroBlockRate',
  props: {
    borrow: {
      type: Object
    },
    labelFirstSide: {
      type: String
    },
    labelSecondSide: {
      type: String
    }
  },
  methods: {
    currencyFormat (price) {
      return price.toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD'
      })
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
    font-size: 1em;
    font-weight: 800;
  }

  .line {
    border-bottom: 1px solid #bdbdbd;
  }

  .description-percentage {
    font-size: 1em;
  }
</style>
