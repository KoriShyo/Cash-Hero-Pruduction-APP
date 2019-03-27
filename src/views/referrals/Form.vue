<template>
  <div class="form-referral">
    <div class="form-group row">
      <div class="col-md-6">
        <label class="required">{{ $t('fields.refereeName') }}</label>
        <input type="text"
               class="form-control"
               v-model="referral.referee_name"
               :placeholder="$t('fields.refereeName')"/>
      </div>
      <div class="col-md-6">
        <label class="required">{{ $t('fields.refereePhone') }}</label>
        <input type="text"
               class="form-control"
               v-model="referral.referee_phone"
               :placeholder="$t('fields.refereePhone')"/>
      </div>
    </div>

    <div class="form-group row">
      <div class="col-md-6">
        <label class="required">{{ $t('fields.referredName') }}</label>
        <input type="text"
               class="form-control"
               v-model="referral.referred_name"
               :placeholder="$t('fields.referredName')"/>
      </div>
      <div class="col-md-6">
        <label class="required">{{ $t('fields.referredPhone') }}</label>
        <input type="text"
               class="form-control"
               v-model="referral.referred_phone"
               :placeholder="$t('fields.referredPhone')"/>
      </div>
    </div>

    <div class="form-group row">
      <div class="col-md-12">
        <template v-if="editable">
          <button @click="onClickUpdate"
                  class="btn btn-primary margin-right-5 btn-sm btn-update">{{ $t('buttons.update') }}</button>
        </template>
        <button @click="onClickBack"
                class="btn btn-default btn-sm btn-back">{{ $t('buttons.cancel') }}</button>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'FormReferral',
    props: {
      editable: {
        type: Boolean,
        default: true
      }
    },
    data () {
      return {
        referral: {
          referee_name: null,
          referee_phone: null,
          referred_name: null,
          referred_phone: null
        },
        id: null
      }
    },
    methods: {
      getReferral () {
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/refers/get-refer', {id: this.id})
          .then((response) => {
            if (response.data.code === 1) {
              this.referral = response.data.data
            }
          })
      },
      onClickBack () {
        this.$router.push({
          name: 'Referral'
        })
      },
      onClickUpdate () {
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/refers/store', this.referral)
          .then((response) => {
            if (response.data.code === 1) {
              this.$toastr('success', 'The record was updated', 'Referral')
              this.onClickBack()
            }
          })
      }
    },
    mounted () {
      this.$nextTick(() => {
        this.id = this.$route.params.id
        this.getReferral()
        if (!this.editable) {
          $('input, textarea').attr('disabled', 'disabled')
        }
      })
    }
  }
</script>

<style scoped>

</style>
