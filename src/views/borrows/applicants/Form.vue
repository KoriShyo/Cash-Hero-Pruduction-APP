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
        <!--loan information-->
        <div class="box box-primary"
             v-if="loan !== null">
          <div class="box-header with-border">
            <h3 class="box-title">{{ $t('labels.loanInformation') }}</h3>
          </div>
          <div class="box-body">
            <div class="form-group row">
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('amount') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.amount') }}</label>
                <input type="number"
                       :disabled="disabled ? true : (loan.status === 'Pending' ? false : true)"
                       v-model="loan.amount"
                       :placeholder="$t('fields.amount')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('amount')">
                  {{  validations['amount'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('duration') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.duration') }}</label>
                <input type="number"
                       :disabled="disabled ? true : (loan.status === 'Pending' ? false : true)"
                       v-model="loan.duration"
                       :placeholder="$t('fields.duration')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('duration')">
                  {{  validations['duration'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('type') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.loanType') }}</label>
                <select class="form-control"
                        :disabled="disabled ? true : (loan.status === 'Pending' ? false : true)"
                        v-model="loan.loan_type">
                  <option value="Payday">{{ $t('label.payday') }}</option>
                  <option value="Personal">{{ $t('label.personal') }}</option>
                </select>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('type')">
                  {{  validations['type'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('loan_type') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.loanPurpose') }}</label>
                <select class="form-control"
                        :disabled="disabled ? true : (loan.status === 'Pending' ? false : true)"
                        v-model="loan.purpose_loan">
                  <optgroup v-if="loanTypes !== null"
                            :label="loanType.name"
                            :key="loanTypeIndex"
                            v-for="(loanType, loanTypeIndex) in loanTypes">
                    <template v-for="(cLoanType, cIndex) in loanType.children">
                      <option :value="cLoanType" :key="cIndex">{{ cLoanType.name }}</option>
                    </template>
                  </optgroup>
                </select>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('loan_type')">
                  {{  validations['loan_type'][0] }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <!--borrower information-->
        <div class="box box-primary">
          <div class="box-header with-border">
            <h3 class="box-title">{{ $t('labels.borrowerInformation') }}</h3>
          </div>
          <div class="box-body">
            <div class="form-group row">
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('name') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.firstName') }}</label>
                <input type="text"
                       :disabled="disabled"
                       v-model="borrow.name"
                       :placeholder="$t('fields.firstName')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('name')">
                  {{  validations['name'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('last_name') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.lastName') }}</label>
                <input type="text"
                       v-model="borrow.last_name"
                       :disabled="disabled"
                       :placeholder="$t('fields.lastName')"
                       class="form-control"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('last_name')">
                  {{  validations['last_name'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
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
                <select class="form-control"
                        :disabled="disabled"
                        v-model="borrow.gender">
                  <option v-for="(gender, key) in genders"
                          :key="key"
                          :value="gender.value">
                    {{ gender.label }}
                  </option>
                </select>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('gender')">
                  {{  validations['gender'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('marital_status') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.maritalStatus') }}</label>
                <select class="form-control"
                        :disabled="disabled"
                        v-model="borrow.marital_status">
                  <option v-for="(marital_status, key) in maritalStatuses" :value="marital_status.value">
                    {{ marital_status.label }}
                  </option>
                </select>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('marital_status')">
                  {{  validations['marital_status'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('home_number') ? 'has-error' : '')">
                <label class="">{{ $t('fields.homeNumber') }}</label>
                <input class="form-control"
                       :disabled="disabled"
                       v-model="borrow.home_number"
                       :placeholder="$t('fields.homeNumber')"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('home_number')">
                  {{  validations['home_number'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('street_number') ? 'has-error' : '')">
                <label class="">{{ $t('fields.streetNumber') }}</label>
                <input class="form-control"
                       :disabled="disabled"
                       v-model="borrow.street_number"
                       :placeholder="$t('fields.streetNumber')"/>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('street_number')">
                  {{  validations['street_number'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('province') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.province') }}</label>
                <template v-if="$i18n.locale === 'km'">
                  <select class="form-control"
                          :disabled="disabled"
                          @change="getProvinces"
                          v-model="borrow.province">
                    <option v-for="(province, key) in provinces"
                            :key="key"
                            :value="province.name_latin">
                      {{ province.name_km }}
                    </option>
                  </select>
                </template>
                <template v-else>
                  <select class="form-control"
                          :disabled="disabled"
                          @change="getDistricts"
                          v-model="borrow.province">
                    <option v-for="(province, key) in provinces"
                            :key="key"
                            :value="province.name_latin">
                      {{ province.name_latin }}
                    </option>
                  </select>
                </template>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('province')">
                  {{  validations['province'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('district') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.district') }}</label>
                <template v-if="$i18n.locale === 'km'">
                  <select class="form-control"
                          :disabled="disabled"
                          @change="getCommunes"
                          v-model="borrow.district">
                    <option v-for="(district, key) in districts"
                            :key="key"
                            :value="district.name_latin">
                      {{ district.name_km }}
                    </option>
                  </select>
                </template>
                <template v-else>
                  <select class="form-control"
                          :disabled="disabled"
                          @change="getCommunes"
                          v-model="borrow.district">
                    <option v-for="(district, key) in districts"
                            :key="key"
                            :value="district.name_latin">
                      {{ district.name_latin }}
                    </option>
                  </select>
                </template>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('district')">
                  {{  validations['district'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('commune') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.commune') }}</label>
                <template v-if="$i18n.locale === 'km'">
                  <select class="form-control"
                          :disabled="disabled"
                          v-model="borrow.commune">
                    <option v-for="(commune, key) in communes"
                            :key="key"
                            :value="commune.name_latin">
                      {{ commune.name_km }}
                    </option>
                  </select>
                </template>
                <template v-else>
                  <select class="form-control"
                          :disabled="disabled"
                          v-model="borrow.commune">
                    <option v-for="(commune, key) in communes"
                            :key="key"
                            :value="commune.name_latin">
                      {{ commune.name_latin }}
                    </option>
                  </select>
                </template>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('commune')">
                  {{  validations['commune'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('how_long_have_been_living_there') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.howLongHaveBeenLivingThere') }}?</label>
                <select class="form-control"
                        :disabled="disabled"
                        v-model="borrow.how_long_have_been_living_there">
                  <option selected disabled>{{ $t('fields.howLongHaveBeenLivingThere') }}</option>
                  <option v-for="(living, key) in livings" :value="living.value">{{ living.label }}</option>
                </select>
                <template v-if="borrow.how_long_have_been_living_there === 'other'">
                  <div class="margin-bottom"></div>
                  <input type="text"
                         :disabled="disabled"
                         class="form-control"
                         :placeholder="$t('label.other')"
                         v-model="borrow.lived_other"/>
                </template>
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
                <select class="form-control"
                        :disabled="disabled"
                        v-model="borrow.graduate_year">
                  <option selected disabled>{{ $t('fields.graduateYear') }}</option>
                  <option v-for="(year, key) in graduateYears"
                          :value="year">{{ year }}
                  </option>
                </select>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('graduate_year')">
                  {{  validations['graduate_year'][0] }}
                </span>
              </div>
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('study_major') ? 'has-error' : '')">
                <label class="">{{ $t('fields.studyMajor') }}</label>
                <select class="form-control"
                        :disabled="disabled"
                        v-model="borrow.study_major">
                  <option selected disabled>{{ $t('fields.studyMajor') }}</option>
                  <option v-for="(major, key) in majors" :key="key" :value="major.value">{{ major.label }}</option>
                </select>
                <template v-if="borrow.study_major === 'other'">
                  <div class="margin-bottom"></div>
                  <input type="text"
                         :disabled="disabled"
                         class="form-control"
                         :placeholder="$t('label.other')"
                         v-model="borrow.study_major_other"/>
                </template>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('study_major')">
                  {{  validations['study_major'][0] }}
                </span>
              </div>
            </div>
            <div class="form-group row">
              <div
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('source_of_information') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.howDidYouHearAboutUs?') }}</label>
                <select v-model="borrow.source_of_information"
                        :disabled="disabled"
                        class="form-control">
                  <option v-for="(source, key) in sourceInformation"
                          :placeholder="$t('fields.howDidYouHearAboutUs?')"
                          :value="source.value">{{ source.label }}
                  </option>
                </select>
                <template v-if="borrow.source_of_information === 'other'">
                  <div class="margin-bottom"></div>
                  <input type="text"
                         :disabled="disabled"
                         v-model="borrow.source_of_information_other"
                         :placeholder="$t('fields.howDidYouHearAboutUs?')"
                         class="form-control"/>
                </template>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('source_of_information')">
                  {{  validations['source_of_information'][0] }}
                </span>
              </div>
              <div class="col-md-6 form-group">
                <label>{{ $t('fields.membership') }}</label>
                <select class="form-control"
                        :disabled="disabled"
                        v-model="borrow.membership">
                  <option value="null" selected disabled>{{ $t('string.chooseMembership') }}</option>
                  <template v-if="memberships.length">
                    <option v-for="(item, key) in memberships"
                            :key="key"
                            :value="item">{{ item.name_en }}
                    </option>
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
                <select class="form-control"
                        :disabled="disabled"
                        v-model="borrow.occupation">
                  <option selected disabled>{{ $t('fields.occupation') }}</option>
                  <option v-for="(occupation, key) in occupations"
                          :key="key"
                          :value="occupation.value">{{ occupation.label }}
                  </option>
                </select>
                <template v-if="borrow.occupation === 'other'">
                  <div class="margin-bottom"></div>
                  <input type="text"
                         :disabled="disabled"
                         class="form-control"
                         :placeholder="$t('label.other')"
                         v-model="borrow.occupation_other"/>
                </template>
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
                <select v-model="borrow.gross_monthly_income"
                        :disabled="disabled"
                        class="form-control">
                  <option v-for="(income, key) in grossMonthlyIncomes"
                          :key="key"
                          :value="income.value">{{ income.label }}
                  </option>
                </select>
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
                :class="'col-md-6 form-group ' + (validations !== null && validations.hasOwnProperty('company_type') ? 'has-error' : '')">
                <label class="required">{{ $t('fields.companyType') }}</label>
                <select class="form-control"
                        :disabled="disabled"
                        v-model="borrow.company_type">
                  <option selected disabled>{{ $t('fields.companyType') }}</option>
                  <option v-for="(companyType, key) in companyTypes"
                          :key="key"
                          :value="companyType.value">
                    {{ companyType.label }}
                  </option>
                </select>
                <template v-if="borrow.company_type === 'other'">
                  <div class="margin-bottom"></div>
                  <input type="text"
                         :disabled="disabled"
                         class="form-control"
                         v-model="borrow.company_type_other"
                         :placeholder="$t('label.other')"/>
                </template>
                <span class="label-error"
                      v-if="validations !== null && validations.hasOwnProperty('company_type')">
                  {{  validations['company_type'][0] }}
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
                <select class="form-control"
                        :disabled="disabled"
                        v-model="borrow.relative_type">
                  <option v-for="(relative, key) in relatives" :value="relative.value">{{ relative.label}}</option>
                </select>
                <template v-if="borrow.relative_type === 'other'">
                  <div class="margin-bottom"></div>
                  <input type="text"
                         :disabled="disabled"
                         class="form-control"
                         :placeholder="$t('label.relativeType')"
                         v-model="borrow.relative_type_other"/>
                </template>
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
                <label class="required">{{ $t('fields.bankAccountNumber') }}</label>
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
                <label class="required">{{ $t('fields.bankName') }}</label>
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
                <label class="required">{{ $t('fields.facebookName') }}</label>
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
                <label class="required">{{ $t('fields.facebookLink') }}</label>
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
    import {mapState} from 'vuex'
    import UploadPhoto from "../includes/UploadPhoto"
    import UploadNationalIdCard from "../includes/UploadNationalIdCard"
    import option from '../includes/options'

    export default {
        name: 'BorrowerForm',
        components: {UploadNationalIdCard, UploadPhoto},
        mixins: [option],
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
                memberships: [],
                loan: null,
            }
        },
        computed: {
            ...mapState({
                provinces: state => state.location.provinces,
                districts: state => state.location.districts,
                communes: state => state.location.communes,
            }),
        },
        watch: {
            '$i18n.locale'() {
                this.genders = [
                    {label: this.$t('gender.male'), value: 'Male'},
                    {label: this.$t('gender.female'), value: 'Female'},
                ]
            },
            'borrow.province'() {
                this.getProvinces()
            }
        },
        methods: {
            getBorrow() {
                this.$isLoading(true)
                this.$axios.post(process.env.VUE_APP_API + '/api/v1/borrows/get-borrow', {
                    id: this.$route.params.id
                }).then((response) => {
                    if (response.data.code === 1) {
                        this.borrow = response.data.data
                        if (this.borrow.loans.length > 0) {
                            this.loan = this.borrow.loans[0]
                        } else {
                            this.loan = null
                        }
                        if (this.borrow !== null) {
                            // how_long_have_been_living_there
                            let lived = this.livings.find((item) => {
                                return item.value === this.borrow.how_long_have_been_living_there
                            })
                            if (lived === undefined) {
                                this.borrow.lived_other = this.borrow.how_long_have_been_living_there
                                this.borrow.how_long_have_been_living_there = 'other'
                            }

                            // occupation
                            let occupation = this.livings.find((item) => {
                                return item.value === this.borrow.occupation
                            })
                            if (occupation === undefined) {
                                this.borrow.occupation_other = this.borrow.occupation
                                this.borrow.occupation = 'other'
                            }

                            // source information
                            let sourceInfo = this.sourceInformation.find((item) => {
                                return item.value === this.borrow.source_of_information
                            })
                            if (sourceInfo === undefined) {
                                this.borrow.source_of_information_other = this.borrow.source_of_information
                                this.borrow.source_of_information = 'other'
                            }

                            // study_major
                            let study_major = this.majors.find((item) => {
                                return item.value === this.borrow.study_major
                            })
                            if (study_major === undefined) {
                                this.borrow.study_major_other = this.borrow.study_major
                                this.borrow.study_major = 'other'
                            }

                            // study_major
                            let relative_type = this.relatives.find((item) => {
                                return item.value === this.borrow.relative_type
                            })
                            if (relative_type === undefined) {
                                this.borrow.relative_type_other = this.borrow.relative_type
                                this.borrow.relative_type = 'other'
                            }

                            // study_major
                            let company_type = this.companyTypes.find((item) => {
                                return item.value === this.borrow.company_type
                            })
                            if (company_type === undefined) {
                                this.borrow.company_type_other = this.borrow.company_type
                                this.borrow.company_type = 'other'
                            }
                        }
                    }
                }).finally((response) => {
                    this.$isLoading(false)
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
                    title: 'Update Borrow Info',
                    text: 'Do you really want to update borrow information?',
                    type: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#3085d6',
                    cancelButtonColor: '#d33',
                    confirmButtonText: `Yes, I want it!`
                }).then((result) => {
                    if (result.value) {
                        self.$isLoading(true)

                        // loan
                        if (this.loan !== null) {
                            if (this.loan.purpose_loan) {
                                this.borrow.loan_type = this.loan.purpose_loan
                            }
                            this.borrow.loan_uuid = this.loan.uuid
                            this.borrow.amount = this.loan.amount
                            this.borrow.type = this.loan.loan_type
                            this.borrow.duration = this.loan.duration
                        }

                        // how_long_have_been_living_there
                        if (this.borrow.how_long_have_been_living_there === 'other') {
                            this.borrow.how_long_have_been_living_there = this.borrow.lived_other
                        }

                        // occupation
                        if (this.borrow.occupation === 'other') {
                            this.borrow.occupation = this.borrow.occupation_other
                        }

                        // source_of_information
                        if (this.borrow.source_of_information === 'other') {
                            this.borrow.source_of_information = this.borrow.source_of_information_other
                        }

                        // study_major
                        if (this.borrow.study_major === 'other') {
                            this.borrow.study_major = this.borrow.study_major_other
                        }

                        // relative_type
                        if (this.borrow.relative_type === 'other') {
                            this.borrow.relative_type = this.borrow.relative_type_other
                        }

                        // relative_type
                        if (this.borrow.company_type === 'other') {
                            this.borrow.company_type = this.borrow.company_type_other
                        }

                        self.$axios.post(process.env.VUE_APP_API + '/api/v1/borrows/update', self.borrow)
                            .then((response) => {
                                self.$isLoading(false)
                                if (response.data.code === 1) {
                                    self.$toastr('success', 'The applicant form is updated successfully', 'Update Applicant Form')
                                    self.$router.back()
                                }
                                if (response.data.code === 0) {
                                    if (response.data.message.length > 0) {
                                        let messages = response.data.message
                                        let html = '<ul>';
                                        messages.forEach((message) => {
                                            html += '<li>' + message + '</li>'
                                        })
                                        html += '</ul>'
                                        self.$toastr('warning', html, 'Loandisk Integration')
                                    } else {
                                        self.validations = response.data.message
                                        self.$swal('Verify required fields', 'Please fill all fields are required', 'warning')
                                    }
                                }
                            })
                            .finally((response) => {
                                this.$isLoading(false)
                            })
                    }
                })
            },
            getProvinces() {
                this.$axios.get(`https://geo-service.asoradev.com/api/v1/region/options?api_key=ThIsIsKeYfOrCaShHeRo&level=1&selects=name_km,name_latin,code`).then((response) => {
                    this.$store.commit('location/setProvincesOption', response.data.data)
                    let province = this.provinces.find((item) => {
                        return item.name_latin === this.borrow.province || item.name_km === this.borrow.province
                    })
                    if (province === undefined) {
                        this.borrow.province = this.province[0].name_latin
                        this.$store.commit('location/setProvince', this.provinces[0])
                    } else {
                        this.borrow.province = province.name_latin
                        this.$store.commit('location/setProvince', province)
                    }
                }).finally((response) => {
                    this.getDistricts();
                })
            },
            getDistricts() {
                let province = this.$store.state.location.province
                if (province === null) {
                    return 0
                }
                this.$axios.get(`https://geo-service.asoradev.com/api/v1/region/options?api_key=ThIsIsKeYfOrCaShHeRo&code=${province.code}&selects=name_km,name_latin,code`).then((response) => {
                    this.$store.commit('location/setDistrictsOption', response.data.data)
                    let district = this.districts.find((item) => {
                        return item.name_latin === this.borrow.district || item.name_km === this.borrow.district
                    })
                    if (district === undefined) {
                        this.$store.commit('location/setDistrict', this.districts[0])
                        this.borrow.distirct = this.districts[0].name_latin
                    } else {
                        this.borrow.district = district.name_latin
                        this.$store.commit('location/setDistrict', district)
                    }
                }).finally((response) => {
                    this.getCommunes()
                })
            },
            getCommunes() {
                let district = this.$store.state.location.district
                if (district === null) {
                    return 0
                }
                this.$axios.get(`https://geo-service.asoradev.com/api/v1/region/options?api_key=ThIsIsKeYfOrCaShHeRo&code=${district.code}&selects=name_km,name_latin,code`).then((response) => {
                    this.$store.commit('location/setCommunesOption', response.data.data)
                    let commune = this.communes.find((item) => {
                        return item.name_latin === this.borrow.commune || item.name_km === this.borrow.commune
                    })
                    if (commune === undefined) {
                        this.$store.commit('location/setCommune', this.communes[0])
                        this.borrow.commue = this.communes[0].name_latin
                    } else {
                        this.$store.commit('location/setCommune', commune)
                        this.borrow.commune = commune.name_latin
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
