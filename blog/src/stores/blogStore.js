import { reactive } from 'vue'

// 模拟初始数据
const INITIAL_POSTS = [
  {
    id: 1,
    title: '欢迎来到我的博客',
    content: '# 欢迎来到我的博客\n\n这是我的第一篇博客文章。\n\n## 关于我\n\n我是一个热爱编程的开发者，喜欢分享技术心得。\n\n## 博客主题\n\n- Vue.js开发\n- JavaScript技术\n- Web前端设计\n- 编程经验分享',
    excerpt: '这是我的第一篇博客文章，欢迎来到我的技术博客！',
    author: 'Admin',
    createdAt: '2025-12-18',
    updatedAt: '2025-12-18',
    category: '随笔',
    tags: ['博客', '介绍'],
    views: 128
  },
  {
    id: 2,
    title: 'Vue 3 组合式API完全指南',
    content: '# Vue 3 组合式API完全指南\n\nVue 3引入了组合式API（Composition API），这是一个全新的编程范式。\n\n## 什么是组合式API？\n\n组合式API允许我们以函数的方式组织组件逻辑。\n\n```javascript\nimport { ref, computed } from \'vue\'\n\nexport default {\n  setup() {\n    const count = ref(0)\n    const double = computed(() => count.value * 2)\n    \n    return { count, double }\n  }\n}\n```\n\n## 优势\n\n1. 更好的逻辑复用\n2. 更灵活的代码组织\n3. 更好的类型推断',
    excerpt: '深入了解Vue 3的组合式API，掌握现代Vue开发的核心技术。',
    author: 'Admin',
    createdAt: '2025-12-17',
    updatedAt: '2025-12-17',
    category: '技术',
    tags: ['Vue', 'JavaScript', '前端'],
    views: 256
  },
  {
    id: 3,
    title: 'JavaScript异步编程指南',
    content: '# JavaScript异步编程指南\n\n异步编程是JavaScript中最重要的概念之一。\n\n## Promise\n\nPromise是处理异步操作的强大工具。\n\n```javascript\nfetch(\'/api/data\')\n  .then(response => response.json())\n  .then(data => console.log(data))\n  .catch(error => console.error(error))\n```\n\n## Async/Await\n\nAsync/Await让异步代码看起来像同步代码。\n\n```javascript\nasync function fetchData() {\n  try {\n    const response = await fetch(\'/api/data\')\n    const data = await response.json()\n    return data\n  } catch (error) {\n    console.error(error)\n  }\n}\n```',
    excerpt: '全面掌握JavaScript异步编程，从Promise到Async/Await。',
    author: 'Admin',
    createdAt: '2025-12-16',
    updatedAt: '2025-12-16',
    category: '技术',
    tags: ['JavaScript', '异步编程'],
    views: 189
  }
]

// 从localStorage加载数据，如果没有则使用初始数据
function loadPosts() {
  const saved = localStorage.getItem('blog_posts')
  if (saved) {
    try {
      return JSON.parse(saved)
    } catch (e) {
      return [...INITIAL_POSTS]
    }
  }
  return [...INITIAL_POSTS]
}

// 保存数据到localStorage
function savePosts(posts) {
  localStorage.setItem('blog_posts', JSON.stringify(posts))
}

// 创建响应式状态
export const blogStore = reactive({
  posts: loadPosts(),
  searchQuery: '',
  selectedCategory: '',
  selectedTag: '',

  // 获取所有文章
  getAllPosts() {
    return this.posts
  },

  // 根据ID获取文章
  getPostById(id) {
    return this.posts.find(post => post.id === parseInt(id))
  },

  // 获取过滤后的文章
  getFilteredPosts() {
    let filtered = [...this.posts]

    // 按搜索关键词过滤
    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase()
      filtered = filtered.filter(post => 
        post.title.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query)
      )
    }

    // 按分类过滤
    if (this.selectedCategory) {
      filtered = filtered.filter(post => post.category === this.selectedCategory)
    }

    // 按标签过滤
    if (this.selectedTag) {
      filtered = filtered.filter(post => post.tags.includes(this.selectedTag))
    }

    // 按日期排序（最新的在前）
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

    return filtered
  },

  // 获取所有分类
  getCategories() {
    const categories = [...new Set(this.posts.map(post => post.category))]
    return categories
  },

  // 获取所有标签
  getTags() {
    const tags = new Set()
    this.posts.forEach(post => {
      post.tags.forEach(tag => tags.add(tag))
    })
    return Array.from(tags)
  },

  // 创建新文章
  createPost(post) {
    const newPost = {
      ...post,
      id: Math.max(...this.posts.map(p => p.id), 0) + 1,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      views: 0
    }
    this.posts.unshift(newPost)
    savePosts(this.posts)
    return newPost
  },

  // 更新文章
  updatePost(id, updatedPost) {
    const index = this.posts.findIndex(post => post.id === parseInt(id))
    if (index !== -1) {
      this.posts[index] = {
        ...this.posts[index],
        ...updatedPost,
        updatedAt: new Date().toISOString().split('T')[0]
      }
      savePosts(this.posts)
      return this.posts[index]
    }
    return null
  },

  // 删除文章
  deletePost(id) {
    const index = this.posts.findIndex(post => post.id === parseInt(id))
    if (index !== -1) {
      this.posts.splice(index, 1)
      savePosts(this.posts)
      return true
    }
    return false
  },

  // 增加浏览量
  incrementViews(id) {
    const post = this.getPostById(id)
    if (post) {
      post.views++
      savePosts(this.posts)
    }
  },

  // 设置搜索关键词
  setSearchQuery(query) {
    this.searchQuery = query
  },

  // 设置选中的分类
  setSelectedCategory(category) {
    this.selectedCategory = category
  },

  // 设置选中的标签
  setSelectedTag(tag) {
    this.selectedTag = tag
  },

  // 清除所有过滤
  clearFilters() {
    this.searchQuery = ''
    this.selectedCategory = ''
    this.selectedTag = ''
  }
})












