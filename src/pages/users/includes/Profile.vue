<template>
    <div class="table-responsive">
      <table class="table table-striped table-hover">
        <tbody>
        <tr>
          <th>Name</th>
          <td>{{ currentUser.name }}</td>
        </tr>
        <tr>
          <th>E-Mail Address</th>
          <td>{{ currentUser.email }}</td>
        </tr>
        <tr>
          <th>Email Verified At</th>
          <td>{{ currentUser.emailVerifiedAt === null ? 'N/A' : currentUser.emailVerifiedAt }}</td>
        </tr>
        <tr>
          <th>Created At</th>
          <td>{{ currentUser.createdAt }}</td>
        </tr>
        <tr>
          <th>Updated At</th>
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
