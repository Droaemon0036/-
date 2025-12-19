<template>
  <div class="blog-list-page">
    <div class="container">
      <div class="content-wrapper">
        <!-- 主内容区 -->
        <main class="main-content">
          <!-- 横幅 -->
          <div class="hero">
            <h1 class="hero-title">✨ 欢迎来到我的技术博客</h1>
            <p class="hero-subtitle">分享技术心得，记录编程人生</p>
          </div>

          <!-- 文章列表 -->
          <div v-if="filteredPosts.length > 0" class="posts-grid">
            <article 
              v-for="post in filteredPosts" 
              :key="post.id" 
              class="post-card"
            >
              <div class="post-header">
                <router-link :to="`/post/${post.id}`" class="post-title">
                  {{ post.title }}
                </router-link>
                <div class="post-meta">
                  <span class="meta-item">
                    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {{ post.createdAt }}
                  </span>
                  <span class="meta-item">
                    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    {{ post.author }}
                  </span>
                  <span class="meta-item">
                    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    {{ post.views }}
                  </span>
                </div>
              </div>

              <p class="post-excerpt">{{ post.excerpt }}</p>

              <div class="post-footer">
                <div class="post-tags">
                  <span class="category-badge">{{ post.category }}</span>
                  <span 
                    v-for="tag in post.tags" 
                    :key="tag" 
                    class="tag-badge"
                    @click.prevent="filterByTag(tag)"
                  >
                    #{{ tag }}
                  </span>
                </div>
                <router-link :to="`/post/${post.id}`" class="read-more">
                  阅读全文
                  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                </router-link>
              </div>
            </article>
          </div>

          <!-- 空状态 -->
          <div v-else class="empty-state">
            <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3>暂无文章</h3>
            <p>没有找到符合条件的文章</p>
            <button @click="clearFilters" class="btn-clear">清除筛选</button>
          </div>
        </main>

        <!-- 侧边栏 -->
        <aside class="sidebar-wrapper">
          <SideBar />
        </aside>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { blogStore } from '../stores/blogStore'
import SideBar from '../components/SideBar.vue'

const filteredPosts = computed(() => blogStore.getFilteredPosts())

const filterByTag = (tag) => {
  blogStore.setSelectedTag(tag)
  blogStore.setSelectedCategory('')
}

const clearFilters = () => {
  blogStore.clearFilters()
}
</script>

<style scoped>
.blog-list-page {
  min-height: calc(100vh - 64px);
  padding: 2rem 0;
  background: #f5f7fa;
  width: 100%;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  width: 100%;
  box-sizing: border-box;
}

.content-wrapper {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
  width: 100%;
}

.main-content {
  flex: 1;
  min-width: 0;
  max-width: calc(100% - 320px - 2rem);
}

.hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  padding: 2.5rem 2rem;
  text-align: center;
  color: white;
  margin-bottom: 2rem;
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.3);
  width: 100%;
}

.hero-title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  line-height: 1.3;
}

.hero-subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
  line-height: 1.5;
}

.posts-grid {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
}

.post-card {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s;
  border-left: 4px solid transparent;
  width: 100%;
}

.post-card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  border-left-color: #42b883;
  transform: translateY(-2px);
}

.post-header {
  margin-bottom: 1rem;
}

.post-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #2c3e50;
  text-decoration: none;
  display: block;
  margin-bottom: 0.75rem;
  transition: color 0.3s;
}

.post-title:hover {
  color: #42b883;
}

.post-meta {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  color: #999;
  font-size: 0.9rem;
}

.meta-item .icon {
  width: 16px;
  height: 16px;
}

.post-excerpt {
  color: #666;
  line-height: 1.8;
  margin-bottom: 1.5rem;
  font-size: 1rem;
}

.post-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.post-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.category-badge {
  padding: 0.4rem 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}

.tag-badge {
  padding: 0.4rem 0.9rem;
  background: #f5f5f5;
  color: #666;
  border-radius: 20px;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.3s;
}

.tag-badge:hover {
  background: #42b883;
  color: white;
  transform: translateY(-2px);
}

.read-more {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  color: #42b883;
  text-decoration: none;
  font-weight: 600;
  transition: gap 0.3s;
}

.read-more:hover {
  gap: 0.7rem;
}

.read-more .icon {
  width: 18px;
  height: 18px;
}

.sidebar-wrapper {
  position: sticky;
  top: 80px;
  width: 320px;
  flex-shrink: 0;
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.empty-icon {
  width: 80px;
  height: 80px;
  color: #ddd;
  margin: 0 auto 1rem;
}

.empty-state h3 {
  font-size: 1.5rem;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.empty-state p {
  color: #999;
  margin-bottom: 1.5rem;
}

.btn-clear {
  padding: 0.75rem 2rem;
  background: linear-gradient(135deg, #42b883 0%, #35495e 100%);
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-clear:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(66, 184, 131, 0.4);
}

@media (max-width: 1024px) {
  .container {
    max-width: 100%;
  }

  .content-wrapper {
    flex-direction: column;
    gap: 3rem;
  }

  .main-content {
    max-width: 100%;
  }

  .sidebar-wrapper {
    position: static;
    width: 100%;
    max-width: 800px;
    margin: 0 auto;
  }

  .hero-title {
    font-size: 1.75rem;
  }

  .hero-subtitle {
    font-size: 1rem;
  }
}

@media (max-width: 768px) {
  .container {
    padding: 0 1rem;
  }

  .hero {
    padding: 2rem 1.5rem;
  }

  .hero-title {
    font-size: 1.5rem;
  }

  .post-card {
    padding: 1.5rem;
  }

  .post-title {
    font-size: 1.35rem;
  }

  .post-footer {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>

