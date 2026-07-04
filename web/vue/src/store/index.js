import vue from 'vue'
import vuex from 'vuex'
import userStorage from '../storage/user'

vue.use(vuex)
export default new vuex.Store({
  state: {
    hiddenNavMenu: false,
    user: userStorage.get(),
    // 登录认证开关, null表示尚未从服务端获取
    authEnabled: null
  },
  getters: {
    user (state) {
      return state.user
    },
    login (state) {
      return state.user.token !== ''
    },
    authEnabled (state) {
      return state.authEnabled
    }
  },
  mutations: {
    hiddenNavMenu (state) {
      state.hiddenNavMenu = true
    },
    showNavMenu (state) {
      state.hiddenNavMenu = false
    },
    setUser (state, user) {
      userStorage.setToken(user.token)
      userStorage.setUid(user.uid)
      userStorage.setUsername(user.username)
      userStorage.setIsAdmin(user.isAdmin)
      state.user = user
    },
    logout (state) {
      userStorage.clear()
      state.user = userStorage.get()
    },
    setAuthEnabled (state, enabled) {
      state.authEnabled = enabled
    },
    // 登录认证关闭时, 以虚拟管理员身份访问(不写入本地存储)
    setVirtualAdmin (state) {
      state.user = {
        token: '',
        uid: 0,
        username: 'admin',
        isAdmin: true
      }
    }
  }
})
