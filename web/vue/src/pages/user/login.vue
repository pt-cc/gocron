<template>
  <div class="login-page">
    <div class="login-bg">
      <div class="bg-shape shape-1"></div>
      <div class="bg-shape shape-2"></div>
      <div class="bg-shape shape-3"></div>
    </div>
    <div class="login-card">
      <div class="login-brand">
        <div class="login-logo">
          <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
        </div>
        <h1 class="login-title">Gocron</h1>
        <p class="login-subtitle">定时任务管理系统</p>
      </div>
      <el-form ref="form" :model="form" :rules="formRules" @submit.native.prevent>
        <el-form-item prop="username">
          <el-input
            v-model.trim="form.username"
            prefix-icon="el-icon-user"
            placeholder="用户名或邮箱"
            @keyup.enter.native="submit">
          </el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model.trim="form.password"
            type="password"
            prefix-icon="el-icon-lock"
            placeholder="密码"
            @keyup.enter.native="submit">
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-button
            class="login-button"
            type="primary"
            :loading="loading"
            @click="submit">
            {{ loading ? '登录中...' : '登 录' }}
          </el-button>
        </el-form-item>
      </el-form>
      <p class="login-footer">Powered by Gocron</p>
    </div>
  </div>
</template>

<script>
import userService from '../../api/user'

export default {
  name: 'login',
  data () {
    return {
      form: {
        username: '',
        password: ''
      },
      formRules: {
        username: [
          {required: true, message: '请输入用户名', trigger: 'blur'}
        ],
        password: [
          {required: true, message: '请输入密码', trigger: 'blur'}
        ]
      },
      loading: false
    }
  },
  methods: {
    submit () {
      this.$refs['form'].validate((valid) => {
        if (!valid) {
          return false
        }
        this.login()
      })
    },
    login () {
      this.loading = true
      userService.login(this.form.username, this.form.password, (data, code) => {
        this.loading = false
        this.$store.commit('setUser', {
          token: data.token,
          uid: data.uid,
          username: data.username,
          isAdmin: data.is_admin
        })
        this.$router.push(this.$route.query.redirect || '/')
      })
      // 登录失败时恢复按钮状态
      setTimeout(() => {
        this.loading = false
      }, 3000)
    }
  }
}
</script>

<style scoped>
.login-page {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1a2980 0%, #26d0ce 100%);
  overflow: hidden;
}

.login-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

.bg-shape {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.06);
}

.shape-1 {
  width: 420px;
  height: 420px;
  top: -120px;
  left: -100px;
}

.shape-2 {
  width: 300px;
  height: 300px;
  bottom: -80px;
  right: -60px;
  background: rgba(255, 255, 255, 0.08);
}

.shape-3 {
  width: 160px;
  height: 160px;
  top: 20%;
  right: 15%;
  background: rgba(255, 255, 255, 0.05);
}

.login-card {
  position: relative;
  width: 380px;
  max-width: calc(100vw - 48px);
  padding: 44px 40px 28px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 24px 60px rgba(10, 30, 80, 0.35);
  animation: card-in 0.5s ease both;
}

@keyframes card-in {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.login-brand {
  text-align: center;
  margin-bottom: 28px;
}

.login-logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border-radius: 18px;
  background: linear-gradient(135deg, #1a2980, #26d0ce);
  box-shadow: 0 8px 20px rgba(26, 41, 128, 0.35);
}

.login-title {
  margin: 16px 0 4px;
  font-size: 26px;
  font-weight: 600;
  letter-spacing: 1px;
  color: #24324d;
}

.login-subtitle {
  margin: 0;
  font-size: 13px;
  color: #8a94a6;
  letter-spacing: 2px;
}

.login-card >>> .el-input__inner {
  height: 44px;
  line-height: 44px;
  border-radius: 8px;
  background: #f6f8fb;
  border: 1px solid #e4e9f2;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.login-card >>> .el-input__inner:focus {
  background: #fff;
  border-color: #26a8ce;
  box-shadow: 0 0 0 3px rgba(38, 168, 206, 0.15);
}

.login-button {
  width: 100%;
  height: 44px;
  font-size: 15px;
  letter-spacing: 6px;
  border: none;
  border-radius: 8px;
  background: linear-gradient(135deg, #1a2980, #26a8ce);
  transition: opacity 0.2s, transform 0.2s;
}

.login-button:hover,
.login-button:focus {
  background: linear-gradient(135deg, #1a2980, #26a8ce);
  opacity: 0.9;
  transform: translateY(-1px);
}

.login-footer {
  margin: 8px 0 0;
  text-align: center;
  font-size: 12px;
  color: #b0b8c5;
}
</style>
