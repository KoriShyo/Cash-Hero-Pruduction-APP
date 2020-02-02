<template>
  <div class="referral">
    <div class="form-group row">
      <div
        :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('invest_type_id') ? 'has-error' : '')">
        <label class="required">{{ $t('fields.investType') }}</label>
        <select class="form-control"
                v-model="invest.invest_type_id"
                v-if="investTypes.length > 0">
          <template v-for="investType in investTypes">
            <option :value="investType.id">{{ investType.name }}</option>
          </template>
        </select>
        <span class="label-error"
              v-if="validations !== null && validations.hasOwnProperty('invest_type_id')">
          {{  validations['invest_type_id'][0] }}
        </span>
      </div>
      <div
        :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('name') ? 'has-error' : '')">
        <label class="required">{{ $t('fields.name') }}</label>
        <input type="text"
               class="form-control"
               v-model="invest.name"
               :placeholder="$t('fields.name')"/>
        <span class="label-error"
              v-if="validations !== null && validations.hasOwnProperty('name')">
          {{  validations['name'][0] }}
        </span>
      </div>
    </div>

    <div class="form-group row">
      <div
        :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('amount') ? 'has-error' : '')">
        <label class="required">{{ $t('fields.amount') }}</label>
        <input type="text"
               class="form-control"
               v-model="invest.amount"
               :placeholder="$t('fields.amount')"/>
        <span class="label-error"
              v-if="validations !== null && validations.hasOwnProperty('amount')">
          {{  validations['amount'][0] }}
        </span>
      </div>
      <div
        :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('phone') ? 'has-error' : '')">
        <label class="required">{{ $t('fields.phone') }}</label>
        <input type="text"
               class="form-control"
               v-model="invest.phone"
               :placeholder="$t('fields.phone')"/>
        <span class="label-error"
              v-if="validations !== null && validations.hasOwnProperty('phone')">
          {{  validations['phone'][0] }}
        </span>
      </div>
    </div>

    <div class="form-group row">
      <div
        :class="'col-md-12 form-group ' + (validations !== null && validations.hasOwnProperty('note') ? 'has-error' : '')">
        <label class="required">{{ $t('fields.note') }}</label>
        <textarea class="form-control" rows="4" v-model="invest.note"></textarea>
        <span class="label-error"
              v-if="validations !== null && validations.hasOwnProperty('note')">
          {{  validations['note'][0] }}
        </span>
      </div>
    </div>

    <div class="form-group row">
      <div class="col-md-12">
        <template v-if="editable">
          <button @click="onClickUpdate"
                  class="btn btn-primary margin-right-5 btn-sm btn-update">{{ $t('buttons.update') }}
          </button>
        </template>
        <button @click="onClickBack"
                class="btn btn-default btn-sm btn-back">{{ $t('buttons.cancel') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'InvestForm',
    props: {
      editable: {
        type: Boolean,
        default: true
      }
    },
    data() {
      return {
        invest: {
          invest_type_id: null,
          name: null,
          amount: null,
          phone: null,
          note: null
        },
        id: null,
        investTypes: [],
        validations: null
      }
    },
    methods: {
      getInvest() {
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/invests/get-invest', {id: this.id})
          .then((response) => {
            if (response.data.code === 1) {
              this.invest = response.data.data
            }
          })
          .catch((error) => {
            this.onResponseError(error)
          })
      },
      getInvestType() {
        this.$axios.get(process.env.VUE_APP_API + '/api/v1/invests/get-invest-type')
          .then((response) => {
            if (response.data.code === 1) {
              if (response.data.data.length > 0) {
                this.investTypes = response.data.data
              }
            }
          })
      },
      onClickBack() {
        this.$router.push({
          name: 'Invest'
        })
      },
      onClickUpdate() {
        this.$isLoading(true)
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/invests/store', this.invest)
          .then((response) => {
            this.$isLoading(false)
            if (response.data.code === 1) {
              this.$toastr('success', 'The record was updated', 'Invest')
              this.onClickBack()
            }
            if (response.data.code === 0) {
              this.validations = response.data.message
            }
          })
          .catch((error) => {
            this.onResponseError(error)
          })
      }
    },
    mounted() {
      this.$nextTick(() => {
        this.id = this.$route.params.id
        this.getInvest()
        this.getInvestType()
        if (!this.editable) {
          $('input, textarea').attr('disabled', 'disabled')
          $('select').attr('disabled', true)
        }
      })
    }
  }
</script>

<style scoped>

</style>
