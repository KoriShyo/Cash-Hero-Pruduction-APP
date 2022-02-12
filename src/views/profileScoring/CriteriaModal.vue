<template>
  <div
    class="modal fade"
    id="criteriaModal"
    tabindex="-1"
    role="dialog"
    aria-labelledby="criteriaModalLabel"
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
            id="criteriaModalLabel"
          >
            {{ $t('label.criteria') }}
          </h4>
        </div>
        <div
          class="modal-body"
          v-if="selectedCriteria !== null"
        >
          <div
            :class="'form-group ' + (validations !== null && validations.hasOwnProperty('name_en') ? 'has-error' : '')"
          >
            <label class="required">{{ $t('label.englishName') }}</label>
            <input
              type="text"
              v-model="selectedCriteria.name_en"
              class="form-control"
              :placeholder="$t('label.englishName')"
            >
            <span
              class="label-error"
              v-if="validations !== null && validations.hasOwnProperty('name_en')"
            >
              {{ validations['name_en'][0] }}
            </span>
          </div>
          <div
            :class="'form-group ' + (validations !== null && validations.hasOwnProperty('name_km') ? 'has-error' : '')"
          >
            <label class="required">{{ $t('label.khmerName') }}</label>
            <input
              type="text"
              v-model="selectedCriteria.name_km"
              class="form-control"
              :placeholder="$t('label.khmerName')"
            >
            <span
              class="label-error"
              v-if="validations !== null && validations.hasOwnProperty('name_km')"
            >
              {{ validations['name_km'][0] }}
            </span>
          </div>
          <div
            :class="'form-group ' + (validations !== null && validations.hasOwnProperty('default_score') ? 'has-error' : '')"
          >
            <label class="required">{{ $t('label.defaultScore') }}</label>
            <input
              type="text"
              v-model="selectedCriteria.default_score"
              class="form-control"
              :placeholder="$t('label.defaultScore')"
            >
            <span
              class="label-error"
              v-if="validations !== null && validations.hasOwnProperty('default_score')"
            >
              {{ validations['default_score'][0] }}
            </span>
          </div>
          <div
            :class="'form-group ' + (validations !== null && validations.hasOwnProperty('default_value') ? 'has-error' : '')"
          >
            <label>
              <input
                type="checkbox"
                value="true"
                v-model="selectedCriteria.active"
              > {{ $t('label.active') }}
            </label>
          </div>
        </div>
        <div class="modal-footer">
          <button
            type="button"
            class="btn btn-default"
            ref="closeModal"
            data-dismiss="modal"
          >
            {{ $t('button.close') }}
          </button>
          <button
            type="button"
            @click="store"
            :disabled="isSubmitting"
            class="btn btn-primary"
          >
            <i :class="`fa fa-${isSubmitting ? 'spinner fa-pulse fa-fw' : 'check-circle'}}`" />
            <template v-if="isSubmitting">
              {{ $t('button.processing') }}
            </template>
            <template v-else>
              {{ $t('button.save') }}
            </template>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'CriteriaModal',
  data () {
    return {
      isSubmitting: false,
      validations: null
    }
  },
  computed: {
    ...mapState({
      selectedCriteria: state => state.profileScoring.selectedCriteria
    })
  },
  methods: {
    resetState () {
      this.validations = null
    },
    store () {
      this.isSubmitting = true
      this.selectedCriteria.criteria_id = this.selectedCriteria.id
      this.$axios.post(process.env.VUE_APP_API + '/api/v1/profile-scoring/update-criteria', this.selectedCriteria)
        .then((response) => {
          if (response.data.code === 1) {
            this.$emit('refreshTable')
            this.$refs.closeModal.click()
          } else {
            this.validations = response.data.message
          }
        })
        .finally(() => {
          this.isSubmitting = false
        })
    }
  }
}
</script>

<style scoped>

</style>
