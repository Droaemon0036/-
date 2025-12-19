<template>
  <div class="markdown-editor">
    <div class="editor-toolbar">
      <button @click="insertBold" class="toolbar-btn" title="粗体">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 4h8a4 4 0 014 4 4 4 0 01-4 4H6z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 12h9a4 4 0 014 4 4 4 0 01-4 4H6z" />
        </svg>
      </button>
      <button @click="insertItalic" class="toolbar-btn" title="斜体">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 4h4M14 20h-4m1-16l-3 16" />
        </svg>
      </button>
      <button @click="insertHeading" class="toolbar-btn" title="标题">
        <strong>H</strong>
      </button>
      <button @click="insertLink" class="toolbar-btn" title="链接">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
        </svg>
      </button>
      <button @click="insertCode" class="toolbar-btn" title="代码块">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      </button>
      <button @click="insertList" class="toolbar-btn" title="列表">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <button @click="insertQuote" class="toolbar-btn" title="引用">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
        </svg>
      </button>

      <div class="toolbar-divider"></div>

      <button @click="togglePreview" class="toolbar-btn" :class="{ active: showPreview }" title="预览">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      </button>
    </div>

    <div class="editor-container" :class="{ 'split-view': showPreview }">
      <div class="editor-pane">
        <textarea
          ref="textarea"
          v-model="content"
          @input="handleInput"
          class="editor-textarea"
          placeholder="在这里用 Markdown 格式写作..."
        ></textarea>
      </div>

      <div v-if="showPreview" class="preview-pane">
        <div class="preview-content markdown-body" v-html="renderedContent"></div>
      </div>
    </div>

    <div class="editor-footer">
      <div class="word-count">
        字数：{{ wordCount }} | 行数：{{ lineCount }}
      </div>
      <a href="https://markdown.com.cn/" target="_blank" class="markdown-guide">
        Markdown 语法指南
      </a>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { marked } from 'marked'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue'])

const content = ref(props.modelValue)
const textarea = ref(null)
const showPreview = ref(false)

watch(() => props.modelValue, (newValue) => {
  content.value = newValue
})

const handleInput = () => {
  emit('update:modelValue', content.value)
}

const renderedContent = computed(() => {
  return marked(content.value, {
    breaks: true,
    gfm: true
  })
})

const wordCount = computed(() => {
  return content.value.replace(/\s/g, '').length
})

const lineCount = computed(() => {
  return content.value.split('\n').length
})

const insertText = (before, after = '', placeholder = '') => {
  const textareaEl = textarea.value
  const start = textareaEl.selectionStart
  const end = textareaEl.selectionEnd
  const selectedText = content.value.substring(start, end) || placeholder
  const newText = before + selectedText + after
  
  content.value = content.value.substring(0, start) + newText + content.value.substring(end)
  emit('update:modelValue', content.value)
  
  // 重新聚焦并选中插入的文本
  setTimeout(() => {
    textareaEl.focus()
    textareaEl.setSelectionRange(start + before.length, start + before.length + selectedText.length)
  }, 0)
}

const insertBold = () => {
  insertText('**', '**', '粗体文本')
}

const insertItalic = () => {
  insertText('*', '*', '斜体文本')
}

const insertHeading = () => {
  insertText('## ', '', '标题')
}

const insertLink = () => {
  insertText('[', '](url)', '链接文本')
}

const insertCode = () => {
  insertText('```\n', '\n```', '代码')
}

const insertList = () => {
  insertText('- ', '', '列表项')
}

const insertQuote = () => {
  insertText('> ', '', '引用文本')
}

const togglePreview = () => {
  showPreview.value = !showPreview.value
}
</script>

<style scoped>
.markdown-editor {
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  overflow: hidden;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.editor-toolbar {
  display: flex;
  gap: 0.5rem;
  padding: 1rem;
  background: #f8f9fa;
  border-bottom: 2px solid #e0e0e0;
  flex-wrap: wrap;
}

.toolbar-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
  color: #2c3e50;
}

.toolbar-btn:hover {
  background: #e9ecef;
  color: #42b883;
}

.toolbar-btn.active {
  background: #42b883;
  color: white;
}

.toolbar-btn svg {
  width: 18px;
  height: 18px;
}

.toolbar-divider {
  width: 1px;
  background: #e0e0e0;
  margin: 0 0.25rem;
}

.editor-container {
  display: grid;
  grid-template-columns: 1fr;
  min-height: 500px;
}

.editor-container.split-view {
  grid-template-columns: 1fr 1fr;
}

.editor-pane,
.preview-pane {
  overflow-y: auto;
}

.editor-pane {
  border-right: 1px solid #e0e0e0;
}

.editor-textarea {
  width: 100%;
  height: 100%;
  min-height: 500px;
  padding: 1.5rem;
  border: none;
  outline: none;
  font-family: 'Courier New', Courier, monospace;
  font-size: 1rem;
  line-height: 1.8;
  resize: vertical;
  color: #2c3e50;
}

.editor-textarea::placeholder {
  color: #999;
}

.preview-pane {
  background: #fafafa;
  padding: 1.5rem;
}

.preview-content {
  max-width: 100%;
  word-wrap: break-word;
}

.editor-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  background: #f8f9fa;
  border-top: 1px solid #e0e0e0;
  font-size: 0.85rem;
  color: #666;
}

.markdown-guide {
  color: #42b883;
  text-decoration: none;
  transition: color 0.3s;
}

.markdown-guide:hover {
  color: #35495e;
  text-decoration: underline;
}

@media (max-width: 768px) {
  .editor-container.split-view {
    grid-template-columns: 1fr;
  }

  .editor-pane {
    border-right: none;
    border-bottom: 1px solid #e0e0e0;
  }

  .toolbar-btn {
    width: 32px;
    height: 32px;
  }
}
</style>

