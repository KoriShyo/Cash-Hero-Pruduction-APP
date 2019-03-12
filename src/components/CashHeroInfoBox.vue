<template>
  <div class="col-md-3 col-sm-6 col-xs-12">
    <div class="info-box">
      <span :class="'info-box-icon ' + infoBoxType"><i class="ion ion-ios-gear-outline"></i></span>

      <div class="info-box-content">
        <span class="info-box-text">{{ title }}</span>
        <span class="info-box-number">{{ number }}<small>{{ symbol }}</small></span>
      </div>
      <!-- /.info-box-content -->
    </div>
    <!-- /.info-box -->
  </div>
</template>

<script>
  export default {
    name: 'CashHeroInfoBox',
    props: {
      infoBoxType: {
        type: String,
        default: 'bg-aqua'
      },
      title: {
        type: String
      },
      number: {
        type: Number
      },
      symbol: {
        type: String,
        default: '%'
      }
    }
  }
</script>

<style scoped>

</style>
