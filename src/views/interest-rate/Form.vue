<template>
  <div class="interest-rate">
    <div class="form-group row">
      <div
        :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('name') ? 'has-error' : '')">
        <label class="required">{{ $t('fields.percentage') }}</label>
        <input type="number"
               class="form-control"
               v-model="interestRate.percentage"
               :placeholder="$t('fields.percentage')"/>
        <span class="label-error"
              v-if="validations !== null && validations.hasOwnProperty('percentage')">
          {{  validations['percentage'][0] }}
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
    name: 'InterestRateForm',
    props: {
      editable: {
        type: Boolean,
        default: true
      }
    },
    data() {
      return {
        interestRate: {
          percentage: null
        },
        id: null,
        validations: null
      }
    },
    methods: {
      onClickBack() {
        this.$router.push({
          name: 'InterestRate'
        })
      },
      onClickUpdate() {
        this.$isLoading(true)
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/interest-rate/store', this.interestRate)
          .then((response) => {
            this.$isLoading(false)
            if (response.data.code === 1) {
              this.$toastr('success', 'The record was updated', 'Interest Rate')
              this.onClickBack()
            }
            if (response.data.code === 0) {
              this.validations = response.data.message
            }
          })
      }
    },
    mounted() {
      this.$nextTick(() => {
        this.id = this.$route.params.id
        if (!this.editable) {
          $('input').attr('disabled', 'disabled')
        }
      })
    }
  }
</script>

<style scoped>

</style>
