<template>
  <div class="loan">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('label.newLoan') }}</h3>
      </div>
      <div class="box-body">
        <div class="form-group row">
          <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('amount') ? 'has-error' : '')">
            <label class="required">{{ $t('fields.amount') }}</label>
            <input type="text"
                   class="form-control"
                   v-model="loan.amount"
                   :placeholder="$t('fields.amount')"/>
            <span class="label-error"
                  v-if="validations !== null && validations.hasOwnProperty('amount')">
                    {{  validations['amount'][0] }}
              </span>
          </div>
        </div>

        <div class="form-group row">
          <div class="col-md-12">
            <button class="btn btn-primary btn-sm"
                    @click="newLoan">{{ $t('buttons.save') }}</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'NewLoan',
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | New Loan'
    },
    data () {
      return {
        loan: {
          borrower_id: this.$route.params.borrowerId,
          amount: 0
        },
        validations: null,
        baseApi: process.env.VUE_APP_API
      }
    },
    methods: {
      newLoan () {
        var self = this
        this.$swal.fire({
          title: 'Are you sure?',
          text: 'You won\'t be able to revert this!',
          type: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: `Yes, I am sure!`
        }).then((result) => {
          if (result.value) {
            this.$axios.post(this.baseApi + '/api/v1/loan/store', this.loan).then((response) => {
              if (response.data.code === 1) {
                oTable.draw(true)
              }
              this.$toastr('info', 'New loan was created successfully', 'New Loan')
            })
          }
        })
      }
    }
  }
</script>

<style scoped></style>
