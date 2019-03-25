<template>
  <div class="borrow-show">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('labels.borrowerInformation') }}</h3>
      </div>
      <div class="box-body">
        <div class="form-group row">
          <div class="col-md-6">
            <label>{{ $t('fields.name') }}</label>
            <input type="text"
                   :placeholder="$t('fields.name')"
                   class="form-control"/>
          </div>
          <div class="col-md-6">
            <label>{{ $t('fields.phone') }}</label>
            <input type="text"
                   :placeholder="$t('fields.phone')"
                   class="form-control"/>
          </div>
        </div>
        <div class="form-group row">
          <div class="col-md-6">
            <label>{{ $t('fields.nationalIdNumber') }}</label>
            <input type="text"
                   :placeholder="$t('fields.nationalIdNumber')"
                   class="form-control"/>
          </div>
          <div class="col-md-6">
            <label>{{ $t('fields.email') }}</label>
            <input type="text"
                   :placeholder="$t('fields.email')"
                   class="form-control"/>
          </div>
        </div>
        <div class="form-group row">
          <div class="col-md-6">
            <label>{{ $t('fields.dateOfBirth') }}</label>
            <input type="text"
                   :placeholder="$t('fields.dateOfBirth')"
                   class="form-control"/>
          </div>
          <div class="col-md-6">
            <label>{{ $t('fields.gender') }}</label>
            <input type="text"
                   :placeholder="$t('fields.gender')"
                   class="form-control"/>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
	export default {
	  name: 'BorrowerForm'
	}
</script>

<style scoped>

</style>
