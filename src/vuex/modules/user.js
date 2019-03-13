const state = {
  main: {
    name: 'Cash Hero',
    position: 'Administration',
    token: null,
    state: {
      color: 'green',
      name: 'Online'
    },
    createdAt: new Date()
  }
}

const mutations = {
  setToken (state, payload) {
    state.main.token = payload
  },
  setUserName (state, payload) {
    state.main.name = payload
  }
}

const actions = {
  setToken (context, payload) {
    context.commit('setToken', payload)
  },
  setUserName (context, payload) {
    context.commit('setUserName', payload)
  }
}

export default {
  state,
  actions,
  mutations
}
