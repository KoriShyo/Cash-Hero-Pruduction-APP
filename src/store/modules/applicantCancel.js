const state = {
  applicantSelected: null,
  reloadOTable: false,
}

const getters = {
  getApplicantSelected () {
    return state.applicantSelected
  },
  getReloadOTable () {
    return state.reloadOTable
  }
}

const mutations = {
  SET_APPLICANT_SELECTED (state, applicant) {
    state.applicantSelected = applicant
  },
  SET_RELOAD_OTABLE (state, value) {
    state.reloadOTable = value
  }
}

const actions = {

}

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations
}
