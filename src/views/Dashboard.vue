<template>
  <div class="content-wrapper">
    <sub-header :title="$t('menu.cashhero')"/>
    <section class="content container-fluid">
      <template v-if="isLoadingUserData">
        <IsLoadingUserData/>
      </template>
      <template v-else>
        <template v-if="isAllow">
          <cash-hero-chart/>
          <cash-hero-compare/>
        </template>
        <template v-else>
          <div class="row">
            <div class="col-md-12">
              <div class="box box-primary">
                <div class="box-header with-border">
                  <h3 class="box-title">
                    {{ $t('string.welcomeTo') }} <strong>CashHero Col., LTD</strong>
                  </h3>
                </div>
                <div class="box-body">
                  <div class="alert alert-success alert-dismissible">
                    <button type="button" class="close" data-dismiss="alert" aria-label="Close">
                      <span aria-hidden="true">&times;</span>
                    </button>
                    <p>{{ $t('string.introduction') }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>
      </template>
    </section>
  </div>
</template>

<script>
import {mapState} from 'vuex'
import SubHeader from "../components/SubHeader"
import CashHeroChart from "./dashboard/cashheroChart"
import CashHeroCompare from "./dashboard/cashheroCompare"
import IsLoadingUserData from "@/components/IsLoadingUserData"
import CashHeroBoxCountRecords from "./dashboard/cashHeroBoxCountRecords"

export default {
  name: 'Dashboard',
  components: {
    IsLoadingUserData,
    CashHeroBoxCountRecords,
    CashHeroCompare,
    CashHeroChart,
    SubHeader
  },
  metaInfo() {
    return {
      title: this.$t('string.dashboard'),
      titleTemplate: '%s | ' + process.env.VUE_APP_NAME,
    }
  },
  computed: {
    isAllow() {
      let permissions = [
        'view-applicant-chart',
        'view-draft-chart',
        'view-new-client-chart',
        'view-old-client-chart',
        'view-loan-chart',
        'view-rejected-chart',
        'view-approved-rate-chart',
        'view-invest-chart',
        'view-compare-table'
      ]
      return this.can(permissions)
    },
    ...mapState({
      isLoadingUserData: state => state.user.isLoadingUserData
    })
  }
}
</script>

<style scoped></style>
