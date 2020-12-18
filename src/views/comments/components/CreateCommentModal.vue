<template>
  <div class="modal fade"
       id="createCommentModal"
       tabindex="-1"
       role="dialog"
       aria-labelledby="createCommentModalLabel">
    <div class="modal-dialog modal-lg" role="document">
      <div class="modal-content">
        <div class="modal-header">
          <button type="button"
                  ref="close"
                  @click="onResetForm"
                  class="close"
                  data-dismiss="modal"
                  aria-label="Close"><span
            aria-hidden="true">&times;</span></button>
          <h4 class="modal-title"
              id="createCommentModalLabel">
            {{ $t('string.addNewComment') }}
          </h4>
        </div>
        <div class="modal-body">
          <div>
            <x-textarea
              name="comment"
              v-model="comment"
              :required="true"
              :rows="5"
              :validations="validations"
              :label="$t('string.comment')"
              :placeholder="$t('placeholder.comment')"></x-textarea>
          </div>
          <div class="form-group">
            <button
              @click="onSave"
              type="button"
              class="btn btn-primary btn-sm margin-right-5">{{ $t('button.submit') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "CreateCommentModal",
  props: {
    borrowId: {
      type: Number,
      required: true
    }
  },
  data() {
    return {
      validations: {},
      comment: ''
    }
  },
  methods: {
    onResetForm() {
      this.comment = ''
      this.validations = {}
      this.$refs.close.click()
    },
    onSave() {
      this.validations = {}
      this.$isLoading(true)
      this.$axios.post(process.env.VUE_APP_API + '/api/v4/backend/comment/create', {
        borrow_id: this.borrowId,
        comment: this.comment
      }).then(({data}) => {
        if (data.data) {
          this.comment = ''
          this.$store.commit('comment/setRefreshCommentList')
          this.onResponseSuccess()
          this.onResetForm()
        }
      }).catch((error) => {
        if (error.response.status === 422) {
          this.validations = error.response.data.errors
        } else {
          this.onResponseError(error)
        }
      }).finally(() => {
        this.$isLoading(false)
      })
    }
  }
}
</script>

<style scoped>

</style>
