const state = {
  criteria: [
    {name: 'Age', code: 'age', selected: false},
    {name: 'Marital Status', code: 'Marital Status', selected: true},
    {name: 'Company Name', code: 'Company Name', selected: false},
    {name: 'Gross Monthly Income', code: 'Gross Monthly Income', selected: false},
    {name: 'Distinct', code: 'Distinct', selected: false},
    {name: 'Province', code: 'Province', selected: false},
  ],
  selectedCriteria: {name: 'Marital Status', code: 'Marital Status', selected: true},
  score: {
    value: '',
    score: 0,
    criteria: null
  }
}

const getters = {
  getSelectedCriteria() {
    return state.selectedCriteria
  }
}

const mutations = {
  setCriteria(state, criteria) {
    state.criteria = criteria
  },

  setSelectedCriteria(state, criteria) {
    state.selectedCriteria = criteria
  },

  changeCriteriaSelected(state, criteria) {
    state.criteria.map((item) => {
      if (item.id === criteria.id) {
        state.selectedCriteria = criteria
        state.score.criteria = criteria
        return item.selected = true
      }
      return item.selected = false
    })
  },

  changeCriteriaLabel(state, lang) {
    if (state.criteria.length > 0) {
      state.criteria.map((item) => {
        if (lang === 'en') {
          return item.name = item.name_en
        } else {
          return item.name = item.name_km
        }
      })
    }
  }
}

const actions = {
  setCriteria({commit, status}, criteria) {
    commit('setCriteria', criteria)
  },
  setSelectedCriteria({commit, status}, criteria) {
    commit('setSelectedCriteria', criteria)
  },
  changeCriteriaSelected({commit, status}, criteria) {
    commit('changeCriteriaSelected', criteria)
  },
  changeCriteriaLabel({commit, status}, lang) {
    commit('changeCriteriaLabel', lang)
  }
}

export default {
  state,
  actions,
  mutations
}
