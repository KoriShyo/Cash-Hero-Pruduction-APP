<template>
  <div class="row" v-if="items !== null">
    <cash-hero-info-box :title="$t('menu.applicant')"
                        info-box-type="bg-teal"
                        icon="fa fa-users"
                        symbol=""
                        :sub-title="`$ ${items['borrowers']['applicant']['amount']}`"
                        :number="items['borrowers']['applicant']['total']"/>
    <cash-hero-info-box :title="$t('menu.borrower')"
                        info-box-type="bg-blue"
                        icon="fa fa-address-book"
                        symbol=""
                        :sub-title="`$ ${items['borrowers']['client']['amount']}`"
                        :number="items['borrowers']['client']['total']"/>
    <cash-hero-info-box :title="$t('menu.invest')"
                        icon="fa fa-vcard-o"
                        info-box-type="bg-green"
                        symbol=""
                        :sub-title="`$ ${items['invests']['amount']}`"
                        :number="items['invests']['total']"/>
    <cash-hero-info-box :title="$t('menu.referral')"
                        icon="fa fa-paper-plane"
                        info-box-type="bg-yellow"
                        symbol=""
                        :number="items['referrals']"/>
    <cash-hero-info-box :title="$t('menu.rejected')"
                        icon="fa fa-window-close-o"
                        info-box-type="bg-dark-blue"
                        symbol=""
                        :number="items['borrowers']['rejected']['total']"
                        :sub-title="`$ ${items['borrowers']['rejected']['amount']}`"/>
    <cash-hero-info-box :title="$t('menu.approvedRate')"
                        icon="fa fa-balance-scale"
                        info-box-type="bg-light-blue"
                        symbol=""
                        :number="`${approvalRate}%`"/>
    <cash-hero-info-box :title="$t('menu.trash')"
                        info-box-type="bg-red"
                        icon="fa fa-trash"
                        symbol=""
                        :sub-title="`$ ${items['borrowers']['trash']['amount']}`"
                        :number="items['borrowers']['trash']['total']"/>
  </div>
</template>

<script>
  import CashHeroInfoBox from "../../components/CashHeroInfoBox"

  export default {
    name: "CashHeroBoxCountRecords",
    components: {CashHeroInfoBox},
    data() {
      return {
        items: null,
        approvalRate: 0
      }
    },
    methods: {
      fetchTotalRecords() {
        this.$isLoading(true)
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/report')
          .then((response) => {
            if (response.data.code === 1) {
              this.items = response.data.data
              this.approvalRate = this.items['approvalRate']
            }
            this.$isLoading(false)
          })
      },
    },
    mounted() {
      this.fetchTotalRecords()
    }
  }
</script>

<style scoped>

</style>
