<template>
  <div
    class="modal fade"
    id="showScoreDesc"
    tabindex="-1"
    role="dialog"
    aria-labelledby="showScoreDescLabel"
  >
    <div
      class="modal-dialog"
      role="document"
    >
      <div class="modal-content">
        <div class="modal-header">
          <button
            type="button"
            class="close"
            data-dismiss="modal"
            aria-label="Close"
          >
            <span
              aria-hidden="true"
            >&times;</span>
          </button>
          <h4
            class="modal-title"
            id="showScoreDescLabel"
          >
            {{ $t('string.scoreDescription') }}
          </h4>
        </div>
        <div class="modal-body">
          <table class="table table-bordered table-striped">
            <thead>
              <tr>
                <th>{{ $t('table.criteria') }}</th>
                <th>{{ $t('table.value') }}</th>
                <th>{{ $t('table.score') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(criteria, key) in scoreDescription"
                :key="key"
              >
                <td>{{ criteria.criteria.name_en }}</td>
                <td>{{ criteria.value || 'N/A' }}</td>
                <td>
                  <template v-if="criteria.score === null">
                    {{ criteria.criteria.default_score }}
                  </template>
                  <template v-else>
                    {{ criteria.score.score }}
                  </template>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="modal-footer">
          <button
            type="button"
            class="btn btn-default"
            data-dismiss="modal"
          >
            {{ $t('button.close') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
export default {
  name: 'ShowScoreDescriptionModal',
  computed: {
    ...mapState({
      scoreDescription: state => state.profileScoring.scoreDescription
    })
  }
}
</script>

<style scoped>

</style>
