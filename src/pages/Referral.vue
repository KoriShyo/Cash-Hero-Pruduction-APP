<template>
  <div class="referral">
    <div class="box box-primary">
      <div class="box-header with-border">
        <h3 class="box-title">{{ $t('list.referral') }}</h3>
      </div>
      <div class="box-body">
        <div class="table-responsive">
          <table id="referral-table" class="table table-hover table-striped table-bordered">
            <thead>
            <tr>
              <th>{{ $t('table.no') }}</th>
              <th>{{ $t('table.name') }}</th>
              <th>{{ $t('table.sex') }}</th>
              <th>{{ $t('table.email') }}</th>
              <th>{{ $t('table.phone') }}</th>
              <th>{{ $t('table.actions') }}</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(item, key) in 1000">
              <td>{{ key+1 }}</td>
              <td>Alexder Alie</td>
              <td>M</td>
              <td>alexder.alie{{key+1}}.gmail.com</td>
              <td>(+855) 96 24 49 031</td>
              <th>
                <button class="btn btn-primary btn-xs">
                  <i class="fa fa-edit"></i>
                </button>
                <button class="btn btn-info btn-xs">
                  <i class="fa fa-eye"></i>
                </button>
                <button class="btn btn-danger btn-xs">
                  <i class="fa fa-trash"></i>
                </button>
              </th>
            </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'Referral',
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Referral'
    },
    mounted () {
      $(function () {
        $('#referral-table').DataTable({
          stateSave: true
        })
      })
    }
  }
</script>

<style scoped>

</style>
