import { createRouter, createWebHistory } from 'vue-router'
import { userStore } from '../stores/userStore'
import { blogStore } from '../stores/blogStore'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/BlogList.vue')
    },
    {
      path: '/post/:id',
      name: 'post',
      component: () => import('../views/BlogDetail.vue')
    },
    {
      path: '/create',
      name: 'create',
      component: () => import('../views/BlogEditor.vue')
    },
    {
      path: '/edit/:id',
      name: 'edit',
      component: () => import('../views/BlogEditor.vue')
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutPage.vue')
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginPage.vue'),
      meta: { requiresGuest: true }
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('../views/ProfilePage.vue'),
      meta: { requiresAuth: true }
    }
  ]
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const isLoggedIn = userStore.isLoggedIn()

  // 需要登录的页面
  if (to.meta.requiresAuth && !isLoggedIn) {
    next({ name: 'login', query: { redirect: to.fullPath } })
    return
  }

  // 需要未登录的页面（如登录页）
  if (to.meta.requiresGuest && isLoggedIn) {
    next({ name: 'profile' })
    return
  }

  // 编辑页面需要登录且是文章作者
  if (to.name === 'edit' && to.params.id) {
    if (!isLoggedIn) {
      next({ name: 'login', query: { redirect: to.fullPath } })
      return
    }
    
    // 检查是否是文章作者
    const post = blogStore.getPostById(to.params.id)
    if (!post) {
      next({ name: 'home' })
      return
    }
    
    if (post.author !== userStore.user?.username) {
      alert('您没有权限编辑这篇文章')
      next({ name: 'post', params: { id: to.params.id } })
      return
    }
  }

  // 创建页面需要登录
  if (to.name === 'create' && !isLoggedIn) {
    next({ name: 'login', query: { redirect: to.fullPath } })
    return
  }

  next()
})

export default router


