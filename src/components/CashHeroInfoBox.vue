<template>
  <div class="col-md-3 col-sm-6 col-xs-12">
    <div class="info-box">
      <span :class="'info-box-icon ' + infoBoxType"><i :class="icon"></i></span>

      <div class="info-box-content">
        <span class="info-box-text">{{ title }}</span>
        <span class="info-box-number">
          {{ number }} <br/>
          <template v-if="subTitle != ''">
            <small>{{ subTitle }}</small>
          </template>
          <small>{{ symbol }}</small>
        </span>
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
      subTitle: {
        type: String,
        default: ''
      },
      number: {
        type: Number
      },
      symbol: {
        type: String,
        default: '%'
      },
      icon: {
        type: String,
        default: 'fa fa-area-chart'
      }
    }
  }
</script>

<style scoped>

</style>
