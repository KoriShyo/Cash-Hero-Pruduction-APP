const state = {
  main: {
    id: null,
    name: 'Cash Hero',
    position: 'Administration',
    email: 'cashhero@gmail.com',
    emailVerifiedAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
    token: null,
    avatar: null,
    state: {
      color: 'green',
      name: 'Online'
    }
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
