const state = {
  loan_officer_assignment_id: null,
  toggle_edit_modal: false
}

const getters = {}

const mutations = {
  setLoanOfficerAssignment(state, loan_officer_assignment_id) {
    state.loan_officer_assignment_id = loan_officer_assignment_id
  },
  toggleEditModal(state) {
    state.toggle_edit_modal = !state.toggle_edit_modal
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
