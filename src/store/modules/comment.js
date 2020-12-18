const state = {
  borrow_id: null,
  refreshCommentList: false,
  comment_uuid: null
}

const actions = {}

const mutations = {
  setBorrowId(state, id) {
    state.borrow_id = id
  },
  setRefreshCommentList() {
    state.refreshCommentList = !state.refreshCommentList
  },
  setCommentUuid(state, uuid) {
    state.comment_uuid = uuid
  }
}

export default {
  namespaced: true,
  state,
  actions,
  mutations
}
