<template>
  <div class="modal fade" id="commentModal" tabindex="-1" role="dialog" aria-labelledby="commentModalLabel">
    <div class="modal-dialog modal-lg" role="document">
      <div class="modal-content">
        <div class="modal-header">
          <button type="button" ref="close" @click="onResetForm" class="close" data-dismiss="modal"
                  aria-label="Close"><span
            aria-hidden="true">&times;</span></button>
          <h4 class="modal-title" id="commentModalLabel">{{ $t('string.last10Comment') }}</h4>
        </div>
        <div class="modal-body">
          <div class="row">
            <div class="col-md-12">
              <template v-if="isLoading">
                <div class="loading-comments">
                  <p class="text-center text-muted">{{ $t('string.isLoading') }}</p>
                </div>
              </template>
              <template v-else>
                <template v-if="Array.isArray(comments) && comments.length">
                  <div class="comments">
                    <template v-for="(item, key) in comments">
                      <comment-item :item="item" :key="key"/>
                    </template>
                  </div>
                  <template v-if="can([$Permissions.backend.comment.list])">
                    <button class="btn btn-default btn-sm mt-3"
                            @click="viewAllComments">{{ $t('string.viewAllComments') }}
                    </button>
                  </template>
                </template>
                <div class="empty-comments" v-else>
                  <p class="text-center text-muted">{{ $t('string.emptyComments') }}</p>
                </div>
              </template>
            </div>
          </div>

          <div class="box box-warning" style="box-shadow: none; margin-top: 1rem; !important;">
            <div class="box-body">
              <div>
                <x-textarea
                  name="comment"
                  v-model="comment"
                  :required="true"
                  :rows="2"
                  :validations="validations"
                  :label="$t('string.comment')"
                  :placeholder="$t('placeholder.comment')"></x-textarea>
              </div>
              <div class="form-group">
                <button
                  :disabled="isSaveWaiting"
                  @click="onSave"
                  type="button"
                  class="btn btn-primary btn-sm margin-right-5">
                  <i class="fa fa-spinner fa-spin" v-if="isSaveWaiting"></i> {{ $t('string.addComment') }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {mapState} from 'vuex'
import CommentItem from "@/views/comments/components/CommentItem";

export default {
  name: "CommentModal",
  components: {CommentItem},
  props: {
    routeViewAllComments: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      comments: [],
      validations: {},
      comment: '',
      isLoading: false,
      isSaveWaiting: false
    }
  },
  computed: {
    ...mapState({
      borrow_id: state => state.comment.borrow_id,
      refreshCommentList: state => state.comment.refreshCommentList,
      open_comment_modal: state => state.comment.open_comment_modal
    })
  },
  watch: {
    open_comment_modal() {
      if (this.borrow_id) {
        this.getCommentList()
      }
    },
    refreshCommentList() {
      this.getCommentList()
    }
  },
  methods: {
    viewAllComments() {
      this.$refs.close.click()
      return this.$router.push(this.routeViewAllComments)
    },
    onResetForm() {
      this.comment = ''
      this.validations = {}
      this.$refs.close.click()
    },
    onSave() {
      this.validations = {}
      this.isSaveWaiting = true
      this.$axios.post(process.env.VUE_APP_API + '/api/v4/backend/comment/create', {
        borrow_id: this.borrow_id,
        comment: this.comment
      }).then(({data}) => {
        if (data.data) {
          this.getCommentList()
          this.comment = ''
          this.$store.commit('comment/setRefreshCommentList')
          this.onResponseSuccess()
        }
      }).catch((error) => {
        if (error.response.status === 422) {
          this.validations = error.response.data.errors
        } else {
          this.onResponseError(error)
        }
      }).finally(() => {
        this.isSaveWaiting = false
      })
    },
    getCommentList() {
      this.isLoading = true
      this.$axios.post(process.env.VUE_APP_API + '/api/v4/backend/comment/last-comment-list', {
        borrow_id: this.borrow_id,
      }).then(({data}) => {
        if (data.data) {
          this.comments = data.data
        } else {
          this.comments = []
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
