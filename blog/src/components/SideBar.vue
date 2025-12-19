<template>
  <aside class="sidebar">
    <!-- 分类 -->
    <div class="widget">
      <h3 class="widget-title">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
        </svg>
        分类
      </h3>
      <div class="category-list">
        <button 
          class="category-item"
          :class="{ active: !blogStore.selectedCategory }"
          @click="selectCategory('')"
        >
          <span>全部</span>
          <span class="count">{{ blogStore.posts.length }}</span>
        </button>
        <button 
          v-for="category in categories"
          :key="category"
          class="category-item"
          :class="{ active: blogStore.selectedCategory === category }"
          @click="selectCategory(category)"
        >
          <span>{{ category }}</span>
          <span class="count">{{ getCategoryCount(category) }}</span>
        </button>
      </div>
    </div>

    <!-- 标签云 -->
    <div class="widget">
      <h3 class="widget-title">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
        </svg>
        标签
      </h3>
      <div class="tag-cloud">
        <button
          v-for="tag in tags"
          :key="tag"
          class="tag"
          :class="{ active: blogStore.selectedTag === tag }"
          @click="selectTag(tag)"
        >
          #{{ tag }}
        </button>
      </div>
    </div>

    <!-- 统计信息 -->
    <div class="widget">
      <h3 class="widget-title">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
        统计
      </h3>
      <div class="stats">
        <div class="stat-item">
          <div class="stat-value">{{ blogStore.posts.length }}</div>
          <div class="stat-label">文章总数</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">{{ totalViews }}</div>
          <div class="stat-label">总访问量</div>
        </div>
      </div>
    </div>

    <!-- 最新文章 -->
    <div class="widget">
      <h3 class="widget-title">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        最新文章
      </h3>
      <div class="recent-posts">
        <router-link
          v-for="post in recentPosts"
          :key="post.id"
          :to="`/post/${post.id}`"
          class="recent-post"
        >
          <div class="recent-post-title">{{ post.title }}</div>
          <div class="recent-post-date">{{ post.createdAt }}</div>
        </router-link>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { blogStore } from '../stores/blogStore'

const categories = computed(() => blogStore.getCategories())
const tags = computed(() => blogStore.getTags())

const recentPosts = computed(() => {
  return [...blogStore.posts]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)
})

const totalViews = computed(() => {
  return blogStore.posts.reduce((sum, post) => sum + post.views, 0)
})

const getCategoryCount = (category) => {
  return blogStore.posts.filter(post => post.category === category).length
}

const selectCategory = (category) => {
  if (blogStore.selectedCategory === category) {
    blogStore.setSelectedCategory('')
  } else {
    blogStore.setSelectedCategory(category)
    blogStore.setSelectedTag('')
  }
}

const selectTag = (tag) => {
  if (blogStore.selectedTag === tag) {
    blogStore.setSelectedTag('')
  } else {
    blogStore.setSelectedTag(tag)
    blogStore.setSelectedCategory('')
  }
}
</script>

<style scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  width: 100%;
}

.widget {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: box-shadow 0.3s;
}

.widget:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}

.widget-title {
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0 0 1rem 0;
  color: #2c3e50;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid #f0f0f0;
}

.widget-title .icon {
  width: 20px;
  height: 20px;
  color: #42b883;
}

.category-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.category-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  background: transparent;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 0.95rem;
  color: #666;
  text-align: left;
}

.category-item:hover {
  background: rgba(66, 184, 131, 0.1);
  color: #42b883;
}

.category-item.active {
  background: linear-gradient(135deg, #42b883 0%, #35495e 100%);
  color: white;
  font-weight: 600;
}

.category-item .count {
  background: rgba(0, 0, 0, 0.1);
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.85rem;
}

.category-item.active .count {
  background: rgba(255, 255, 255, 0.2);
}

.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  padding: 0.5rem 1rem;
  background: #f5f5f5;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 0.9rem;
  color: #666;
}

.tag:hover {
  background: rgba(66, 184, 131, 0.2);
  color: #42b883;
  transform: translateY(-2px);
}

.tag.active {
  background: #42b883;
  color: white;
}

.stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.stat-item {
  text-align: center;
  padding: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  color: white;
}

.stat-value {
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
}

.stat-label {
  font-size: 0.85rem;
  opacity: 0.9;
}

.recent-posts {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.recent-post {
  text-decoration: none;
  padding: 0.75rem;
  border-radius: 8px;
  transition: all 0.3s;
  border-left: 3px solid transparent;
}

.recent-post:hover {
  background: rgba(66, 184, 131, 0.1);
  border-left-color: #42b883;
  transform: translateX(4px);
}

.recent-post-title {
  color: #2c3e50;
  font-weight: 500;
  margin-bottom: 0.25rem;
  font-size: 0.95rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.recent-post-date {
  color: #999;
  font-size: 0.85rem;
}

@media (max-width: 1024px) {
  .sidebar {
    margin-top: 2rem;
  }
}
</style>

