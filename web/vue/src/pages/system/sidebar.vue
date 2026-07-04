<template>
  <el-aside width="176px">
    <el-menu
      :default-active="currentRoute"
      mode="vertical"
      router>
      <el-menu-item index="/system">
        <i class="el-icon-bell"></i>通知配置
      </el-menu-item>
      <el-menu-item index="/system/login-log">
        <i class="el-icon-key"></i>登录日志
      </el-menu-item>
    </el-menu>
  </el-aside>
</template>

<script>
export default {
  name: 'system-sidebar',
  data () {
    return {}
  },
  computed: {
    currentRoute () {
      if (this.$route.path === '/system/login-log') {
        return '/system/login-log'
      }
      return '/system'
    }
  }
}
</script>
