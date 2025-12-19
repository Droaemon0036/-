<template>
  <div class="login-page">
    <div class="container">
      <div class="login-card">
        <div class="login-header">
          <div class="logo-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h1 class="login-title">{{ isLogin ? '登录' : '注册' }}</h1>
          <p class="login-subtitle">{{ isLogin ? '欢迎回来' : '创建新账户' }}</p>
        </div>

        <div class="login-content">
          <form @submit.prevent="handleSubmit" class="login-form">
            <div class="form-group">
              <label for="username">用户名</label>
              <input
                id="username"
                type="text"
                v-model="form.username"
                placeholder="请输入用户名"
                required
                class="form-input"
              />
            </div>

            <div class="form-group" v-if="!isLogin">
              <label for="email">邮箱</label>
              <input
                id="email"
                type="email"
                v-model="form.email"
                placeholder="请输入邮箱"
                required
                class="form-input"
              />
            </div>

            <div class="form-group">
              <label for="password">密码</label>
              <input
                id="password"
                type="password"
                v-model="form.password"
                placeholder="请输入密码"
                required
                class="form-input"
              />
            </div>

            <div v-if="errorMessage" class="error-message">
              {{ errorMessage }}
            </div>

            <button type="submit" class="submit-btn" :disabled="loading">
              <span v-if="loading">处理中...</span>
              <span v-else>{{ isLogin ? '登录' : '注册' }}</span>
            </button>
          </form>

          <div class="login-footer">
            <p>
              {{ isLogin ? '还没有账户？' : '已有账户？' }}
              <a href="#" @click.prevent="toggleMode" class="link">
                {{ isLogin ? '立即注册' : '立即登录' }}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { userStore } from '../stores/userStore'

const router = useRouter()
const isLogin = ref(true)
const loading = ref(false)
const errorMessage = ref('')

const form = ref({
  username: '',
  email: '',
  password: ''
})

const toggleMode = () => {
  isLogin.value = !isLogin.value
  errorMessage.value = ''
  form.value = { username: '', email: '', password: '' }
}

const handleSubmit = async () => {
  loading.value = true
  errorMessage.value = ''

  try {
    let result
    if (isLogin.value) {
      result = userStore.login(form.value.username, form.value.password)
    } else {
      result = userStore.register(form.value.username, form.value.password, form.value.email)
    }

    if (result.success) {
      // 登录/注册成功，跳转到个人中心或首页
      const redirect = router.currentRoute.value.query.redirect || '/profile'
      router.push(redirect)
    } else {
      errorMessage.value = result.message
    }
  } catch (error) {
    errorMessage.value = '操作失败，请稍后重试'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: calc(100vh - 64px);
  padding: 2rem 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.container {
  width: 100%;
  max-width: 450px;
  padding: 0 2rem;
}

.login-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}

.login-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 3rem 2rem;
  text-align: center;
}

.logo-icon {
  width: 80px;
  height: 80px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  margin: 0 auto 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10px);
  border: 3px solid rgba(255, 255, 255, 0.3);
}

.logo-icon svg {
  width: 40px;
  height: 40px;
}

.login-title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.login-subtitle {
  font-size: 1rem;
  opacity: 0.9;
}

.login-content {
  padding: 2.5rem 2rem;
}

.login-form {
  margin-bottom: 1.5rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #2c3e50;
  font-weight: 500;
  font-size: 0.95rem;
}

.form-input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s;
  outline: none;
  box-sizing: border-box;
}

.form-input:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.error-message {
  padding: 0.75rem 1rem;
  background: #fee;
  color: #c33;
  border-radius: 8px;
  margin-bottom: 1rem;
  font-size: 0.9rem;
  border: 1px solid #fcc;
}

.submit-btn {
  width: 100%;
  padding: 0.875rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.login-footer {
  text-align: center;
  padding-top: 1.5rem;
  border-top: 1px solid #f0f0f0;
}

.login-footer p {
  color: #666;
  font-size: 0.95rem;
}

.link {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s;
}

.link:hover {
  color: #764ba2;
  text-decoration: underline;
}

@media (max-width: 768px) {
  .login-page {
    padding: 1rem 0;
  }

  .container {
    padding: 0 1rem;
  }

  .login-header {
    padding: 2rem 1.5rem;
  }

  .login-content {
    padding: 2rem 1.5rem;
  }

  .login-title {
    font-size: 1.75rem;
  }

  .logo-icon {
    width: 70px;
    height: 70px;
  }

  .logo-icon svg {
    width: 35px;
    height: 35px;
  }
}
</style>





