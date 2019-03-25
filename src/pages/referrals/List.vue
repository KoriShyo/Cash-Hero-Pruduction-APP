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
              <th>{{ $t('table.refereeName') }}</th>
              <th>{{ $t('table.refereePhone') }}</th>
              <th>{{ $t('table.referredName') }}</th>
              <th>{{ $t('table.referredPhone') }}</th>
              <th>{{ $t('table.createdAt') }}</th>
              <th>{{ $t('table.action') }}</th>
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
  var oTable = null
  export default {
    name: 'ReferralList',
    metaInfo: {
      title: process.env.VUE_APP_NAME,
      titleTemplate: '%s | Referral'
    },
    methods: {
      refreshDataTable () {
        oTable.draw(true)
      },
      deleteReferral (id) {
        var self = this
        this.$swal.fire({
          title: 'Are you sure?',
          text: 'You won\'t be able to revert this!',
          type: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
          if (result.value) {
            this.$axios.post(process.env.VUE_APP_API + '/api/v1/refers/delete', {id: id})
              .then((response) => {
                if (response.data.code === 1) {
                  this.refreshDataTable()
                }
                self.$swal.fire(
                  'Delete Referral Request!',
                  response.data.message,
                  response.data.code === 1 ? 'success' : 'error'
                )
              })
          }
        })
      }
    },
    mounted () {
      var self = this
      $(function () {
        oTable = $('#referral-table').DataTable({
          stateSave: true,
          processing: true,
          serverSide: true,
          ajax: {
            method: 'POST',
            url: process.env.VUE_APP_API + '/api/v1/refers'
          },
          columns: [
            {data: 'referee_name', name: 'referee_name'},
            {data: 'referee_phone', name: 'referee_phone'},
            {data: 'referred_name', name: 'referred_name'},
            {data: 'referred_phone', name: 'referred_phone'},
            {data: 'created_at', name: 'created_at', searchable: false},
            {data: 'action', name: 'action', searchable: false, orderable: false}
          ]
        })
        $(document).on('click', '.referral-show', function () {
          var id = $(this).attr('data-referral')
          self.$router.push({
            name: 'ReferralShow',
            params: {
              id: id
            }
          })
        })
        $(document).on('click', '.referral-edit', function () {
          var id = $(this).attr('data-referral')
          self.$router.push({
            name: 'ReferralEdit',
            params: {
              id: id
            }
          })
        })
        $(document).on('click', '.referral-delete', function () {
          self.deleteReferral($(this).attr('data-referral'))
        })
      })
    }
  }
</script>

<style scoped>

</style>
