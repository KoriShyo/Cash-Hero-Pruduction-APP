<template>
  <div
    class="row"
    v-if="borrow"
  >
    <div class="col-md-3">
      <div class="row">
        <div class="col-md-12">
          <upload-photo :borrow="borrow" />
        </div>
        <div class="col-md-12">
          <upload-national-id-card :borrow="borrow" />
        </div>
      </div>
    </div>
    <div class="col-md-9">
      <!--client edit-->
      <div
        class="box box-primary"
        v-if="isClientForm"
      >
        <div class="box-header with-border">
          <h3 class="box-title">
            {{ $t('string.loanType') }}
          </h3>
        </div>
        <div class="box-body">
          <div class="row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['loan_type']}"
            >
              <label class="required">{{ $t('fields.loanType') }}</label>
              <div class="input-group">
                <select
                  class="form-control"
                  :disabled="true"
                  v-model="borrow.type"
                >
                  <option value="Payday">
                    {{ $t('label.payday') }}
                  </option>
                  <option value="Personal">
                    {{ $t('label.personal') }}
                  </option>
                  <option value="Purchasing">
                    {{ $t('label.installment') }}
                  </option>
                  <option value="Pawn">
                    {{ $t('label.pawn') }}
                  </option>
                </select>
                <span
                  class="input-group-addon cursor-pointer"
                  data-toggle="modal"
                  @click="changeBorrowType"
                  data-target="#changeBorrowType"
                >{{ $t('button.change') }}</span>
              </div>
              <template v-if="validations['loan_type']">
                <span class="label-error">
                  {{ validations['loan_type'][0] }}
                </span>
              </template>
            </div>
            <template v-if="!loan">
              <div
                class="col-md-6 form-group"
                :class="{'has-error' : validations['loan_type']}"
              >
                <label class="required">{{ $t('fields.loanPurpose') }}</label>
                <select
                  class="form-control"
                  :disabled="disabledInputLoanSection"
                  v-model="borrow.loan_type"
                >
                  <template v-if="loanTypes && Array.isArray(loanTypes) && loanTypes.length > 0">
                    <optgroup
                      :label="loanType.name"
                      :key="loanTypeIndex"
                      v-for="(loanType, loanTypeIndex) in loanTypes"
                    >
                      <template v-for="(cLoanType, cIndex) in loanType.children">
                        <option
                          :value="cLoanType"
                          :key="cIndex"
                        >
                          {{ cLoanType.name }}
                        </option>
                      </template>
                    </optgroup>
                  </template>
                </select>
                <span
                  class="label-error"
                  v-if="validations['loan_type']"
                >
                  {{ validations['loan_type'][0] }}
                </span>
              </div>
            </template>
          </div>
        </div>
      </div>

      <!--loan information-->
      <div
        class="box box-primary"
        v-if="loan"
      >
        <div class="box-header with-border">
          <h3 class="box-title">
            {{ $t('labels.loanInformation') }}
          </h3>
        </div>
        <div class="box-body">
          <div class="form-group row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['amount']}"
            >
              <label class="required">{{ $t('fields.amount') }}</label>
              <input
                type="number"
                :disabled="disabledInputLoanSection"
                v-model="loan.amount"
                :placeholder="$t('fields.amount')"
                class="form-control"
              >
              <span
                class="label-error"
                v-if="validations['amount']"
              >
                {{ validations['amount'][0] }}
              </span>
            </div>
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['duration']}"
            >
              <label class="required">{{ $t('fields.duration') }}</label>
              <input
                type="number"
                :disabled="disabledInputLoanSection"
                v-model="loan.duration"
                :placeholder="$t('fields.duration')"
                class="form-control"
              >
              <span
                class="label-error"
                v-if="validations['duration']"
              >
                {{ validations['duration'][0] }}
              </span>
            </div>
          </div>
          <div class="form-group row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['type']}"
            >
              <label class="required">{{ $t('fields.loanType') }}</label>
              <div class="input-group">
                <select
                  class="form-control"
                  :disabled="true"
                  v-model="loan.loan_type"
                >
                  <option value="Payday">
                    {{ $t('label.payday') }}
                  </option>
                  <option value="Personal">
                    {{ $t('label.personal') }}
                  </option>
                  <option value="Purchasing">
                    {{ $t('label.installment') }}
                  </option>
                  <option value="Pawn">
                    {{ $t('label.pawn') }}
                  </option>
                </select>
                <span
                  class="input-group-addon cursor-pointer"
                  data-toggle="modal"
                  @click="changeBorrowType"
                  data-target="#changeBorrowType"
                >{{ $t('button.change') }}</span>
              </div>
              <span
                class="label-error"
                v-if="validations['type']"
              >
                {{ validations['type'][0] }}
              </span>
            </div>
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['loan_type']}"
            >
              <label class="required">{{ $t('fields.loanPurpose') }}</label>
              <select
                class="form-control"
                :disabled="disabledInputLoanSection"
                v-model="loan.purpose_loan"
              >
                <template v-if="loanTypes && Array.isArray(loanTypes) && loanTypes.length > 0">
                  <optgroup
                    :label="loanType.name"
                    :key="loanTypeIndex"
                    v-for="(loanType, loanTypeIndex) in loanTypes"
                  >
                    <template v-for="(cLoanType, cIndex) in loanType.children">
                      <option
                        :value="cLoanType"
                        :key="cIndex"
                      >
                        {{ cLoanType.name }}
                      </option>
                    </template>
                  </optgroup>
                </template>
              </select>
              <span
                class="label-error"
                v-if="validations['loan_type']"
              >
                {{ validations['loan_type'][0] }}
              </span>
            </div>
          </div>
        </div>
      </div>
      <!--borrower information-->
      <div class="box box-primary">
        <div class="box-header with-border">
          <h3 class="box-title">
            {{ $t('labels.borrowerInformation') }}
          </h3>
        </div>
        <div class="box-body">
          <div class="form-group row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['name']}"
            >
              <label
                class="required"
                for="firstName"
              >{{ $t('fields.firstName') }}</label>
              <input
                type="text"
                id="firstName"
                :disabled="disabled"
                v-model="borrow.name"
                :placeholder="$t('fields.firstName')"
                class="form-control"
              >
              <span
                class="label-error"
                v-if="validations['name']"
              >
                {{ validations['name'][0] }}
              </span>
            </div>
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['last_name']}"
            >
              <label
                class="required"
                for="lastName"
              >{{ $t('fields.lastName') }}</label>
              <input
                type="text"
                id="lastName"
                v-model="borrow.last_name"
                :disabled="disabled"
                :placeholder="$t('fields.lastName')"
                class="form-control"
              >
              <span
                class="label-error"
                v-if="validations['last_name']"
              >
                {{ validations['last_name'][0] }}
              </span>
            </div>
          </div>
          <div class="form-group row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['phone']}"
            >
              <label
                class="required"
                for="phone"
              >{{ $t('fields.phone') }}</label>
              <input
                type="text"
                id="phone"
                :disabled="disabled"
                v-model="borrow.phone"
                :placeholder="$t('fields.phone')"
                class="form-control"
              >
              <span
                class="label-error"
                v-if="validations['phone']"
              >
                {{ validations['phone'][0] }}
              </span>
            </div>
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['email']}"
            >
              <label
                class="required"
                for="email"
              >{{ $t('fields.email') }}</label>
              <input
                type="text"
                id="email"
                :disabled="disabled"
                v-model="borrow.email"
                :placeholder="$t('fields.email')"
                class="form-control"
              >
              <span
                class="label-error"
                v-if="validations['email']"
              >
                {{ validations['email'][0] }}
              </span>
            </div>
          </div>
          <div class="form-group row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['national_id_number']}"
            >
              <label
                class="required"
                for="national_id_number"
              >{{ $t('fields.nationalIdNumber') }}</label>
              <input
                type="text"
                id="national_id_number"
                :disabled="disabled"
                v-model="borrow.national_id_number"
                :placeholder="$t('fields.nationalIdNumber')"
                class="form-control"
              >
              <span
                class="label-error"
                v-if="validations['national_id_number']"
              >
                {{ validations['national_id_number'][0] }}
              </span>
            </div>
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['date_of_birth']}"
            >
              <label
                class="required"
                for="date_of_birth"
              >{{ $t('fields.dateOfBirth') }}</label>
              <input
                type="text"
                id="date_of_birth"
                :disabled="disabled"
                v-model="borrow.date_of_birth"
                :placeholder="$t('string.dateOfBirth')"
                class="form-control"
              >
              <span
                class="label-error"
                v-if="validations['date_of_birth']"
              >
                {{ validations['date_of_birth'][0] }}
              </span>
            </div>
          </div>
          <div class="form-group row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['gender']}"
            >
              <label
                class="required"
                for="gender"
              >{{ $t('fields.gender') }}</label>
              <select
                class="form-control"
                :disabled="disabled"
                id="gender"
                v-model="borrow.gender"
              >
                <option
                  v-for="(gender, key) in genders"
                  :key="key"
                  :value="gender.value"
                >
                  {{ gender.label }}
                </option>
              </select>
              <span
                class="label-error"
                v-if="validations['gender']"
              >
                {{ validations['gender'][0] }}
              </span>
            </div>
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['marital_status']}"
            >
              <label
                class="required"
                for="marital_status"
              >{{ $t('fields.maritalStatus') }}</label>
              <select
                class="form-control"
                :disabled="disabled"
                id="marital_status"
                v-model="borrow.marital_status"
              >
                <option
                  v-for="(marital_status, key) in maritalStatuses"
                  :key="key"
                  :value="marital_status.value"
                >
                  {{ marital_status.label }}
                </option>
              </select>
              <span
                class="label-error"
                v-if="validations['marital_status']"
              >
                {{ validations['marital_status'][0] }}
              </span>
            </div>
          </div>
          <div class="form-group row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['home_number']}"
            >
              <label
                class=""
                for="home_number"
              >{{ $t('fields.homeNumber') }}</label>
              <input
                class="form-control"
                :disabled="disabled"
                id="home_number"
                v-model="borrow.home_number"
                :placeholder="$t('fields.homeNumber')"
              >
              <span
                class="label-error"
                v-if="validations['home_number']"
              >
                {{ validations['home_number'][0] }}
              </span>
            </div>
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['street_number']}"
            >
              <label
                class=""
                for="street_number"
              >{{ $t('fields.streetNumber') }}</label>
              <input
                class="form-control"
                :disabled="disabled"
                id="street_number"
                v-model="borrow.street_number"
                :placeholder="$t('fields.streetNumber')"
              >
              <span
                class="label-error"
                v-if="validations['street_number']"
              >
                {{ validations['street_number'][0] }}
              </span>
            </div>
          </div>
          <div class="form-group row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['province']}"
            >
              <label
                class="required"
                for="province"
              >{{ $t('fields.province') }}</label>
              <template v-if="$i18n.locale === 'km'">
                <select
                  class="form-control"
                  :disabled="disabled"
                  id="province"
                  @change="getProvinces"
                  v-model="borrow.province"
                >
                  <option
                    v-for="(province, key) in provinces"
                    :key="key"
                    :value="province.name_latin"
                  >
                    {{ province.name_km }}
                  </option>
                </select>
              </template>
              <template v-else>
                <select
                  class="form-control"
                  id="province_1"
                  :disabled="disabled"
                  @change="getProvinces"
                  v-model="borrow.province"
                >
                  <option
                    v-for="(province, key) in provinces"
                    :key="key"
                    :value="province.name_latin"
                  >
                    {{ province.name_latin }}
                  </option>
                </select>
              </template>
              <span
                class="label-error"
                v-if="validations['province']"
              >
                {{ validations['province'][0] }}
              </span>
            </div>
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['district']}"
            >
              <label
                class="required"
                for="district"
              >{{ $t('fields.district') }}</label>
              <template v-if="$i18n.locale === 'km'">
                <select
                  class="form-control"
                  :disabled="disabled"
                  id="district"
                  @change="getCommunes"
                  v-model="borrow.district"
                >
                  <option
                    v-for="(district, key) in districts"
                    :key="key"
                    :value="district.name_latin"
                  >
                    {{ district.name_km }}
                  </option>
                </select>
              </template>
              <template v-else>
                <select
                  class="form-control"
                  :disabled="disabled"
                  @change="getCommunes"
                  v-model="borrow.district"
                >
                  <option
                    v-for="(district, key) in districts"
                    :key="key"
                    :value="district.name_latin"
                  >
                    {{ district.name_latin }}
                  </option>
                </select>
              </template>
              <span
                class="label-error"
                v-if="validations['district']"
              >
                {{ validations['district'][0] }}
              </span>
            </div>
          </div>
          <div class="form-group row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['commune']}"
            >
              <label
                class="required"
                for="commune"
              >{{ $t('fields.commune') }}</label>
              <template v-if="$i18n.locale === 'km'">
                <select
                  class="form-control"
                  :disabled="disabled"
                  id="commune"
                  v-model="borrow.commune"
                >
                  <option
                    v-for="(commune, key) in communes"
                    :key="key"
                    :value="commune.name_latin"
                  >
                    {{ commune.name_km }}
                  </option>
                </select>
              </template>
              <template v-else>
                <select
                  class="form-control"
                  :disabled="disabled"
                  v-model="borrow.commune"
                >
                  <option
                    v-for="(commune, key) in communes"
                    :key="key"
                    :value="commune.name_latin"
                  >
                    {{ commune.name_latin }}
                  </option>
                </select>
              </template>
              <span
                class="label-error"
                v-if="validations['commune']"
              >
                {{ validations['commune'][0] }}
              </span>
            </div>
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['how_long_have_been_living_there']}"
            >
              <label
                class="required"
                for="how_long_have_been_living_there"
              >{{ $t('fields.howLongHaveBeenLivingThere') }}?</label>
              <select
                class="form-control"
                id="how_long_have_been_living_there"
                :disabled="disabled"
                v-model="borrow.how_long_have_been_living_there"
              >
                <option
                  selected
                  disabled
                >
                  {{ $t('fields.howLongHaveBeenLivingThere') }}
                </option>
                <option
                  v-for="(living, key) in livings"
                  :key="key"
                  :value="living.value"
                >
                  {{ living.label }}
                </option>
              </select>
              <span
                class="label-error"
                v-if="validations['how_long_have_been_living_there']"
              >
                {{ validations['how_long_have_been_living_there'][0] }}
              </span>
            </div>
          </div>
          <div class="form-group row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['borrow_education']}"
            >
              <label
                class="required"
                for="borrow_education"
              >{{ $t('fields.borrowEducation') }}</label>
              <select
                class="form-control"
                id="borrow_education"
                :disabled="disabled"
                v-model="borrow.borrow_education"
              >
                <template v-if="educations && Array.isArray(educations) && educations.length > 0">
                  <option
                    :value="education"
                    :key="eIndex"
                    v-for="(education, eIndex) in educations"
                  >
                    {{ education.name }}
                  </option>
                </template>
              </select>
              <span
                class="label-error"
                v-if="validations['borrow_education']"
              >
                {{ validations['borrow_education'][0] }}
              </span>
            </div>
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['school_name']}"
            >
              <label
                class=""
                for="school_name"
              >{{ $t('fields.schoolName') }}</label>
              <input
                type="text"
                id="school_name"
                :disabled="disabled"
                v-model="borrow.school_name"
                :placeholder="$t('fields.schoolName')"
                class="form-control"
              >
              <span
                class="label-error"
                v-if="validations['school_name']"
              >
                {{ validations['school_name'][0] }}
              </span>
            </div>
          </div>
          <div class="form-group row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['graduate_year']}"
            >
              <label
                class="required"
                for="graduate_year"
              >{{ $t('fields.graduateYear') }}</label>
              <select
                class="form-control"
                id="graduate_year"
                :disabled="disabled"
                v-model="borrow.graduate_year"
              >
                <option
                  selected
                  disabled
                >
                  {{ $t('fields.graduateYear') }}
                </option>
                <option
                  v-for="(year, key) in graduateYears"
                  :key="key"
                  :value="year"
                >
                  {{ year }}
                </option>
              </select>
              <span
                class="label-error"
                v-if="validations['graduate_year']"
              >
                {{ validations['graduate_year'][0] }}
              </span>
            </div>
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['study_major']}"
            >
              <label
                class=""
                for="study_major"
              >{{ $t('fields.studyMajor') }}</label>
              <select
                class="form-control"
                id="study_major"
                :disabled="disabled"
                v-model="borrow.study_major"
              >
                <option
                  selected
                  disabled
                >
                  {{ $t('fields.studyMajor') }}
                </option>
                <option
                  v-for="(major, key) in majors"
                  :key="key"
                  :value="major.value"
                >
                  {{ major.label }}
                </option>
              </select>
              <template v-if="borrow.study_major === 'other'">
                <div class="margin-bottom" />
                <input
                  type="text"
                  :disabled="disabled"
                  class="form-control"
                  :placeholder="$t('label.other')"
                  v-model="borrow.study_major_other"
                >
              </template>
              <span
                class="label-error"
                v-if="validations['study_major']"
              >
                {{ validations['study_major'][0] }}
              </span>
            </div>
          </div>
          <div class="form-group row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['source_of_information']}"
            >
              <label
                class="required"
                for="howDidYouHearAboutUs"
              >{{ $t('fields.howDidYouHearAboutUs?') }}</label>
              <select
                v-model="borrow.source_of_information"
                id="howDidYouHearAboutUs"
                :disabled="disabled"
                class="form-control"
              >
                <option
                  v-for="(source, key) in sourceInformation"
                  :key="key"
                  :placeholder="$t('fields.howDidYouHearAboutUs?')"
                  :value="source.value"
                >
                  {{ source.label }}
                </option>
              </select>
              <template v-if="borrow.source_of_information === 'other'">
                <div class="margin-bottom" />
                <input
                  type="text"
                  :disabled="disabled"
                  v-model="borrow.source_of_information_other"
                  :placeholder="$t('fields.howDidYouHearAboutUs?')"
                  class="form-control"
                >
              </template>
              <span
                class="label-error"
                v-if="validations['source_of_information']"
              >
                {{ validations['source_of_information'][0] }}
              </span>
            </div>
            <div class="col-md-6 form-group">
              <label for="membership">{{ $t('fields.membership') }}</label>
              <select
                class="form-control"
                :disabled="disabled"
                id="membership"
                v-model="borrow.membership"
              >
                <option
                  value="null"
                  selected
                  disabled
                >
                  {{ $t('string.chooseMembership') }}
                </option>
                <template v-if="memberships.length">
                  <option
                    v-for="(item, key) in memberships"
                    :key="key"
                    :value="item"
                  >
                    {{ item.name_en }}
                  </option>
                </template>
              </select>
            </div>
          </div>
          <div class="row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['borrower_status']}"
            >
              <label
                for="borrower_status"
                class="required"
              >{{ $t('fields.borrower_status') }}</label>
              <select
                class="form-control"
                :disabled="disabled"
                id="borrower_status"
                v-model="borrow.borrower_status"
              >
                <option
                  value="null"
                  selected
                  disabled
                >
                  {{ $t('string.chooseBorrowerStatus') }}
                </option>
                <template v-if="borrowerStatuses.length">
                  <option
                    v-for="(item, key) in borrowerStatuses"
                    :key="key"
                    :value="item.value"
                  >
                    {{ item['name_' + $i18n.locale] }}
                  </option>
                </template>
              </select>
              <span
                class="label-error"
                v-if="validations['borrower_status']"
              >
                {{ validations['borrower_status'][0] }}
              </span>
            </div>

            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['home_type']}"
            >
              <label
                for="borrower_status"
                class="required"
              >{{ $t('fields.label.home_type') }}</label>
              <select
                class="form-control"
                :disabled="disabled"
                id="borrower_status"
                v-model="borrow.home_type"
              >
                <option
                  value="null"
                  selected
                  disabled
                >
                  {{ $t('fields.pla.choose_a_home_type') }}
                </option>
                <template v-if="homeTypes && Array.isArray(homeTypes) && homeTypes.length > 0">
                  <option
                    v-for="(homeType, key) in homeTypes"
                    :key="key"
                    :value="homeType.value"
                  >
                    {{ homeType['name_' + $i18n.locale] }}
                  </option>
                </template>
              </select>
              <span
                class="label-error"
                v-if="validations['home_type']"
              >
                {{ validations['home_type'][0] }}
              </span>
            </div>
          </div>
        </div>
      </div>
      <!--employee information-->
      <div class="box box-primary">
        <div class="box-header with-border">
          <h3 class="box-title">
            {{ $t('labels.employeeInformation') }}
          </h3>
        </div>
        <div class="box-body">
          <div class="form-group row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['occupation']}"
            >
              <label
                class="required"
                for="occupation"
              >{{ $t('fields.occupation') }}</label>
              <select
                class="form-control"
                id="occupation"
                :disabled="disabled"
                v-model="borrow.occupation"
              >
                <option
                  selected
                  disabled
                >
                  {{ $t('fields.occupation') }}
                </option>
                <option
                  v-for="(occupation, key) in occupations"
                  :key="key"
                  :value="occupation.value"
                >
                  {{ occupation.label }}
                </option>
              </select>
              <template v-if="borrow.occupation === 'other'">
                <div class="margin-bottom" />
                <input
                  type="text"
                  :disabled="disabled"
                  class="form-control"
                  :placeholder="$t('label.other')"
                  v-model="borrow.occupation_other"
                >
              </template>
              <span
                class="label-error"
                v-if="validations['occupation']"
              >
                {{ validations['occupation'][0] }}
              </span>
            </div>
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['company_name']}"
            >
              <label
                class="required"
                for="companyName"
              >{{ $t('fields.companyName') }}</label>
              <input
                type="text"
                :disabled="disabled"
                id="companyName"
                v-model="borrow.company_name"
                :placeholder="$t('fields.companyName')"
                class="form-control"
              >
              <span
                class="label-error"
                v-if="validations['company_name']"
              >
                {{ validations['company_name'][0] }}
              </span>
            </div>
          </div>
          <div class="form-group row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['gross_monthly_income']}"
            >
              <label
                class="required"
                for="grossMonthlyIncome"
              >{{ $t('fields.grossMonthlyIncome') }}</label>
              <select
                v-model="borrow.gross_monthly_income"
                :disabled="disabled"
                id="grossMonthlyIncome"
                class="form-control"
              >
                <option
                  v-for="(income, key) in grossMonthlyIncomes"
                  :key="key"
                  :value="income.value"
                >
                  {{ income.label }}
                </option>
              </select>
              <span
                class="label-error"
                v-if="validations['gross_monthly_income']"
              >
                {{ validations['gross_monthly_income'][0] }}
              </span>
            </div>
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['company_contact_name']}"
            >
              <label
                class="required"
                for="companyContactName"
              >{{ $t('fields.companyContactName') }}</label>
              <input
                type="text"
                :disabled="disabled"
                id="companyContactName"
                v-model="borrow.company_contact_name"
                :placeholder="$t('fields.companyContactName')"
                class="form-control"
              >
              <span
                class="label-error"
                v-if="validations['company_contact_name']"
              >
                {{ validations['company_contact_name'][0] }}
              </span>
            </div>
          </div>
          <div class="form-group row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['company_contact_phone']}"
            >
              <label
                class="required"
                for="companyContactPhone"
              >{{ $t('fields.companyContactPhone') }}</label>
              <input
                type="text"
                :disabled="disabled"
                id="companyContactPhone"
                v-model="borrow.company_contact_phone"
                :placeholder="$t('fields.companyContactPhone')"
                class="form-control"
              >
              <span
                class="label-error"
                v-if="validations['company_contact_phone']"
              >
                {{ validations['company_contact_phone'][0] }}
              </span>
            </div>
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['company_type']}"
            >
              <label
                class="required"
                for="companyType"
              >{{ $t('fields.companyType') }}</label>
              <select
                class="form-control"
                :disabled="disabled"
                id="companyType"
                v-model="borrow.company_type"
              >
                <option
                  selected
                  disabled
                >
                  {{ $t('fields.companyType') }}
                </option>
                <option
                  v-for="(companyType, key) in companyTypes"
                  :key="key"
                  :value="companyType.value"
                >
                  {{ companyType.label }}
                </option>
              </select>
              <template v-if="borrow.company_type === 'other'">
                <div class="margin-bottom" />
                <input
                  type="text"
                  :disabled="disabled"
                  class="form-control"
                  v-model="borrow.company_type_other"
                  :placeholder="$t('label.other')"
                >
              </template>
              <span
                class="label-error"
                v-if="validations['company_type']"
              >
                {{ validations['company_type'][0] }}
              </span>
            </div>
          </div>
        </div>
      </div>
      <!--relative information-->
      <div class="box box-primary">
        <div class="box-header with-border">
          <h3 class="box-title">
            {{ $t('labels.relativeInformation') }}
          </h3>
        </div>
        <div class="box-body">
          <div class="form-group row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['relative_name']}"
            >
              <label
                class="required"
                for="relativeName"
              >{{ $t('fields.relativeName') }}</label>
              <input
                type="text"
                :disabled="disabled"
                id="relativeName"
                v-model="borrow.relative_name"
                :placeholder="$t('fields.relativeName')"
                class="form-control"
              >
              <span
                class="label-error"
                v-if="validations['relative_name']"
              >
                {{ validations['relative_name'][0] }}
              </span>
            </div>
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['relative_contact_phone']}"
            >
              <label
                class="required"
                for="relativeContactPhone"
              >{{ $t('fields.relativeContactPhone') }}</label>
              <input
                type="text"
                id="relativeContactPhone"
                :disabled="disabled"
                v-model="borrow.relative_contact_phone"
                :placeholder="$t('fields.relativeContactPhone')"
                class="form-control"
              >
              <span
                class="label-error"
                v-if="validations['relative_contact_phone']"
              >
                {{ validations['relative_contact_phone'][0] }}
              </span>
            </div>
          </div>
          <div class="form-group row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error': validations['relative_type']}"
            >
              <label
                class="required"
                for="relativeType"
              >{{ $t('fields.relativeType') }}</label>
              <select
                class="form-control"
                id="relativeType"
                :disabled="disabled"
                v-model="borrow.relative_type"
              >
                <option
                  v-for="(relative, relative_key) in relatives"
                  :key="relative_key"
                  :value="relative.value"
                >
                  {{ relative.label }}
                </option>
              </select>
              <template v-if="borrow.relative_type === 'other'">
                <div class="margin-bottom" />
                <input
                  type="text"
                  :disabled="disabled"
                  class="form-control"
                  :placeholder="$t('label.relativeType')"
                  v-model="borrow.relative_type_other"
                >
              </template>
              <span
                class="label-error"
                v-if="validations['relative_type']"
              >
                {{ validations['relative_type'][0] }}
              </span>
            </div>
          </div>
        </div>
      </div>
      <!--bank information-->
      <div class="box box-primary">
        <div class="box-header with-border">
          <h3 class="box-title">
            {{ $t('labels.bankInformation') }}
          </h3>
        </div>
        <div class="box-body">
          <div class="form-group row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['bank_account_number']}"
            >
              <label
                class="required"
                for="bankAccountNumber"
              >{{ $t('fields.bankAccountNumber') }}</label>
              <input
                type="text"
                :disabled="disabled"
                id="bankAccountNumber"
                v-model="borrow.bank_account_number"
                :placeholder="$t('fields.bankAccountNumber')"
                class="form-control"
              >
              <span
                class="label-error"
                v-if="validations['bank_account_number']"
              >
                {{ validations['bank_account_number'][0] }}
              </span>
            </div>
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['bank_name']}"
            >
              <label
                class="required"
                for="bankName"
              >{{ $t('fields.bankName') }}</label>
              <input
                type="text"
                id="bankName"
                :disabled="disabled"
                v-model="borrow.bank_name"
                :placeholder="$t('fields.bankName')"
                class="form-control"
              >
              <span
                class="label-error"
                v-if="validations['bank_name']"
              >
                {{ validations['bank_name'][0] }}
              </span>
            </div>
          </div>
        </div>
      </div>
      <!--social link-->
      <div class="box box-primary">
        <div class="box-header with-border">
          <h3 class="box-title">
            {{ $t('labels.socialNetwork') }}
          </h3>
        </div>
        <div class="box-body">
          <div class="form-group row">
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['facebook_name']}"
            >
              <label
                class="required"
                for="facebookName"
              >{{ $t('fields.facebookName') }}</label>
              <input
                type="text"
                id="facebookName"
                :disabled="disabled"
                v-model="borrow.facebook_name"
                :placeholder="$t('fields.facebookName')"
                class="form-control"
              >
              <span
                class="label-error"
                v-if="validations['facebook_name']"
              >
                {{ validations['facebook_name'][0] }}
              </span>
            </div>
            <div
              class="col-md-6 form-group"
              :class="{'has-error' : validations['facebook_link']}"
            >
              <label
                class="required"
                for="facebookLink"
              >{{ $t('fields.facebookLink') }}</label>
              <input
                type="text"
                :disabled="disabled"
                id="facebookLink"
                v-model="borrow.facebook_link"
                :placeholder="$t('fields.facebookLink')"
                class="form-control"
              >
              <span
                class="label-error"
                v-if="validations['facebook_link']"
              >
                {{ validations['facebook_link'][0] }}
              </span>
            </div>
          </div>
        </div>
      </div>
      <!--action panels-->
      <div class="row">
        <div class="col-md-12">
          <button
            v-if="editable"
            @click="onClickUpdate"
            class="btn btn-primary btn-sm btn-update margin-right-5"
          >
            {{ $t('buttons.update') }}
          </button>
          <button
            @click="onClickBack"
            class="btn btn-default btn-sm btn-back"
          >
            {{ $t('buttons.cancel') }}
          </button>
        </div>
      </div>
    </div>
    <change-borrow-type-modal />
  </div>
</template>

<script>
import { mapState } from 'vuex'
import option from '../../includes/options'
import UploadPhoto from '../../includes/UploadPhoto'
import UploadNationalIdCard from '../../includes/UploadNationalIdCard'
import ChangeBorrowTypeModal from '@/views/borrows/_components/ChangeBorrowTypeModal'
import { borrowerStatuses } from '@/plugins/borrowerStatus'

export default {
  name: 'PersonalPayDayForm',
  components: {
    ChangeBorrowTypeModal,
    UploadNationalIdCard,
    UploadPhoto
  },
  mixins: [option],
  props: {
    editable: {
      type: Boolean,
      default: true
    },
    isClientForm: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      borrow: {
        home_type: null
      },
      validations: {},
      baseApi: process.env.VUE_APP_API,
      loanTypes: null,
      educations: null,
      disabled: false,
      memberships: [],
      loan: null,
      borrowerStatuses,
      homeTypes: []
    }
  },
  computed: {
    ...mapState({
      provinces: state => state.location.provinces,
      districts: state => state.location.districts,
      communes: state => state.location.communes
    }),
    disabledInputLoanSection () {
      if (this.disabled) {
        return true
      } else {
        if (this.loan) {
          const statuses = ['Draft', 'Pending', 'Cancelled']
          return !(statuses.includes(this.loan.status))
        }
      }
      return false
    },
    apiUrl () {
      if (this.isClientForm) {
        return '/api/v4/backend/client/update'
      }
      return '/api/v1/borrows/update'
    }
  },
  watch: {
    '$i18n.locale' () {
      this.genders = [
        { label: this.$t('gender.male'), value: 'Male' },
        { label: this.$t('gender.female'), value: 'Female' }
      ]
    },
    'borrow.province' () {
      this.getProvinces()
    },
    'borrow.district' () {
      this.getDistricts()
    }
  },
  methods: {
    changeBorrowType () {
      this.$store.commit('changeBorrowType/SET_DATA', {
        id: this.$route.params.id || this.$route.params.borrow_id,
        type: this.borrow.type
      })
    },
    getBorrow () {
      this.$isLoading(true)
      this.$axios.post(process.env.VUE_APP_API + '/api/v1/borrows/get-borrow', {
        id: this.$route.params.id || this.$route.params.borrow_id
      }).then((response) => {
        if (response.data.code === 1) {
          this.borrow = response.data.data
          if (this.borrow.loans.length > 0) {
            this.loan = this.borrow.loans[0]
          } else {
            this.loan = null
          }
          if (this.borrow) {
            // how_long_have_been_living_there
            const lived = this.livings.find((item) => {
              return item.value === this.borrow.how_long_have_been_living_there
            })
            if (lived === undefined) {
              this.borrow.lived_other = this.borrow.how_long_have_been_living_there
              this.borrow.how_long_have_been_living_there = 'other'
            }

            // occupation
            const occupation = this.occupations.find((item) => {
              return item.value === this.borrow.occupation
            })
            if (occupation === undefined) {
              this.borrow.occupation_other = this.borrow.occupation
              this.borrow.occupation = 'other'
            }

            // source information
            const sourceInfo = this.sourceInformation.find((item) => {
              return item.value === this.borrow.source_of_information
            })
            if (sourceInfo === undefined) {
              this.borrow.source_of_information_other = this.borrow.source_of_information
              this.borrow.source_of_information = 'other'
            }

            // study_major
            const study_major = this.majors.find((item) => {
              return item.value === this.borrow.study_major
            })
            if (study_major === undefined) {
              this.borrow.study_major_other = this.borrow.study_major
              this.borrow.study_major = 'other'
            }

            // relative type
            const relative_type = this.relatives.find((item) => {
              return item.value === this.borrow.relative_type
            })
            if (relative_type === undefined) {
              this.borrow.relative_type_other = this.borrow.relative_type
              this.borrow.relative_type = 'other'
            }

            // company type
            const company_type = this.companyTypes.find((item) => {
              return item.value === this.borrow.company_type
            })
            if (company_type === undefined) {
              this.borrow.company_type_other = this.borrow.company_type
              this.borrow.company_type = 'other'
            }
          }
        }
      }).catch((error) => {
        this.onResponseError(error)
      }).finally(() => {
        this.$isLoading(false)
      })
    },
    getBorrowEducations () {
      this.$axios.get(process.env.VUE_APP_API + '/api/v1/borrows/get-borrow-educations', {
        id: this.$route.params.id
      }).then((response) => {
        if (response.data.code === 1) {
          this.educations = response.data.data
        }
      })
    },
    getMemberships () {
      this.$axios.post(process.env.VUE_APP_API + '/api/v1/membership/get-option')
        .then((response) => {
          if (response.data.code === 1 && response.data.data.length > 0) {
            this.memberships = response.data.data
          }
        })
    },
    getHomeTypes () {
      this.$axios.get(process.env.VUE_APP_API + '/api/v1/home-types')
        .then(({ data }) => {
          this.homeTypes = data.data
        })
    },
    getLoanTypes () {
      this.$axios.get(process.env.VUE_APP_API + '/api/v1/loan/get-loan-types')
        .then((response) => {
          if (response.data.code === 1) {
            this.loanTypes = response.data.data
          }
        })
    },
    onClickBack () {
      this.$router.back()
    },
    onClickUpdate () {
      const self = this
      this.$swal({
        title: self.$t('string.updateBorrowInformation'),
        text: self.$t('string.doYouReallyWantToUpdateBorrowInformation?'),
        type: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: self.$t('string.yesIWantIt'),
        cancelButtonText: self.$t('button.cancel')
      }).then((result) => {
        if (result.value) {
          self.validations = {}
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

          self.$axios.post(process.env.VUE_APP_API + this.apiUrl, self.borrow)
            .then((response) => {
              self.$isLoading(false)
              if (response.data.code === 1) {
                self.$toastr(
                  'success',
                  self.$t('string.theApplicantFormIsUpdatedSuccessfully'),
                  self.$t('string.updateApplicantForm')
                )
                self.$router.back()
              }
              if (response.data.code === 0) {
                if (response.data.message.length > 0) {
                  const messages = response.data.message
                  let html = ''
                  try {
                    html = '<ul>'
                    messages.forEach((message) => {
                      html += '<li>' + message + '</li>'
                    })
                    html += '</ul>'
                  } catch (e) {
                    html = messages
                  }
                  self.$toastr('warning', html, 'Loandisk Integration')
                } else {
                  self.validations = response.data.message
                  self.$swal({
                    title: self.$t('string.verifyRequiredFields'),
                    text: self.$t('string.pleaseFillAllFieldsAreRequired'),
                    type: 'warning',
                    confirmButtonText: self.$t('button.ok')
                  })
                }
              }
            })
            .catch((error) => {
              this.onResponseError(error)
            })
            .finally(() => {
              this.$isLoading(false)
            })
        }
      }).catch((error) => {
        this.onResponseError(error)
      })
    },
    getProvinces () {
      this.$axios.get('https://geo-api.asorasoft.com/api/v1/region/options?api_key=ThIsIsKeYfOrCaShHeRo&level=1&selects=name_km,name_latin,code').then((response) => {
        this.$store.commit('location/setProvincesOption', response.data.data)
        const province = this.provinces.find((item) => {
          return item.name_latin === this.borrow.province || item.name_km === this.borrow.province
        })
        if (province === undefined) {
          this.borrow.province = this.provinces[0].name_latin
          this.$store.commit('location/setProvince', this.provinces[0])
        } else {
          this.borrow.province = province.name_latin
          this.$store.commit('location/setProvince', province)
        }
      }).finally(() => {
        this.getDistricts()
      })
    },
    getDistricts () {
      const province = this.$store.state.location.province
      if (province === null) {
        return 0
      }
      this.$axios.get(`https://geo-api.asorasoft.com/api/v1/region/options?api_key=ThIsIsKeYfOrCaShHeRo&code=${province.code}&selects=name_km,name_latin,code`).then((response) => {
        this.$store.commit('location/setDistrictsOption', response.data.data)
        const district = this.districts.find((item) => {
          return item.name_latin === this.borrow.district || item.name_km === this.borrow.district
        })

        if (district === undefined) {
          this.$store.commit('location/setDistrict', this.districts[0])
          this.borrow.distirct = this.districts[0].name_latin
        } else {
          this.borrow.district = district.name_latin
          this.$store.commit('location/setDistrict', district)
        }
      }).finally(() => {
        this.getCommunes()
      })
    },
    getCommunes () {
      const district = this.$store.state.location.district
      if (district === null) {
        return 0
      }
      this.$axios.get(`https://geo-api.asorasoft.com/api/v1/region/options?api_key=ThIsIsKeYfOrCaShHeRo&code=${district.code}&selects=name_km,name_latin,code`).then((response) => {
        this.$store.commit('location/setCommunesOption', response.data.data)
        const commune = this.communes.find((item) => {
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
  mounted () {
    if (this.$route.name === 'show-applicant') {
      this.disabled = true
    }

    this.$nextTick(() => {
      this.getBorrow()
      this.getLoanTypes()
      this.getBorrowEducations()
      this.getMemberships()
      this.getHomeTypes()
    })
  }
}
</script>

<style scoped></style>
