<template>
  <div class="blog-editor-page">
    <div class="container">
      <div class="editor-wrapper">
        <!-- 页面标题 -->
        <div class="page-header">
          <h1 class="page-title">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            {{ isEditMode ? '编辑文章' : '创建新文章' }}
          </h1>
          <nav class="breadcrumb">
            <router-link to="/">首页</router-link>
            <span class="separator">/</span>
            <span class="current">{{ isEditMode ? '编辑文章' : '创建新文章' }}</span>
          </nav>
        </div>

        <!-- 文章表单 -->
        <form @submit.prevent="handleSubmit" class="editor-form">
          <!-- 基本信息 -->
          <div class="form-section">
            <h3 class="section-title">基本信息</h3>
            
            <div class="form-group">
              <label class="form-label">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
                文章标题 <span class="required">*</span>
              </label>
              <input
                v-model="formData.title"
                type="text"
                class="form-input"
                placeholder="输入一个吸引人的标题..."
                required
              />
            </div>

            <div class="form-group">
              <label class="form-label">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7" />
                </svg>
                文章摘要 <span class="required">*</span>
              </label>
              <textarea
                v-model="formData.excerpt"
                class="form-textarea"
                placeholder="简短描述文章内容（将显示在文章列表中）..."
                rows="3"
                required
              ></textarea>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label">
                  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                  分类 <span class="required">*</span>
                </label>
                <input
                  v-model="formData.category"
                  type="text"
                  class="form-input"
                  placeholder="例如：技术、生活、随笔"
                  list="category-list"
                  required
                />
                <datalist id="category-list">
                  <option v-for="cat in existingCategories" :key="cat" :value="cat"></option>
                </datalist>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
                标签 <span class="hint">（用逗号分隔）</span>
              </label>
              <input
                v-model="tagsInput"
                type="text"
                class="form-input"
                placeholder="例如：Vue, JavaScript, 前端"
              />
              <div v-if="formData.tags.length > 0" class="tag-preview">
                <span v-for="(tag, index) in formData.tags" :key="index" class="tag-item">
                  #{{ tag }}
                  <button type="button" @click="removeTag(index)" class="tag-remove">×</button>
                </span>
              </div>
            </div>
          </div>

          <!-- 文章内容 -->
          <div class="form-section">
            <h3 class="section-title">文章内容 <span class="required">*</span></h3>
            <MarkdownEditor v-model="formData.content" />
          </div>

          <!-- 操作按钮 -->
          <div class="form-actions">
            <button type="button" @click="goBack" class="btn btn-cancel">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
              取消
            </button>
            <button type="submit" class="btn btn-submit">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              {{ isEditMode ? '更新文章' : '发布文章' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { blogStore } from '../stores/blogStore'
import { userStore } from '../stores/userStore'
import MarkdownEditor from '../components/MarkdownEditor.vue'

const route = useRoute()
const router = useRouter()

const isEditMode = computed(() => !!route.params.id)
const isLoggedIn = computed(() => userStore.isLoggedIn())

const formData = ref({
  title: '',
  excerpt: '',
  content: '',
  author: 'Admin',
  category: '',
  tags: []
})

const tagsInput = ref('')

const existingCategories = computed(() => blogStore.getCategories())

// 监听标签输入
watch(tagsInput, (value) => {
  formData.value.tags = value
    .split(',')
    .map(tag => tag.trim())
    .filter(tag => tag.length > 0)
})

// 如果是编辑模式，加载文章数据
onMounted(() => {
  // 检查登录状态
  if (!isLoggedIn.value) {
    router.push({ name: 'login', query: { redirect: route.fullPath } })
    return
  }

  if (isEditMode.value) {
    const post = blogStore.getPostById(route.params.id)
    if (!post) {
      // 文章不存在，返回首页
      router.push('/')
      return
    }

    // 检查是否是文章作者
    if (post.author !== userStore.user?.username) {
      alert('您没有权限编辑这篇文章')
      router.push(`/post/${route.params.id}`)
      return
    }

    formData.value = {
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      author: post.author,
      category: post.category,
      tags: [...post.tags]
    }
    tagsInput.value = post.tags.join(', ')
  } else {
    // 创建模式，设置作者为当前登录用户
    formData.value.author = userStore.user?.username || 'Admin'
  }
})

const removeTag = (index) => {
  formData.value.tags.splice(index, 1)
  tagsInput.value = formData.value.tags.join(', ')
}

const handleSubmit = () => {
  // 再次检查登录状态
  if (!isLoggedIn.value) {
    alert('请先登录')
    router.push({ name: 'login', query: { redirect: route.fullPath } })
    return
  }

  if (!formData.value.title || !formData.value.excerpt || !formData.value.content) {
    alert('请填写所有必填项！')
    return
  }

  // 确保作者是当前登录用户
  const postData = {
    title: formData.value.title,
    excerpt: formData.value.excerpt,
    content: formData.value.content,
    author: userStore.user?.username || formData.value.author,
    category: formData.value.category,
    tags: formData.value.tags
  }

  if (isEditMode.value) {
    // 再次检查权限
    const post = blogStore.getPostById(route.params.id)
    if (!post || post.author !== userStore.user?.username) {
      alert('您没有权限编辑这篇文章')
      router.push(`/post/${route.params.id}`)
      return
    }

    // 更新文章
    blogStore.updatePost(route.params.id, postData)
    alert('文章更新成功！')
    router.push(`/post/${route.params.id}`)
  } else {
    // 创建新文章
    const newPost = blogStore.createPost(postData)
    alert('文章发布成功！')
    router.push(`/post/${newPost.id}`)
  }
}

const goBack = () => {
  if (confirm('确定要离开吗？未保存的更改将丢失。')) {
    router.back()
  }
}
</script>

<style scoped>
.blog-editor-page {
  min-height: calc(100vh - 64px);
  padding: 2rem 0;
  background: #f5f7fa;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.editor-wrapper {
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.page-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem 3rem;
}

.page-title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.page-title .icon {
  width: 32px;
  height: 32px;
}

.breadcrumb {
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

.editor-form {
  padding: 3rem;
}

.form-section {
  margin-bottom: 3rem;
}

.section-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 1.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid #e9ecef;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.form-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-size: 0.95rem;
}

.form-label .icon {
  width: 18px;
  height: 18px;
  color: #42b883;
}

.required {
  color: #e74c3c;
}

.hint {
  color: #999;
  font-weight: 400;
  font-size: 0.85rem;
}

.form-input,
.form-textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s;
  outline: none;
  font-family: inherit;
}

.form-input:focus,
.form-textarea:focus {
  border-color: #42b883;
  box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.1);
}

.form-textarea {
  resize: vertical;
  line-height: 1.6;
}

.tag-preview {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.tag-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: #42b883;
  color: white;
  border-radius: 20px;
  font-size: 0.9rem;
}

.tag-remove {
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  line-height: 1;
  transition: background 0.3s;
}

.tag-remove:hover {
  background: rgba(255, 255, 255, 0.3);
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  padding-top: 2rem;
  border-top: 2px solid #e9ecef;
}

.btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 2rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.btn .icon {
  width: 20px;
  height: 20px;
}

.btn-cancel {
  background: #e9ecef;
  color: #666;
}

.btn-cancel:hover {
  background: #dee2e6;
  transform: translateY(-2px);
}

.btn-submit {
  background: linear-gradient(135deg, #42b883 0%, #35495e 100%);
  color: white;
}

.btn-submit:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(66, 184, 131, 0.4);
}

@media (max-width: 768px) {
  .container {
    padding: 0 1rem;
  }

  .page-header {
    padding: 1.5rem;
  }

  .page-title {
    font-size: 1.5rem;
  }

  .editor-form {
    padding: 2rem 1.5rem;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .form-actions {
    flex-direction: column;
  }

  .btn {
    width: 100%;
    justify-content: center;
  }
}
</style>

