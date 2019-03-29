<template>
    <div class="table-responsive">
      <table class="table table-striped table-hover">
        <tbody>
        <tr>
          <th>{{ $t('fields.name') }}</th>
          <td>{{ currentUser.name }}</td>
        </tr>
        <tr>
          <th>{{ $t('fields.email') }}</th>
          <td>{{ currentUser.email }}</td>
        </tr>
        <tr>
          <th>{{ $t('fields.emailVerifiedAt') }}</th>
          <td>{{ currentUser.emailVerifiedAt === null ? 'N/A' : currentUser.emailVerifiedAt }}</td>
        </tr>
        <tr>
          <th>{{ $t('fields.createdAt') }}</th>
          <td>{{ currentUser.createdAt }}</td>
        </tr>
        <tr>
          <th>{{ $t('fields.updatedAt') }}</th>
          <td>{{ currentUser.updatedAt }}</td>
        </tr>
        </tbody>
      </table>
    </div>
</template>

<script>
  import {mapGetters} from 'vuex'

  export default {
    name: 'Profile',
    computed: {
      ...mapGetters([
        'currentUser'
      ])
    }
  }
</script>

<style scoped>

</style>
