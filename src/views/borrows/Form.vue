<template>
  <div class="borrow" v-if="borrow != null">
    <div class="row">
      <div class="col-md-3">
        <div class="row">
          <div class="col-md-12">
            <upload-photo :borrow="borrow"/>
          </div>
          <div class="col-md-12">
            <upload-national-id-card :borrow="borrow"/>
          </div>
        </div>
      </div>
      <div class="col-md-9">
        <div class="box box-primary">
          <div class="box-header with-border">
            <h3 class="box-title">{{ $t('labels.borrowerInformation') }}</h3>
          </div>
          <div class="box-body">
            <div class="form-group row">
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('name') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.name') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.name"
                       :placeholder="$t('fields.name')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('name')">
                  {{  validations['name'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('phone') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.phone') }}</label>
                <input type="text"
                       :disabled="disabled"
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
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('email') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.email') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.email"
                       :placeholder="$t('fields.email')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('email')">
                  {{  validations['email'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('amount') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.amount') }}</label>
                <input type="number"
                       :disabled="disabled"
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
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('duration') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.duration') }}</label>
                <input type="number"
                       :disabled="disabled"
                       v-model="borrow.duration"
                       :placeholder="$t('fields.duration')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('duration')">
                  {{  validations['duration'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('type') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.loanType') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.type"
                       readonly
                       :placeholder="$t('fields.type')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('type')">
                  {{  validations['type'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('national_id_number') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.nationalIdNumber') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.national_id_number"
                       :placeholder="$t('fields.nationalIdNumber')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('national_id_number')">
                  {{  validations['national_id_number'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('date_of_birth') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.dateOfBirth') }}</label>
                <input type="text"
                       :disabled="disabled"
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
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('gender') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.gender') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.gender"
                       :placeholder="$t('fields.gender')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('gender')">
                  {{  validations['gender'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('marital_status') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.maritalStatus') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.marital_status"
                       :placeholder="$t('fields.maritalStatus')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('marital_status')">
                  {{  validations['marital_status'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div
                :class="'col-md-12 form-group ' + (validations !== null && validations.hasOwnProperty('address') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.address') }}</label>
                <textarea class="form-control"
                          :disabled="disabled"
                          rows="5"
                          v-model="borrow.address"
                          :placeholder="$t('fields.address')"></textarea>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('address')">
                  {{  validations['address'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('commune') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.commune') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.commune"
                       :placeholder="$t('fields.commune')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('commune')">
                  {{  validations['commune'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('district') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.district') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.district"
                       :placeholder="$t('fields.district')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('district')">
                  {{  validations['district'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('province') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.province') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.province"
                       :placeholder="$t('fields.province')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('province')">
                  {{  validations['province'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('how_long_have_been_living_there') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.howLongHaveBeenLivingThere') }}?</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.how_long_have_been_living_there"
                       :placeholder="$t('fields.howLongHaveBeenLivingThere')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('how_long_have_been_living_there')">
                  {{  validations['how_long_have_been_living_there'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('borrowEducation') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.borrowEducation') }}</label>
                <select class="form-control"
                        :disabled="disabled"
                        v-model="borrow.borrow_education">
                  <option v-if="educations !== null"
                          :value="education"
                          v-for="(education, eIndex) in educations">
                    {{ education.name }}
                  </option>
                </select>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('borrowEducation')">
                  {{  validations['borrowEducation'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('school_name') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.schoolName') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.school_name"
                       :placeholder="$t('fields.schoolName')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('school_name')">
                  {{  validations['school_name'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('graduate_year') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.graduateYear') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.graduate_year"
                       :placeholder="$t('fields.graduateYear')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('graduate_year')">
                  {{  validations['graduate_year'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('study_major') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.studyMajor') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.study_major"
                       :placeholder="$t('fields.studyMajor')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('study_major')">
                  {{  validations['study_major'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('source_of_information') ? 'has-error' : '')">
                <label>{{ $t('fields.howDidYouHearAboutUs?') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.source_of_information"
                       :placeholder="$t('fields.howDidYouHearAboutUs?')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('source_of_information')">
                  {{  validations['source_of_information'][0] }}
                </span>
              </div>
              <div class="col-md-6 form-group">
                <label>{{ $t('fields.membership') }}</label>
                <select class="form-control" v-model="borrow.membership">
                  <option value="null" selected disabled>{{ $t('string.chooseMembership') }}</option>
                  <template v-if="memberships.length">
                    <option v-for="(item, key) in memberships"
                            :key="key"
                            :value="item">{{ item.name_en }}</option>
                  </template>
                </select>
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
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('occupation') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.occupation') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.occupation"
                       :placeholder="$t('fields.occupation')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('occupation')">
                  {{  validations['occupation'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('company_name') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.companyName') }}</label>
                <input type="text"
                       :disabled="disabled"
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
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('gross_monthly_income') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.grossMonthlyIncome') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.gross_monthly_income"
                       :placeholder="$t('fields.grossMonthlyIncome')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('gross_monthly_income')">
                  {{  validations['gross_monthly_income'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('company_contact_name') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.companyContactName') }}</label>
                <input type="text"
                       :disabled="disabled"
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
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('company_contact_phone') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.companyContactPhone') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.company_contact_phone"
                       :placeholder="$t('fields.companyContactPhone')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('company_contact_phone')">
                  {{  validations['company_contact_phone'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('loan_type') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.loanPurpose') }}</label>
                <select class="form-control"
                        :disabled="disabled"
                        v-model="borrow.loan_type">
                  <optgroup v-if="loanTypes !== null"
                            :label="loanType.name"
                            v-for="(loanType, loanTypeIndex) in loanTypes">
                    <template v-for="(cLoanType, cIndex) in loanType.children">
                      <option :value="cLoanType">{{ cLoanType.name }}</option>
                    </template>
                  </optgroup>
                </select>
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
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('relative_name') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.relativeName') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.relative_name"
                       :placeholder="$t('fields.relativeName')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('relative_name')">
                  {{  validations['relative_name'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('relative_contact_phone') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.relativeContactPhone') }}</label>
                <input type="text"
                       :disabled="disabled"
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
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('relative_type') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.relativeType') }}</label>
                <input type="text"
                       :disabled="disabled"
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
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('bank_account_number') ? 'has-error' : '')">
                <label class="">{{ $t('fields.bankAccountNumber') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.bank_account_number"
                       :placeholder="$t('fields.bankAccountNumber')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('bank_account_number')">
                  {{  validations['bank_account_number'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('bank_name') ? 'has-error' : '')">
                <label class="">{{ $t('fields.bankName') }}</label>
                <input type="text"
                       :disabled="disabled"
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
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('facebook_name') ? 'has-error' : '')">
                <label class="">{{ $t('fields.facebookName') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.facebook_name"
                       :placeholder="$t('fields.facebookName')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('facebook_name')">
                  {{  validations['facebook_name'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('facebook_link') ? 'has-error' : '')">
                <label class="">{{ $t('fields.facebookLink') }}</label>
                <input type="text"
                       :disabled="disabled"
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
    import UploadPhoto from "./UploadPhoto"
    import UploadNationalIdCard from "./UploadNationalIdCard";

    export default {
        name: 'BorrowerForm',
        components: {UploadNationalIdCard, UploadPhoto},
        props: {
            editable: {
                type: Boolean,
                default: true
            }
        },
        data() {
            return {
                borrow: null,
                validations: null,
                baseApi: process.env.VUE_APP_API,
                loanTypes: null,
                educations: null,
                disabled: false,
                memberships: []
            }
        },
        methods: {
            getBorrow() {
                this.$axios.post(process.env.VUE_APP_API + '/api/v1/borrows/get-borrow', {
                    id: this.$route.params.id
                }).then((response) => {
                    if (response.data.code === 1) {
                        this.borrow = response.data.data
                    }
                })
            },
            getBorrowEducations() {
                this.$axios.get(process.env.VUE_APP_API + '/api/v1/borrows/get-borrow-educations', {
                    id: this.$route.params.id
                }).then((response) => {
                    if (response.data.code === 1) {
                        this.educations = response.data.data
                    }
                })
            },
            getMemberships() {
                this.$axios.post(process.env.VUE_APP_API + '/api/v1/membership/get-option')
                    .then((response) => {
                        if (response.data.code === 1 && response.data.data.length > 0) {
                            this.memberships = response.data.data
                        }
                    })
            },
            getLoanTypes() {
                this.$axios.get(process.env.VUE_APP_API + '/api/v1/loan/get-loan-types')
                    .then((response) => {
                        if (response.data.code === 1) {
                            this.loanTypes = response.data.data
                        }
                    })
            },
            onClickBack() {
                this.$router.back()
            },
            onClickUpdate() {
                let self = this
                this.$swal({
                    title: 'Are you sure?',
                    text: 'You need to add new loan for this client?',
                    type: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#3085d6',
                    cancelButtonColor: '#d33',
                    confirmButtonText: `Yes, I want it!`
                }).then((result) => {
                    if (result.value) {
                        self.$isLoading(true)
                        self.$axios.post(process.env.VUE_APP_API + '/api/v1/borrows/update', self.borrow)
                            .then((response) => {
                                self.$isLoading(false)
                                if (response.data.code === 1) {
                                    self.$toastr('success', 'The applicant form is updated successfully', 'Update Applicant Form')
                                    self.$router.back()
                                }
                                if (response.data.code === 0) {
                                    self.validations = response.data.message
                                    self.$swal('Verify required fields', 'Please fill all fields are required', 'warning')
                                }
                            }).catch((error) => {
                            console.log(error)
                            self.$isLoading(false)
                        })
                    }
                })
            }
        },
        mounted() {
            let self = this
            $(function () {
                if (self.$route.name === "BorrowerShow") {
                    self.disabled = true
                }
            })
            this.$nextTick(() => {
                this.getBorrow()
                this.getLoanTypes()
                this.getBorrowEducations()
                this.getMemberships()
            })
        }
    }
</script>

<style scoped></style>
