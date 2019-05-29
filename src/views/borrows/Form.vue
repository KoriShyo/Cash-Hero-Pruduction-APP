<template>
  <div class="borrow" v-if="borrow != null">
    <div class="row">
      <div class="col-md-3">
        <div class="photo">
          <template v-if="borrow.borrower_photo !== null">
            <img :src="`${baseApi}/${borrow.borrower_photo}`" class="img-responsive"/>
          </template>
          <template v-else>
            <img :src="`${baseApi}/img/default.png`" class="img-responsive"/>
          </template>
        </div>
      </div>
      <div class="col-md-9">
        <div class="box box-primary">
          <div class="box-header with-border">
            <h3 class="box-title">{{ $t('labels.borrowerInformation') }}</h3>
          </div>
          <div class="box-body">
            <div class="form-group row">
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('name') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.name') }}</label>
                <input type="text"
                       v-model="borrow.name"
                       :placeholder="$t('fields.name')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('name')">
                  {{  validations['name'][0] }}
                </span>
              </div>
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('phone') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.phone') }}</label>
                <input type="text"
                       v-model="borrow.phone"
                       :placeholder="$t('fields.phone')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('phone')">
                  {{  validations['phone'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('email') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.email') }}</label>
                <input type="text"
                       v-model="borrow.email"
                       :placeholder="$t('fields.email')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('email')">
                  {{  validations['email'][0] }}
                </span>
              </div>
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('amount') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.amount') }}</label>
                <input type="text"
                       v-model="borrow.amount"
                       :placeholder="$t('fields.amount')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('amount')">
                  {{  validations['amount'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('duration') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.duration') }}</label>
                <input type="text"
                       v-model="borrow.duration"
                       :placeholder="$t('fields.duration')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('duration')">
                  {{  validations['duration'][0] }}
                </span>
              </div>
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('national_id_number') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.nationalIdNumber') }}</label>
                <input type="text"
                       v-model="borrow.national_id_number"
                       :placeholder="$t('fields.nationalIdNumber')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('national_id_number')">
                  {{  validations['national_id_number'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('original_id') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.originalId') }}</label>
                <input type="text"
                       v-model="borrow.original_id"
                       :placeholder="$t('fields.originalId')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('original_id')">
                  {{  validations['original_id'][0] }}
                </span>
              </div>
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('date_of_birth') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.dateOfBirth') }}</label>
                <input type="text"
                       v-model="borrow.date_of_birth"
                       :placeholder="$t('fields.dateOfBirth')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('date_of_birth')">
                  {{  validations['date_of_birth'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('gender') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.gender') }}</label>
                <input type="text"
                       v-model="borrow.gender"
                       :placeholder="$t('fields.gender')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('gender')">
                  {{  validations['gender'][0] }}
                </span>
              </div>
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('material_status') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.materialStatus') }}</label>
                <input type="text"
                       v-model="borrow.material_status"
                       :placeholder="$t('fields.materialStatus')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('material_status')">
                  {{  validations['material_status'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('how_long_have_been_living_there') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.howLongHaveBeenLivingThere') }}?</label>
                <input type="text"
                       v-model="borrow.how_long_have_been_living_there"
                       :placeholder="$t('fields.howLongHaveBeenLivingThere')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('how_long_have_been_living_there')">
                  {{  validations['how_long_have_been_living_there'][0] }}
                </span>
              </div>
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('why_are_you_applying_for_this_loan') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.whyAreYouApplyingForThisLoad') }}?</label>
                <input type="text"
                       v-model="borrow.why_are_you_applying_for_this_loan"
                       :placeholder="$t('fields.whyAreYouApplyingForThisLoad')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('why_are_you_applying_for_this_loan')">
                  {{  validations['why_are_you_applying_for_this_loan'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div :class="'col-md-12 form-group ' + (validations !== null && validations.hasOwnProperty('address') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.address') }}</label>
                <textarea class="form-control"
                          rows="5"
                          v-model="borrow.address"
                          :placeholder="$t('fields.address')"></textarea>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('address')">
                  {{  validations['address'][0] }}
                </span>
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
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('occupation') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.occupation') }}</label>
                <input type="text"
                       v-model="borrow.occupation"
                       :placeholder="$t('fields.occupation')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('occupation')">
                  {{  validations['occupation'][0] }}
                </span>
              </div>
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('company_name') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.companyName') }}</label>
                <input type="text"
                       v-model="borrow.company_name"
                       :placeholder="$t('fields.companyName')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('company_name')">
                  {{  validations['company_name'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('gross_monthly_income') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.grossMonthlyIncome') }}</label>
                <input type="text"
                       v-model="borrow.gross_monthly_income"
                       :placeholder="$t('fields.grossMonthlyIncome')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('gross_monthly_income')">
                  {{  validations['gross_monthly_income'][0] }}
                </span>
              </div>
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('company_contact_name') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.companyContactName') }}</label>
                <input type="text"
                       v-model="borrow.company_contact_name"
                       :placeholder="$t('fields.companyContactName')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('company_contact_name')">
                  {{  validations['company_contact_name'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('company_contact_phone') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.companyContactPhone') }}</label>
                <input type="text"
                       v-model="borrow.company_contact_phone"
                       :placeholder="$t('fields.companyContactPhone')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('company_contact_phone')">
                  {{  validations['company_contact_phone'][0] }}
                </span>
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
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('relative_name') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.relativeName') }}</label>
                <input type="text"
                       v-model="borrow.relative_name"
                       :placeholder="$t('fields.relativeName')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('relative_name')">
                  {{  validations['relative_name'][0] }}
                </span>
              </div>
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('relative_contact_phone') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.relativeContactPhone') }}</label>
                <input type="text"
                       v-model="borrow.relative_contact_phone"
                       :placeholder="$t('fields.relativeContactPhone')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('relative_contact_phone')">
                  {{  validations['relative_contact_phone'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('relative_type') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.relativeType') }}</label>
                <input type="text"
                       v-model="borrow.relative_type"
                       :placeholder="$t('fields.relativeType')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('relative_type')">
                  {{  validations['relative_type'][0] }}
                </span>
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
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('bank_account_number') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.bankAccountNumber') }}</label>
                <input type="text"
                       v-model="borrow.bank_account_number"
                       :placeholder="$t('fields.bankAccountNumber')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('bank_account_number')">
                  {{  validations['bank_account_number'][0] }}
                </span>
              </div>
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('bank_name') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.bankName') }}</label>
                <input type="text"
                       v-model="borrow.bank_name"
                       :placeholder="$t('fields.bankName')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('bank_name')">
                  {{  validations['bank_name'][0] }}
                </span>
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
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('facebook_name') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.facebookName') }}</label>
                <input type="text"
                       v-model="borrow.facebook_name"
                       :placeholder="$t('fields.facebookName')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('facebook_name')">
                  {{  validations['facebook_name'][0] }}
                </span>
              </div>
              <div :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('facebook_link') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.facebookLink') }}</label>
                <input type="text"
                       v-model="borrow.facebook_link"
                       :placeholder="$t('fields.facebookLink')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('facebook_link')">
                  {{  validations['facebook_link'][0] }}
                </span>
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
        borrow: null,
        validations: null,
        baseApi: process.env.VUE_APP_API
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
            if (response.data.code === 1) {

            }
            if (response.data.code === 0) {
              this.validations = response.data.message
            }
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
    height: auto;
    border: 1px solid #ddd;
    padding: 5px;
  }
</style>
