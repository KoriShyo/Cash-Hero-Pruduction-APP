<template>
  <div class="borrow" v-if="borrow != null">
    <div class="row">
      <div class="col-md-3">
        <div class="photo"></div>
      </div>
      <div class="col-md-9">
        <div class="box box-primary">
          <div class="box-header with-border">
            <h3 class="box-title">{{ $t('labels.borrowerInformation') }}</h3>
          </div>
          <div class="box-body">
            <div class="form-group row">
              <div class="col-md-6">
                <label class="required">{{ $t('fields.name') }}</label>
                <input type="text"
                       v-model="borrow.name"
                       :placeholder="$t('fields.name')"
                       class="form-control"/>
              </div>
              <div class="col-md-6">
                <label class="required">{{ $t('fields.phone') }}</label>
                <input type="text"
                       v-model="borrow.phone"
                       :placeholder="$t('fields.phone')"
                       class="form-control"/>
              </div>
            </div>
            <div class="form-group row">
              <div class="col-md-6">
                <label class="required">{{ $t('fields.nationalIdNumber') }}</label>
                <input type="text"
                       v-model="borrow.national_id_number"
                       :placeholder="$t('fields.nationalIdNumber')"
                       class="form-control"/>
              </div>
              <div class="col-md-6">
                <label class="required">{{ $t('fields.email') }}</label>
                <input type="text"
                       v-model="borrow.email"
                       :placeholder="$t('fields.email')"
                       class="form-control"/>
              </div>
            </div>
            <div class="form-group row">
              <div class="col-md-6">
                <label class="required">{{ $t('fields.dateOfBirth') }}</label>
                <input type="text"
                       v-model="borrow.date_of_birth"
                       :placeholder="$t('fields.dateOfBirth')"
                       class="form-control"/>
              </div>
              <div class="col-md-6">
                <label class="required">{{ $t('fields.gender') }}</label>
                <input type="text"
                       v-model="borrow.gender"
                       :placeholder="$t('fields.gender')"
                       class="form-control"/>
              </div>
            </div>
            <div class="form-group row">
              <div class="col-md-6">
                <label class="required">{{ $t('fields.howLongHaveBeenLivingThere') }}?</label>
                <input type="text"
                       v-model="borrow.how_long_have_been_living_there"
                       :placeholder="$t('fields.howLongHaveBeenLivingThere')"
                       class="form-control"/>
              </div>
              <div class="col-md-6">
                <label class="required">{{ $t('fields.whyAreYouApplyingForThisLoad') }}?</label>
                <input type="text"
                       v-model="borrow.why_are_you_applying_for_this_loan"
                       :placeholder="$t('fields.whyAreYouApplyingForThisLoad')"
                       class="form-control"/>
              </div>
            </div>
            <div class="form-group row">
              <div class="col-md-12">
                <label class="required">{{ $t('fields.address') }}</label>
                <textarea class="form-control"
                          rows="5"
                          v-model="borrow.address"
                          :placeholder="$t('fields.address')"></textarea>
              </div>
            </div>
          </div>
        </div>
        <!--employee information-->
        <div class="box box-primary">
          <div class="box-header with-border">
            <h3 class="box-title">{{ $t('labels.employeeInformation') }}</h3>
          </div>
          <div class="box-body">
            <div class="form-group row">
              <div class="col-md-6">
                <label class="required">{{ $t('fields.occupation') }}</label>
                <input type="text"
                       v-model="borrow.occupation"
                       :placeholder="$t('fields.occupation')"
                       class="form-control"/>
              </div>
              <div class="col-md-6">
                <label class="required">{{ $t('fields.companyName') }}</label>
                <input type="text"
                       v-model="borrow.company_name"
                       :placeholder="$t('fields.companyName')"
                       class="form-control"/>
              </div>
            </div>
            <div class="form-group row">
              <div class="col-md-6">
                <label class="required">{{ $t('fields.grossMonthlyIncome') }}</label>
                <input type="text"
                       v-model="borrow.gross_monthly_income"
                       :placeholder="$t('fields.grossMonthlyIncome')"
                       class="form-control"/>
              </div>
              <div class="col-md-6">
                <label class="required">{{ $t('fields.companyContactName') }}</label>
                <input type="text"
                       v-model="borrow.company_contact_name"
                       :placeholder="$t('fields.companyContactName')"
                       class="form-control"/>
              </div>
            </div>
            <div class="form-group row">
              <div class="col-md-6">
                <label class="required">{{ $t('fields.companyContactPhone') }}</label>
                <input type="text"
                       v-model="borrow.company_contact_phone"
                       :placeholder="$t('fields.companyContactPhone')"
                       class="form-control"/>
              </div>
            </div>
          </div>
        </div>
        <!--relative information-->
        <div class="box box-primary">
          <div class="box-header with-border">
            <h3 class="box-title">{{ $t('labels.relativeInformation') }}</h3>
          </div>
          <div class="box-body">
            <div class="form-group row">
              <div class="col-md-6">
                <label class="required">{{ $t('fields.relativeName') }}</label>
                <input type="text"
                       v-model="borrow.relative_name"
                       :placeholder="$t('fields.relativeName')"
                       class="form-control"/>
              </div>
              <div class="col-md-6">
                <label class="required">{{ $t('fields.relativeContactPhone') }}</label>
                <input type="text"
                       v-model="borrow.relative_contact_phone"
                       :placeholder="$t('fields.relativeContactPhone')"
                       class="form-control"/>
              </div>
            </div>
            <div class="form-group row">
              <div class="col-md-6">
                <label class="required">{{ $t('fields.relativeType') }}</label>
                <input type="text"
                       v-model="borrow.relative_type"
                       :placeholder="$t('fields.relativeType')"
                       class="form-control"/>
              </div>
            </div>
          </div>
        </div>
        <!--bank information-->
        <div class="box box-primary">
          <div class="box-header with-border">
            <h3 class="box-title">{{ $t('labels.bankInformation') }}</h3>
          </div>
          <div class="box-body">
            <div class="form-group row">
              <div class="col-md-6">
                <label class="required">{{ $t('fields.bankAccountNumber') }}</label>
                <input type="text"
                       v-model="borrow.bank_account_number"
                       :placeholder="$t('fields.bankAccountNumber')"
                       class="form-control"/>
              </div>
              <div class="col-md-6">
                <label class="required">{{ $t('fields.bankName') }}</label>
                <input type="text"
                       v-model="borrow.bank_name"
                       :placeholder="$t('fields.bankName')"
                       class="form-control"/>
              </div>
            </div>
          </div>
        </div>
        <!--social link-->
        <div class="box box-primary">
          <div class="box-header with-border">
            <h3 class="box-title">{{ $t('labels.socialNetwork') }}</h3>
          </div>
          <div class="box-body">
            <div class="form-group row">
              <div class="col-md-6">
                <label class="required">{{ $t('fields.facebookName') }}</label>
                <input type="text"
                       v-model="borrow.facebook_name"
                       :placeholder="$t('fields.facebookName')"
                       class="form-control"/>
              </div>
              <div class="col-md-6">
                <label class="required">{{ $t('fields.facebookLink') }}</label>
                <input type="text"
                       v-model="borrow.facebook_link"
                       :placeholder="$t('fields.facebookLink')"
                       class="form-control"/>
              </div>
            </div>
          </div>
        </div>
        <!--action panels-->
        <div class="row">
          <div class="col-md-12">
            <button v-if="editable"
                    @click="onClickUpdate"
                    class="btn btn-primary btn-sm btn-update margin-right-5">{{ $t('buttons.update') }}
            </button>
            <button @click="onClickBack"
                    class="btn btn-default btn-sm btn-back">{{ $t('buttons.cancel') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'BorrowerForm',
    props: {
      editable: {
        type: Boolean,
        default: true
      }
    },
    data () {
      return {
        borrow: null
      }
    },
    methods: {
      getBorrow () {
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/borrows/get-borrow', {
          id: this.$route.params.id
        }).then((response) => {
          if (response.data.code === 1) {
            this.borrow = response.data.data
          }
        })
      },
      onClickBack () {
        this.$router.back()
      },
      onClickUpdate () {
        this.$isLoading(true)
        this.$axios.post(process.env.VUE_APP_API + '/api/v1/borrows/update', this.borrow)
          .then((response) => {
            this.$isLoading(false)
          })
      }
    },
    mounted () {
      $(function () {
        if (!this.editable) {
          $('input, select, textarea').attr('disabled', 'disabled')
        }
      })
      this.$nextTick(() => {
        this.getBorrow()
      })
    }
  }
</script>

<style scoped>
  .photo {
    width: 210px;
    height: 250px;
    border: 1px solid #ddd;
    padding: 5px;
  }
</style>
