<template>
  <div class="about-page">
    <div class="container">
      <div class="about-card">
        <div class="about-header">
          <div class="avatar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h1 class="about-title">关于我</h1>
          <p class="about-subtitle">热爱编程，喜欢分享</p>
        </div>

        <div class="about-content">
          <section class="content-section">
            <h2 class="section-title">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              简介
            </h2>
            <p>
              这是一个基于 Vue 3 构建的现代化博客系统，支持 Markdown 编辑、文章分类、标签管理等功能。
              本项目旨在提供一个简洁、优雅的博客解决方案。
            </p>
          </section>

          <section class="content-section">
            <h2 class="section-title">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              技术栈
            </h2>
            <div class="tech-stack">
              <span class="tech-badge">Vue 3</span>
              <span class="tech-badge">Vue Router</span>
              <span class="tech-badge">Marked</span>
              <span class="tech-badge">Vite</span>
              <span class="tech-badge">JavaScript</span>
              <span class="tech-badge">CSS3</span>
            </div>
          </section>

          <section class="content-section">
            <h2 class="section-title">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              功能特性
            </h2>
            <ul class="feature-list">
              <li>✨ 支持 Markdown 编辑和预览</li>
              <li>🏷️ 文章分类和标签管理</li>
              <li>🔍 文章搜索和过滤功能</li>
              <li>📱 响应式设计，支持移动端</li>
              <li>💾 本地存储，无需后端</li>
              <li>🎨 现代化的UI设计</li>
              <li>⚡ 快速的性能体验</li>
            </ul>
          </section>

          <section class="content-section">
            <h2 class="section-title">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              联系方式
            </h2>
            <div class="contact-info">
              <p>📧 Email: admin@example.com</p>
              <p>🌐 GitHub: github.com/yourusername</p>
              <p>💼 Website: yourwebsite.com</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.about-page {
  min-height: calc(100vh - 64px);
  padding: 2rem 0;
  background: #f5f7fa;
}

.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 2rem;
}

.about-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.about-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 3rem;
  text-align: center;
}

.avatar {
  width: 120px;
  height: 120px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  margin: 0 auto 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10px);
  border: 4px solid rgba(255, 255, 255, 0.3);
}

.avatar svg {
  width: 60px;
  height: 60px;
}

.about-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.about-subtitle {
  font-size: 1.2rem;
  opacity: 0.9;
}

.about-content {
  padding: 3rem;
}

.content-section {
  margin-bottom: 3rem;
}

.content-section:last-child {
  margin-bottom: 0;
}

.section-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.section-title .icon {
  width: 24px;
  height: 24px;
  color: #42b883;
}

.content-section p {
  color: #666;
  line-height: 1.8;
  font-size: 1.05rem;
}

.tech-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.tech-badge {
  padding: 0.6rem 1.25rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 24px;
  font-size: 0.95rem;
  font-weight: 600;
}

.feature-list {
  list-style: none;
  padding: 0;
}

.feature-list li {
  padding: 0.75rem 0;
  color: #666;
  font-size: 1.05rem;
  border-bottom: 1px solid #f0f0f0;
  transition: all 0.3s;
}

.feature-list li:last-child {
  border-bottom: none;
}

.feature-list li:hover {
  color: #42b883;
  padding-left: 1rem;
}

.contact-info p {
  margin-bottom: 0.75rem;
}

@media (max-width: 768px) {
  .container {
    padding: 0 1rem;
  }

  .about-header {
    padding: 3rem 2rem;
  }

  .about-title {
    font-size: 2rem;
  }

  .about-content {
    padding: 2rem 1.5rem;
  }

  .avatar {
    width: 100px;
    height: 100px;
  }

  .avatar svg {
    width: 50px;
    height: 50px;
  }
}
</style>












