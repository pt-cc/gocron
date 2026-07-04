<template>
  <div class="app-nav" v-cloak>
    <router-link to="/" class="nav-brand">
      <span class="brand-logo">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="12 6 12 12 16 14"></polyline>
        </svg>
      </span>
      <span class="brand-name">Gocron</span>
      <span class="brand-sub">定时任务管理系统</span>
    </router-link>
    <nav class="nav-links">
      <router-link to="/task" class="nav-link" :class="{active: currentSection === 'task'}">任务管理</router-link>
      <router-link to="/host" class="nav-link" :class="{active: currentSection === 'host'}">任务节点</router-link>
      <router-link v-if="user.isAdmin" to="/user" class="nav-link" :class="{active: currentSection === 'user'}">用户管理</router-link>
      <router-link v-if="user.isAdmin" to="/system" class="nav-link" :class="{active: currentSection === 'system'}">系统管理</router-link>
    </nav>
    <div class="nav-user" v-if="user.token">
      <el-dropdown trigger="click" @command="handleCommand">
        <span class="user-chip">
          <span class="user-avatar">{{ avatarText }}</span>
          <span class="user-name">{{ user.username }}</span>
          <i class="el-icon-arrow-down"></i>
        </span>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item command="password">
            <i class="el-icon-key"></i> 修改密码
          </el-dropdown-item>
          <el-dropdown-item command="logout" divided>
            <i class="el-icon-switch-button"></i> 退出登录
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
  </div>
</template>

<script>

export default {
  name: 'app-nav-menu',
  data () {
    return {}
  },
  computed: {
    user () {
      return this.$store.getters.user
    },
    currentSection () {
      if (this.$route.path === '/') {
        return 'task'
      }
      return this.$route.path.split('/')[1]
    },
    avatarText () {
      const name = this.user.username || ''
      return name.substring(0, 1).toUpperCase()
    }
  },
  methods: {
    handleCommand (command) {
      if (command === 'logout') {
        this.$store.commit('logout')
        this.$router.push('/user/login')
        return
      }
      if (command === 'password') {
        this.$router.push('/user/edit-my-password')
      }
    }
  }
}
</script>

<style scoped>
.app-nav {
  display: flex;
  align-items: center;
  height: 60px;
  padding: 0 24px;
  background: linear-gradient(90deg, #1a2440 0%, #223a6b 100%);
  box-shadow: 0 2px 8px rgba(16, 34, 74, 0.25);
}

.nav-brand {
  display: flex;
  align-items: center;
  text-decoration: none;
  margin-right: 40px;
}

.brand-logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: linear-gradient(135deg, #1a2980, #26d0ce);
  box-shadow: 0 2px 8px rgba(38, 208, 206, 0.35);
}

.brand-name {
  margin-left: 10px;
  font-size: 19px;
  font-weight: 600;
  letter-spacing: 0.5px;
  color: #fff;
}

.brand-sub {
  margin-left: 10px;
  padding-left: 10px;
  border-left: 1px solid rgba(255, 255, 255, 0.25);
  font-size: 12px;
  color: rgba(255, 255, 255, 0.55);
  letter-spacing: 1px;
}

.nav-links {
  display: flex;
  align-items: center;
  flex: 1;
}

.nav-link {
  padding: 7px 16px;
  margin-right: 6px;
  border-radius: 6px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.72);
  text-decoration: none;
  transition: background 0.2s, color 0.2s;
}

.nav-link:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.1);
}

.nav-link.active {
  color: #fff;
  font-weight: 500;
  background: rgba(255, 255, 255, 0.16);
}

.nav-user {
  margin-left: auto;
}

.user-chip {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px 5px 6px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.85);
  cursor: pointer;
  transition: background 0.2s;
}

.user-chip:hover {
  background: rgba(255, 255, 255, 0.18);
}

.user-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  margin-right: 8px;
  border-radius: 50%;
  background: linear-gradient(135deg, #26a8ce, #26d0ce);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
}

.user-name {
  margin-right: 6px;
  font-size: 13px;
}
</style>
