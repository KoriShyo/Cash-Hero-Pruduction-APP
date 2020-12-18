<template>
  <div class="modal fade"
       id="editCommentModal"
       tabindex="-1"
       role="dialog"
       aria-labelledby="editCommentModalLabel">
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
              id="editCommentModalLabel">
            {{ $t('string.editComment') }}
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
              class="btn btn-success btn-sm margin-right-5">{{ $t('button.update') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {mapState} from 'vuex'

export default {
  name: "EditCommentModal",
  data() {
    return {
      validations: {},
      comment: '',
      isLoading: false
    }
  },
  computed: {
    ...mapState({
      comment_uuid: state => state.comment.comment_uuid
    })
  },
  watch: {
    comment_uuid() {
      if (this.comment_uuid) {
        this.getComment()
      }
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
      this.$axios.post(process.env.VUE_APP_API + '/api/v4/backend/comment/update', {
        comment_uuid: this.comment_uuid,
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
    },
    getComment() {
      this.isLoading = true
      this.$axios.post(this.$base_api + '/api/v4/backend/comment/show', {
        comment_uuid: this.comment_uuid
      }).then(({data}) => {
        if (data.data) {
          this.comment = data.data.comment
        } else {
          this.comment = ''
        }
      }).catch((error) => {
        this.onResponseError(error)
      }).finally(() => {
        this.isLoading = false
      })
    }
  }
}
</script>

<style scoped>

</style>
