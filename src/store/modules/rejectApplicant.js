const state = {
  applicable_id: null,
  product: null,
  toggle_reason_rejection_list_modal: false
}

const getters = {}

const mutations = {
  setApplicableId(state, id) {
    state.applicable_id = id
  },
  setBorrowProduct(state, product) {
    state.product = product
  },
  toggleReasonRejectionListModal(state) {
    state.toggle_reason_rejection_list_modal = !state.toggle_reason_rejection_list_modal
  }
}

const actions = {}

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations
}
