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
    address: 'ផ្សារធំថ្មី, Calmette St. (53), Phnom Penh',
    location: 'Phnom Penh, Cambodia',
    avatar: 'img/avatar.png',
    state: {
      color: 'green',
      name: 'Online'
    },
  },
  userData: null,
  roles: [],
  permissions: [],
  isLoadingUserData: false
}

const mutations = {
  setUserData (state, payload) {
    state.userData = payload
  },
  setUserRoles (state, roles) {
    state.roles = roles
  },
  setUserPermissions (state, permissions) {
    state.permissions = permissions
  },
  toggleIsLoadingUserData(state, payload) {
    state.isLoadingUserData = payload
  },
  setToken(state, payload) {
    state.main.token = payload
  },
  setUserName(state, payload) {
    state.main.name = payload
  },
  setUserAvatar(state, payload) {
    if (payload.avatar !== null) {
      state.main.avatar = payload.avatar
    }
  },
  setUser(state, payload) {
    if (payload.avatar !== null) {
      state.main.avatar = payload.avatar
    } else {
      state.main.avatar = 'img/avatar.png'
    }
    state.main.name = payload.name
    state.main.email = payload.email
    state.main.emailVerifiedAt = payload.email_verified_at
    state.main.createdAt = payload.created_at
    state.main.updatedAt = payload.updated_at
  }
}

const actions = {
  setToken(context, payload) {
    context.commit('setToken', payload)
  },
  setUserName(context, payload) {
    context.commit('setUserName', payload)
  },
  setUserAvatar(context, payload) {
    context.commit('setUserAvatar', payload)
  },
  setUser(context, payload) {
    context.commit('setUser', payload)
  }
}

export default {
  state,
  actions,
  mutations
}
