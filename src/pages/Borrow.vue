<template>
  <div class="borrow">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('list.borrowers') }}</h3>
      </div>
      <div class="box-body">
        <div class="table-responsive">
          <table id="borrow-table" class="table table-hover table-striped table-bordered">
            <thead>
            <tr>
              <th>{{ $t('table.name') }}</th>
              <th>{{ $t('table.phone') }}</th>
              <th>{{ $t('table.nationalIdNumber') }}</th>
              <th>{{ $t('table.dateOfBirth') }}</th>
              <th>{{ $t('table.createdAt') }}</th>
              <th>{{ $t('table.actions') }}</th>
            </tr>
            </thead>
            <tbody>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'Borrow',
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Borrow'
    },
    mounted () {
      $(function () {
        $('#borrow-table').DataTable({
          stateSave: true,
          processing: true,
          serverSide: true,
          ajax: {
            method: 'POST',
            url: process.env.VUE_APP_API + '/api/v1/borrows'
          },
          columns: [
            {data: 'name', name: 'name'},
            {data: 'phone', name: 'phone'},
            {data: 'national_id_number', name: 'national_id_number'},
            {data: 'date_of_birth', name: 'date_of_birth'},
            {data: 'created_at', name: 'created_at', searchable: false},
            {data: 'action', name: 'action', searchable: false, orderable: false}
          ]
        })
      })

      // 'id' => 'required',
      //   'name' => 'required',
      //   'phone' => 'required',
      //   'national_id_number' => 'required',
      //   'date_of_birth' => 'required',
      //   'gender' => 'required',
      //   'address' => 'required',
      //   'how_long_have_been_living_there' => 'required',
      //   'why_are_you_applying_for_this_load' => 'required',
      //   'occupation' => 'required',
      //   'company_name' => 'required',
      //   'gross_monthly_income' => 'required',
      //   'company_contact_name' => 'required',
      //   'company_contact_phone' => 'required',
      //   'relative_name' => 'required',
      //   'relative_contact_phone' => 'required',
      //   'relative_type' => 'required',
      //   'borrower_photo' => 'required',
      //   'bank_account_number' => 'required',
      //   'bank_name' => 'required',
      //   'facebook_name' => 'required',
      //   'facebook_link' => 'required',
    }
  }
</script>

<style scoped>

</style>
