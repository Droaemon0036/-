<template>
  <nav class="navbar">
    <div class="container">
      <div class="navbar-brand">
        <router-link to="/" class="logo">
          <svg class="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          <span>我的博客</span>
        </router-link>
      </div>

      <div class="navbar-menu" :class="{ 'is-active': isMenuOpen }">
        <div class="navbar-start">
          <router-link to="/" class="navbar-item" active-class="active">
            首页
          </router-link>
          <router-link to="/about" class="navbar-item" active-class="active">
            关于
          </router-link>
        </div>

        <div class="navbar-end">
          <div class="search-box">
            <input 
              type="text" 
              v-model="searchQuery"
              @input="onSearch"
              placeholder="搜索文章..."
              class="search-input"
            />
            <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="11" cy="11" r="8" stroke-width="2"/>
              <path d="M21 21l-4.35-4.35" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>

          <router-link 
            :to="isLoggedIn ? '/create' : '/login'" 
            class="navbar-item btn-create"
          >
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            写文章
          </router-link>

          <div v-if="isLoggedIn" class="user-menu">
            <router-link to="/profile" class="navbar-item user-item">
              <img :src="user.avatar" :alt="user.username" class="user-avatar" />
              <span class="user-name">{{ user.username }}</span>
            </router-link>
          </div>

          <router-link v-else to="/login" class="navbar-item btn-login">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            登录
          </router-link>
        </div>
      </div>

      <button class="navbar-burger" @click="toggleMenu" :class="{ 'is-active': isMenuOpen }">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed } from 'vue'
import { blogStore } from '../stores/blogStore'
import { userStore } from '../stores/userStore'

const isMenuOpen = ref(false)
const searchQuery = ref(blogStore.searchQuery)

const isLoggedIn = computed(() => userStore.isLoggedIn())
const user = computed(() => userStore.user)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const onSearch = () => {
  blogStore.setSearchQuery(searchQuery.value)
}
</script>

<style scoped>
.navbar {
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(10px);
  width: 100%;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  width: 100%;
}

.navbar-brand .logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: #2c3e50;
  font-size: 1.5rem;
  font-weight: 700;
  transition: color 0.3s;
}

.logo-icon {
  width: 32px;
  height: 32px;
  color: #42b883;
}

.logo:hover {
  color: #42b883;
}

.navbar-menu {
  display: flex;
  align-items: center;
  gap: 2rem;
  flex: 1;
  justify-content: space-between;
  margin-left: 3rem;
}

.navbar-start,
.navbar-end {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.navbar-item {
  text-decoration: none;
  color: #2c3e50;
  font-weight: 500;
  transition: color 0.3s;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.navbar-item:hover {
  color: #42b883;
  background: rgba(66, 184, 131, 0.1);
}

.navbar-item.active {
  color: #42b883;
  background: rgba(66, 184, 131, 0.1);
}

.btn-create {
  background: linear-gradient(135deg, #42b883 0%, #35495e 100%);
  color: white;
  padding: 0.5rem 1.25rem;
  font-weight: 600;
}

.btn-create:hover {
  background: linear-gradient(135deg, #35a873 0%, #2c3e50 100%);
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(66, 184, 131, 0.4);
}

.btn-create .icon {
  width: 18px;
  height: 18px;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
}

.search-input {
  padding: 0.5rem 2.5rem 0.5rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 24px;
  font-size: 0.95rem;
  width: 240px;
  transition: all 0.3s;
  outline: none;
}

.search-input:focus {
  border-color: #42b883;
  width: 280px;
  box-shadow: 0 4px 12px rgba(66, 184, 131, 0.2);
}

.search-icon {
  position: absolute;
  right: 12px;
  width: 20px;
  height: 20px;
  color: #999;
  pointer-events: none;
}

.navbar-burger {
  display: none;
  flex-direction: column;
  justify-content: space-around;
  width: 30px;
  height: 24px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
}

.navbar-burger span {
  width: 100%;
  height: 3px;
  background: #2c3e50;
  border-radius: 2px;
  transition: all 0.3s;
}

@media (max-width: 768px) {
  .container {
    padding: 0 1rem;
  }

  .navbar-burger {
    display: flex;
  }

  .navbar-menu {
    position: fixed;
    top: 64px;
    left: 0;
    right: 0;
    background: white;
    flex-direction: column;
    padding: 1rem;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    transform: translateY(-100%);
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s;
    margin-left: 0;
    gap: 0;
  }

  .navbar-menu.is-active {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
  }

  .navbar-start,
  .navbar-end {
    width: 100%;
    flex-direction: column;
    gap: 0.5rem;
    align-items: stretch;
  }

  .navbar-item {
    width: 100%;
    text-align: center;
  }

  .search-box {
    width: 100%;
  }

  .search-input {
    width: 100%;
  }

  .search-input:focus {
    width: 100%;
  }

  .navbar-burger.is-active span:nth-child(1) {
    transform: rotate(45deg) translateY(10px);
  }

  .navbar-burger.is-active span:nth-child(2) {
    opacity: 0;
  }

  .navbar-burger.is-active span:nth-child(3) {
    transform: rotate(-45deg) translateY(-10px);
  }
}

.user-menu {
  display: flex;
  align-items: center;
}

.user-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.75rem;
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid rgba(66, 184, 131, 0.3);
}

.user-name {
  font-weight: 500;
  max-width: 100px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.btn-login {
  background: #42b883;
  color: white;
  padding: 0.5rem 1.25rem;
  font-weight: 600;
}

.btn-login:hover {
  background: #35a873;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(66, 184, 131, 0.4);
}

.btn-login .icon {
  width: 18px;
  height: 18px;
}

@media (max-width: 768px) {
  .user-name {
    max-width: 80px;
  }
}
</style>

