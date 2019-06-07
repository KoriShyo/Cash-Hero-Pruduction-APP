<template>
  <div :class="column">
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
      column: {
        type: String,
        default: 'col-md-3 col-sm-6 col-xs-12'
      },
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
        type: Number|String,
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
  .bg-dark-blue {
    background-color: #002e71;
    color: #ffffff;
  }
</style>
