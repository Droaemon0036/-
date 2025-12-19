<template>
  <div class="blog-detail-page">
    <div class="container">
      <div v-if="post" class="article-wrapper">
        <!-- 文章头部 -->
        <header class="article-header">
          <nav class="breadcrumb">
            <router-link to="/">首页</router-link>
            <span class="separator">/</span>
            <span class="current">{{ post.title }}</span>
          </nav>

          <h1 class="article-title">{{ post.title }}</h1>

          <div class="article-meta">
            <div class="meta-left">
              <span class="meta-item">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {{ post.author }}
              </span>
              <span class="meta-item">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {{ post.createdAt }}
              </span>
              <span class="meta-item">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                {{ post.views }} 次阅读
              </span>
            </div>

            <div class="action-buttons" v-if="canEdit">
              <router-link :to="`/edit/${post.id}`" class="btn-edit">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                编辑
              </router-link>
              <button @click="deleteArticle" class="btn-delete">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                删除
              </button>
            </div>
          </div>

          <div class="article-tags">
            <span class="category-badge">{{ post.category }}</span>
            <span v-for="tag in post.tags" :key="tag" class="tag-badge">
              #{{ tag }}
            </span>
          </div>
        </header>

        <!-- 文章内容 -->
        <article class="article-content markdown-body" v-html="renderedContent"></article>

        <!-- 文章底部 -->
        <footer class="article-footer">
          <div class="update-info" v-if="post.updatedAt !== post.createdAt">
            最后更新于：{{ post.updatedAt }}
          </div>

          <div class="navigation-buttons">
            <router-link to="/" class="btn-back">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
              返回列表
            </router-link>
          </div>
        </footer>
      </div>

      <!-- 文章不存在 -->
      <div v-else class="not-found">
        <svg class="not-found-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h2>文章不存在</h2>
        <p>抱歉，您访问的文章不存在或已被删除</p>
        <router-link to="/" class="btn-home">返回首页</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { marked } from 'marked'
import { blogStore } from '../stores/blogStore'
import { userStore } from '../stores/userStore'

const route = useRoute()
const router = useRouter()

const post = computed(() => blogStore.getPostById(route.params.id))
const isLoggedIn = computed(() => userStore.isLoggedIn())
const isAuthor = computed(() => {
  if (!isLoggedIn.value || !post.value) return false
  return post.value.author === userStore.user?.username
})
const canEdit = computed(() => isLoggedIn.value && isAuthor.value)

const renderedContent = computed(() => {
  if (!post.value) return ''
  return marked(post.value.content, {
    breaks: true,
    gfm: true
  })
})

onMounted(() => {
  if (post.value) {
    blogStore.incrementViews(post.value.id)
  }
})

const deleteArticle = () => {
  if (!canEdit.value) {
    alert('您没有权限删除这篇文章')
    return
  }
  
  if (confirm('确定要删除这篇文章吗？此操作不可恢复。')) {
    blogStore.deletePost(post.value.id)
    router.push('/')
  }
}
</script>

<style scoped>
.blog-detail-page {
  min-height: calc(100vh - 64px);
  padding: 2rem 0;
  background: #f5f7fa;
}

.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 2rem;
}

.article-wrapper {
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.article-header {
  padding: 2rem 3rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.breadcrumb {
  margin-bottom: 1.5rem;
  font-size: 0.9rem;
  opacity: 0.9;
}

.breadcrumb a {
  color: white;
  text-decoration: none;
  transition: opacity 0.3s;
}

.breadcrumb a:hover {
  opacity: 0.8;
}

.separator {
  margin: 0 0.5rem;
}

.current {
  opacity: 0.8;
}

.article-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  line-height: 1.3;
}

.article-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.meta-left {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.95rem;
  opacity: 0.95;
}

.meta-item .icon {
  width: 18px;
  height: 18px;
}

.action-buttons {
  display: flex;
  gap: 0.75rem;
}

.btn-edit,
.btn-delete {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 1rem;
  border: 2px solid rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border-radius: 8px;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  backdrop-filter: blur(10px);
}

.btn-edit:hover,
.btn-delete:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.5);
  transform: translateY(-2px);
}

.btn-edit .icon,
.btn-delete .icon {
  width: 16px;
  height: 16px;
}

.article-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.category-badge {
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.2);
  border: 2px solid rgba(255, 255, 255, 0.3);
  color: white;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
  backdrop-filter: blur(10px);
}

.tag-badge {
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 255, 255, 0.2);
  color: white;
  border-radius: 20px;
  font-size: 0.9rem;
  backdrop-filter: blur(10px);
}

.article-content {
  padding: 3rem;
  font-size: 1.05rem;
  line-height: 1.8;
  color: #2c3e50;
}

.article-footer {
  padding: 2rem 3rem;
  background: #f8f9fa;
  border-top: 1px solid #e9ecef;
}

.update-info {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
  text-align: center;
}

.navigation-buttons {
  display: flex;
  justify-content: center;
}

.btn-back {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 2rem;
  background: linear-gradient(135deg, #42b883 0%, #35495e 100%);
  color: white;
  border-radius: 24px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s;
}

.btn-back:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(66, 184, 131, 0.4);
}

.btn-back .icon {
  width: 18px;
  height: 18px;
}

.not-found {
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.08);
}

.not-found-icon {
  width: 100px;
  height: 100px;
  color: #ddd;
  margin: 0 auto 1.5rem;
}

.not-found h2 {
  font-size: 2rem;
  color: #2c3e50;
  margin-bottom: 0.75rem;
}

.not-found p {
  color: #999;
  margin-bottom: 2rem;
  font-size: 1.1rem;
}

.btn-home {
  display: inline-block;
  padding: 0.75rem 2rem;
  background: linear-gradient(135deg, #42b883 0%, #35495e 100%);
  color: white;
  border-radius: 24px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s;
}

.btn-home:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(66, 184, 131, 0.4);
}

@media (max-width: 768px) {
  .container {
    padding: 0 1rem;
  }

  .article-header {
    padding: 1.5rem 1.5rem;
  }

  .article-title {
    font-size: 1.75rem;
  }

  .article-meta {
    flex-direction: column;
    align-items: flex-start;
  }

  .action-buttons {
    width: 100%;
  }

  .btn-edit,
  .btn-delete {
    flex: 1;
    justify-content: center;
  }

  .article-content {
    padding: 2rem 1.5rem;
  }

  .article-footer {
    padding: 1.5rem;
  }
}
</style>

<style>
/* Markdown样式 */
.markdown-body {
  word-wrap: break-word;
}

.markdown-body h1,
.markdown-body h2,
.markdown-body h3,
.markdown-body h4,
.markdown-body h5,
.markdown-body h6 {
  margin-top: 2rem;
  margin-bottom: 1rem;
  font-weight: 600;
  line-height: 1.4;
  color: #2c3e50;
}

.markdown-body h1 {
  font-size: 2rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #e9ecef;
}

.markdown-body h2 {
  font-size: 1.6rem;
  padding-bottom: 0.4rem;
  border-bottom: 1px solid #e9ecef;
}

.markdown-body h3 {
  font-size: 1.3rem;
}

.markdown-body h4 {
  font-size: 1.1rem;
}

.markdown-body p {
  margin-bottom: 1.25rem;
}

.markdown-body ul,
.markdown-body ol {
  margin-bottom: 1.25rem;
  padding-left: 2rem;
}

.markdown-body li {
  margin-bottom: 0.5rem;
}

.markdown-body code {
  background: #f5f5f5;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  font-size: 0.95em;
  color: #e83e8c;
  font-family: 'Courier New', Courier, monospace;
}

.markdown-body pre {
  background: #2c3e50;
  color: #f8f8f2;
  padding: 1.25rem;
  border-radius: 8px;
  overflow-x: auto;
  margin-bottom: 1.25rem;
  line-height: 1.6;
}

.markdown-body pre code {
  background: transparent;
  color: inherit;
  padding: 0;
  font-size: 0.9rem;
}

.markdown-body blockquote {
  border-left: 4px solid #42b883;
  padding-left: 1rem;
  margin: 1.25rem 0;
  color: #666;
  background: #f8f9fa;
  padding: 1rem 1rem 1rem 1.5rem;
  border-radius: 4px;
}

.markdown-body a {
  color: #42b883;
  text-decoration: none;
  transition: color 0.3s;
}

.markdown-body a:hover {
  color: #35495e;
  text-decoration: underline;
}

.markdown-body img {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  margin: 1.25rem 0;
}

.markdown-body table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 1.25rem;
  overflow-x: auto;
  display: block;
}

.markdown-body th,
.markdown-body td {
  border: 1px solid #e9ecef;
  padding: 0.75rem;
  text-align: left;
}

.markdown-body th {
  background: #f8f9fa;
  font-weight: 600;
}

.markdown-body hr {
  border: none;
  border-top: 2px solid #e9ecef;
  margin: 2rem 0;
}
</style>


