<template>
  <div class="box box-primary">
    <div class="box-header with-border">
      <h3 class="box-title">
        {{ $t('label.approvedRate') }}
      </h3>
      <cash-hero-box-tools-action />
    </div>
    <div class="box-body">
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
                  <td>{{ $t('label.approvedRate') }}</td>
                  <td>
                    <p class="text-number">
                      {{ approvedRate.approvedRateNow }}%
                    </p>
                  </td>
                  <td>
                    <p class="text-number">
                      {{ approvedRate.approvedRatePrev }}%
                    </p>
                  </td>
                  <td>
                    <template v-if="approvedRate.amountRate === 1">
                      <span class="description-percentage text-green">
                        <i class="fa fa-caret-up" /> {{ borrow.amountResult || 0 }}%
                      </span>
                    </template>
                    <template v-else-if="approvedRate.amountRate === 0">
                      <span class="description-percentage text-black">
                        0.00%
                      </span>
                    </template>
                    <template v-else>
                      <span class="description-percentage text-red">
                        <i class="fa fa-caret-down" /> {{ approvedRate.amountResult }}%
                      </span>
                    </template>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="col-md-12">
          <ve-line
            :data="approvedRate"
            :colors="['red']"
            height="300px"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import CashHeroBoxToolsAction from '../../components/CashHeroBoxToolsAction'
export default {
  name: 'CashHeroChartItemApprovalRate',
  components: { CashHeroBoxToolsAction },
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
  .text-number {
    font-size: 2em;
    font-weight: 800;
  }
</style>
