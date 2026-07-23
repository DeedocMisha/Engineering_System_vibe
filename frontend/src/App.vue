<script setup lang="ts">
import { computed, ref, reactive } from 'vue'

type Message = {
  role: 'user' | 'assistant' | 'system'
  text: string
  time: string
}

type SearchResult = {
  id: string
  content: string
  fullContent?: string
  score?: number
  source?: string
  documentId?: string
}

const currentPage = ref<'login' | 'chat' | 'search' | 'ingestion'>('login')
const loginError = ref('')
const isLoggedIn = ref(false)

const credentials = reactive({ email: '', password: '' })
const messages = ref<Message[]>([])
const userQuestion = ref('')
const analysisDurationSec = ref('60')
const chatLoading = ref(false)
const apiError = ref('')

const searchQuery = ref('')
const searchLoading = ref(false)
const searchResults = ref<SearchResult[]>([])
const searchError = ref('')

const ingestionResult = ref<any>(null)
const ingestionLoading = ref(false)
const ingestionError = ref('')

const apiBase = import.meta.env.VITE_API_BASE_URL ?? ''

const textareaRef = ref<HTMLTextAreaElement | null>(null)

const activePageLabel = computed(() => {
  if (!isLoggedIn.value) return 'Вход'
  return currentPage.value === 'chat' ? 'Chat' : currentPage.value === 'search' ? 'Search' : 'Ingestion'
})

const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

const authToken = () => localStorage.getItem('token') ?? ''

const authHeaders = (additionalHeaders: Record<string, string> = {}) => ({
  ...additionalHeaders,
  Authorization: `Bearer ${authToken()}`,
})

function autoResize() {
  const textarea = textareaRef.value
  if (!textarea) return
  textarea.style.height = 'auto'
  const newHeight = Math.min(textarea.scrollHeight, 200)
  textarea.style.height = `${newHeight}px`
  textarea.style.overflowY = textarea.scrollHeight > 200 ? 'auto' : 'hidden'
}

function resetTextareaHeight() {
  const textarea = textareaRef.value
  if (textarea) {
    textarea.style.height = 'auto'
    textarea.style.overflowY = 'hidden'
  }
}

// Функция для извлечения текста из любого формата ответа
function extractTextFromResponse(data: any): string {
  // Если строка — возвращаем как есть
  if (typeof data === 'string') return data

  // Если есть content (формат { type: "text", content: "..." })
  if (data.content) return data.content

  // Если есть result
  if (data.result) return data.result

  // Если есть answer
  if (data.answer) return data.answer

  // Если есть text
  if (data.text) return data.text

  // Если есть message
  if (data.message) return data.message

  // Иначе — JSON
  return JSON.stringify(data, null, 2)
}

if (authToken()) {
  isLoggedIn.value = true
  currentPage.value = 'chat'
  messages.value = [{
    role: 'system',
    text: 'Привет! Вы авторизованы. Задайте вопрос, и я постараюсь помочь.',
    time: now(),
  }]
}

async function login() {
  loginError.value = ''
  if (!credentials.email.trim() || !credentials.password.trim()) {
    loginError.value = 'Введите email и пароль'
    return
  }

  try {
    const response = await fetch(`${apiBase}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: credentials.email, password: credentials.password }),
    })

    if (!response.ok) {
      const text = await response.text()
      throw new Error(text || response.statusText)
    }

    const data = await response.json()
    localStorage.setItem('token', data.access_token)
    isLoggedIn.value = true
    currentPage.value = 'chat'
    messages.value = [{
      role: 'system',
      text: 'Вы вошли. Задайте вопрос, и я постараюсь помочь.',
      time: now(),
    }]
  } catch (error: any) {
    loginError.value = error?.message || 'Ошибка входа'
  }
}

async function logout() {
  try {
    await fetch(`${apiBase}/auth/logout`, {
      method: 'POST',
      headers: authHeaders(),
    })
  } catch {
    // ignore
  } finally {
    localStorage.removeItem('token')
    isLoggedIn.value = false
    currentPage.value = 'login'
    messages.value = []
    searchResults.value = []
    ingestionResult.value = null
  }
}
async function sendMessage() {
  apiError.value = ''
  if (!userQuestion.value.trim()) return

  const question = userQuestion.value.trim()
  userQuestion.value = ''
  resetTextareaHeight()

  messages.value.push({ role: 'user', text: question, time: now() })
  chatLoading.value = true

  const durationMs = (parseFloat(analysisDurationSec.value) || 60) * 1000

  try {
    // Используем /getData вместо /run и mode: 'chat'
    const response = await fetch(`${apiBase}/getData`, {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({
        query: question,
        mode: 'chat',        // ← режим чата
        durationMs: durationMs
      }),
    })

    if (!response.ok) {
      const text = await response.text()
      throw new Error(text || response.statusText)
    }

    const data = await response.json()
    const assistantText = extractTextFromResponse(data)

    messages.value.push({ role: 'assistant', text: assistantText, time: now() })
  } catch (error: any) {
    apiError.value = error?.message || 'Ошибка при запросе к серверу'
    messages.value.push({ role: 'assistant', text: '❌ Не удалось получить ответ от сервера.', time: now() })
  } finally {
    chatLoading.value = false
  }
}

async function runSearch() {
  searchError.value = ''
  searchResults.value = []
  if (!searchQuery.value.trim()) {
    searchError.value = 'Введите поисковый запрос'
    return
  }

  searchLoading.value = true

  try {
    const response = await fetch(`${apiBase}/retrieval/search`, {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ query: searchQuery.value.trim(), limit: 8 }),
    })

    if (!response.ok) {
      const text = await response.text()
      throw new Error(text || response.statusText)
    }

    const data = await response.json()
    searchResults.value = Array.isArray(data.results) ? data.results : []
  } catch (error: any) {
    searchError.value = error?.message || 'Ошибка при поиске'
  } finally {
    searchLoading.value = false
  }
}

async function runIngestion() {
  ingestionError.value = ''
  ingestionResult.value = null
  ingestionLoading.value = true

  try {
    const response = await fetch(`${apiBase}/parser`, {
      method: 'GET',
      headers: authHeaders(),
    })

    if (!response.ok) {
      const text = await response.text()
      throw new Error(text || response.statusText)
    }

    ingestionResult.value = await response.json()
  } catch (error: any) {
    ingestionError.value = error?.message || 'Ошибка при запуске парсера'
  } finally {
    ingestionLoading.value = false
  }
}
</script>

<template>
  <main class="app-shell">
    <aside class="sidebar">
      <div class="sidebar-header">
        <h1>Engineering System</h1>
        <div class="status-badge">
          <span class="dot" :class="{ active: isLoggedIn }"></span>
          {{ isLoggedIn ? 'В сети' : 'Офлайн' }}
        </div>
      </div>

      <nav class="nav-menu">
        <button @click="currentPage = 'chat'" :disabled="!isLoggedIn" :class="{ active: currentPage === 'chat' }">
          <span>💬</span> Chat
        </button>
        <button @click="currentPage = 'search'" :disabled="!isLoggedIn" :class="{ active: currentPage === 'search' }">
          <span>🔍</span> Search
        </button>
        <button @click="currentPage = 'ingestion'" :disabled="!isLoggedIn" :class="{ active: currentPage === 'ingestion' }">
          <span>📄</span> Ingestion
        </button>
      </nav>

      <div class="sidebar-footer">
        <button v-if="isLoggedIn" @click="logout" class="logout-btn">Выйти</button>
        <p class="endpoint-hint">/auth · /run · /search · /parser</p>
      </div>
    </aside>

    <section class="content-area">
      <div v-if="!isLoggedIn" class="login-container">
        <div class="login-box">
          <h2>Вход в систему</h2>
          <div class="input-group">
            <label>Email</label>
            <input v-model="credentials.email" type="email" placeholder="name@example.com" />
          </div>
          <div class="input-group">
            <label>Пароль</label>
            <input v-model="credentials.password" type="password" placeholder="••••••••" />
          </div>
          <button class="btn-primary" @click="login">Войти</button>
          <p v-if="loginError" class="error-msg">{{ loginError }}</p>
        </div>
      </div>

      <div v-else class="app-interface">
        <header class="page-header">
          <h2>{{ activePageLabel }}</h2>
          <p class="description">
            {{ currentPage === 'chat' ? 'Диалог с ассистентом через /run' :
               currentPage === 'search' ? 'Поиск по базе знаний /retrieval/search' :
               'Запуск парсера документов /parser' }}
          </p>
        </header>

        <!-- Chat View -->
        <div v-if="currentPage === 'chat'" class="chat-container">
          <div class="message-list">
            <div v-for="(msg, idx) in messages" :key="idx" class="message" :class="msg.role">
              <div class="message-header">
                <strong>{{ msg.role === 'user' ? 'Вы' : msg.role === 'assistant' ? 'Ассистент' : 'Система' }}</strong>
                <time>{{ msg.time }}</time>
              </div>
              <div class="message-content" v-html="msg.text.replace(/\n/g, '<br>')"></div>
            </div>
            <div v-if="chatLoading" class="message assistant">
              <div class="message-header">
                <strong>Ассистент</strong>
                <time>{{ now() }}</time>
              </div>
              <div class="message-content typing">⏳ Обработка запроса...</div>
            </div>
          </div>

          <div class="chat-input-wrapper">
            <div class="duration-selector">
              <label>⏱️ Время (сек):</label>
              <input
                type="number"
                v-model="analysisDurationSec"
                placeholder="60"
                min="0.1"
                max="300"
                step="0.5"
              />
            </div>

            <div class="input-area">
              <textarea
                ref="textareaRef"
                v-model="userQuestion"
                placeholder="Задайте вопрос..."
                rows="1"
                @input="autoResize"
                @keyup.enter.exact.prevent="sendMessage"
              ></textarea>
              <button @click="sendMessage" :disabled="chatLoading" class="btn-primary">
                {{ chatLoading ? '...' : '→' }}
              </button>
            </div>
          </div>
          <p v-if="apiError" class="error-msg">{{ apiError }}</p>
        </div>

        <!-- Search View -->
        <div v-if="currentPage === 'search'" class="search-container">
          <div class="search-bar">
            <input v-model="searchQuery" type="text" placeholder="Поиск..." @keyup.enter="runSearch" />
            <button @click="runSearch" :disabled="searchLoading" class="btn-primary">Найти</button>
          </div>
          <p v-if="searchError" class="error-msg">{{ searchError }}</p>

          <div class="results-list">
            <div v-for="item in searchResults" :key="item.id" class="result-item">
              <h4>{{ item.source || item.documentId || 'Документ' }}</h4>
              <p>{{ item.content }}</p>
              <span class="score">Релевантность: {{ ((item.score || 0) * 100).toFixed(1) }}%</span>
            </div>
          </div>
        </div>

        <!-- Ingestion View -->
        <div v-if="currentPage === 'ingestion'" class="ingestion-container">
          <button @click="runIngestion" :disabled="ingestionLoading" class="btn-primary">
            {{ ingestionLoading ? 'Выполняется...' : 'Запустить парсер' }}
          </button>
          <p v-if="ingestionError" class="error-msg">{{ ingestionError }}</p>
          <pre v-if="ingestionResult" class="json-output">{{ JSON.stringify(ingestionResult, null, 2) }}</pre>
        </div>
      </div>
    </section>
  </main>
</template>

<style>
html, body, #app {
  margin: 0 !important;
  padding: 0 !important;
  background-color: #1e1e1e !important;
}
</style>

<style scoped>
* {
  box-sizing: border-box;
}

.app-shell {
  display: flex;
  min-height: 100vh;
  background-color: #1e1e1e;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  color: #e1e1e1;
}

/* --- Сайдбар --- */
.sidebar {
  width: 260px;
  background-color: #171717;
  border-right: 1px solid #2a2a2a;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.sidebar-header h1 {
  font-size: 18px;
  font-weight: 500;
  color: #e1e1e1;
  margin-bottom: 12px;
}

.status-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #a0a0a0;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #555;
}
.dot.active {
  background-color: #10a37f;
}

.nav-menu {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.nav-menu button {
  background: none;
  border: none;
  padding: 12px 16px;
  border-radius: 8px;
  text-align: left;
  font-size: 15px;
  color: #b0b0b0;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: background-color 0.15s ease;
  font-weight: 450;
}

.nav-menu button span {
  opacity: 0.7;
}

.nav-menu button:hover:not(:disabled) {
  background-color: #252525;
  color: #d0d0d0;
}

.nav-menu button.active {
  background-color: #2a2a2a;
  color: #ffffff;
}

.nav-menu button:disabled {
  opacity: 0.3;
  cursor: default;
}

.sidebar-footer {
  border-top: 1px solid #2a2a2a;
  padding-top: 20px;
  font-size: 12px;
  color: #808080;
}

.logout-btn {
  background: none;
  border: 1px solid #3a3a3a;
  padding: 8px 16px;
  border-radius: 6px;
  width: 100%;
  cursor: pointer;
  color: #c0c0c0;
  margin-bottom: 16px;
  transition: all 0.15s;
}
.logout-btn:hover {
  background-color: #252525;
  border-color: #4a4a4a;
  color: #e0e0e0;
}

.endpoint-hint {
  font-family: monospace;
  font-size: 11px;
  word-break: break-all;
  color: #707070;
}

/* --- Контент --- */
.content-area {
  flex: 1;
  padding: 32px 48px;
  display: flex;
  flex-direction: column;
  background-color: #1e1e1e;
}

.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 80vh;
}

.login-box {
  background: #1a1a1a;
  padding: 40px;
  border-radius: 16px;
  width: 100%;
  max-width: 400px;
  border: 1px solid #2e2e2e;
}

.login-box h2 {
  font-weight: 450;
  margin-bottom: 28px;
  text-align: center;
  color: #e8e8e8;
}

.input-group {
  margin-bottom: 20px;
}

.input-group label {
  display: block;
  font-size: 14px;
  margin-bottom: 6px;
  color: #9a9a9a;
}

.input-group input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #3a3a3a;
  border-radius: 8px;
  font-size: 15px;
  transition: border-color 0.15s;
  background-color: #111111;
  color: #e8e8e8;
}
.input-group input::placeholder {
  color: #606060;
}
.input-group input:focus {
  outline: none;
  border-color: #10a37f;
  box-shadow: 0 0 0 1px rgba(16, 163, 127, 0.15);
}

.btn-primary {
  background-color: #10a37f;
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.15s;
  width: 100%;
}
.btn-primary:hover:not(:disabled) {
  background-color: #0e8e6d;
}
.btn-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.app-interface {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.page-header {
  margin-bottom: 24px;
}
.page-header h2 {
  font-weight: 500;
  font-size: 24px;
  color: #e8e8e8;
}
.description {
  color: #888888;
  font-size: 14px;
  margin-top: 4px;
}

/* --- Чат --- */
.chat-container {
  display: flex;
  flex-direction: column;
  height: calc(100vh - 140px);
  background: #171717;
  border-radius: 16px;
  border: 1px solid #2a2a2a;
  overflow: hidden;
}

.message-list {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  background-color: #171717;
}

.message {
  max-width: 85%;
  display: flex;
  flex-direction: column;
}

.message.user {
  align-self: flex-end;
}
.message.assistant {
  align-self: flex-start;
}
.message.system {
  align-self: center;
  color: #888;
  font-style: italic;
  max-width: 95%;
}

.message-header {
  display: flex;
  gap: 16px;
  font-size: 13px;
  margin-bottom: 6px;
  color: #909090;
}

.message-content {
  background-color: #1f1f1f;
  padding: 14px 18px;
  border-radius: 18px;
  line-height: 1.5;
  font-size: 15px;
  border: 1px solid #2e2e2e;
  color: #d0d0d0;
  white-space: pre-wrap;
  word-break: break-word;
}

.user .message-content {
  background-color: #1a2a1f;
  border-color: #2a3a2a;
  color: #d0d0d0;
}

.message-content.typing {
  opacity: 0.7;
  font-style: italic;
}

.chat-input-wrapper {
  padding: 16px 20px;
  border-top: 1px solid #2a2a2a;
  background-color: #1a1a1a;
}

.duration-selector {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  margin-bottom: 12px;
  padding: 0 4px;
  max-width: 200px;
  margin-left: auto;
}

.duration-selector label {
  color: #9a9a9a;
  font-size: 12px;
  white-space: nowrap;
}

.duration-selector input {
  background-color: #111111;
  color: #e0e0e0;
  border: 1px solid #3a3a3a;
  border-radius: 6px;
  padding: 6px 12px;
  font-size: 13px;
  outline: none;
  width: 90px;
  text-align: right;
}

.duration-selector input:hover {
  border-color: #4a4a4a;
}

.duration-selector input:focus {
  border-color: #10a37f;
}

.input-area {
  display: flex;
  gap: 12px;
  align-items: flex-end;
  padding: 0 4px;
}

.input-area textarea {
  flex: 1;
  border: 1px solid #3a3a3a;
  border-radius: 20px;
  padding: 12px 18px;
  font-family: inherit;
  font-size: 15px;
  line-height: 1.4;
  background-color: #111111;
  color: #e0e0e0;
  resize: none;
  overflow-y: hidden;
  min-height: 46px;
  max-height: 200px;
  transition: border-color 0.15s;
}

.input-area textarea::placeholder {
  color: #666;
}

.input-area textarea:focus {
  outline: none;
  border-color: #10a37f;
}

.input-area .btn-primary {
  width: auto;
  padding: 10px 24px;
  border-radius: 20px;
  height: fit-content;
}

.error-msg {
  color: #f25c5c;
  font-size: 14px;
  padding: 12px 20px;
  margin: 0;
  text-align: center;
  background-color: #1a1a1a;
  border-top: 1px solid #2a2a2a;
}

/* --- Поиск --- */
.search-container {
  background: #171717;
  border-radius: 16px;
  border: 1px solid #2a2a2a;
  padding: 24px;
}

.search-bar {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
}
.search-bar input {
  flex: 1;
  padding: 12px 18px;
  border: 1px solid #3a3a3a;
  border-radius: 8px;
  font-size: 15px;
  background-color: #111111;
  color: #e0e0e0;
}
.search-bar input::placeholder {
  color: #666;
}
.search-bar input:focus {
  outline: none;
  border-color: #10a37f;
}
.search-bar .btn-primary {
  width: auto;
  padding: 0 32px;
}

.results-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.result-item {
  padding: 16px;
  background: #1a1a1a;
  border-radius: 12px;
  border: 1px solid #2a2a2a;
}
.result-item h4 {
  font-weight: 500;
  margin-bottom: 8px;
  color: #d0d0d0;
}
.result-item p {
  color: #a0a0a0;
  font-size: 14px;
  line-height: 1.5;
}
.score {
  display: inline-block;
  margin-top: 8px;
  font-size: 12px;
  color: #707070;
}

/* --- Ingestion --- */
.ingestion-container {
  background: #171717;
  border-radius: 16px;
  border: 1px solid #2a2a2a;
  padding: 32px;
  text-align: center;
}
.ingestion-container .btn-primary {
  width: auto;
  padding: 12px 40px;
}
.json-output {
  margin-top: 32px;
  background: #111111;
  padding: 24px;
  border-radius: 12px;
  text-align: left;
  overflow-x: auto;
  font-size: 13px;
  border: 1px solid #2a2a2a;
  color: #c0c0c0;
}

/* Скроллбар */
.message-list::-webkit-scrollbar {
  width: 8px;
}
.message-list::-webkit-scrollbar-track {
  background: #1a1a1a;
}
.message-list::-webkit-scrollbar-thumb {
  background: #3a3a3a;
  border-radius: 4px;
}
.message-list::-webkit-scrollbar-thumb:hover {
  background: #4a4a4a;
}

/* Адаптивность */
@media (max-width: 768px) {
  .app-shell {
    flex-direction: column;
  }
  .sidebar {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid #2a2a2a;
  }
  .content-area {
    padding: 20px 16px;
  }
  .chat-container {
    height: calc(100vh - 280px);
  }
  .duration-selector {
    max-width: 100%;
    margin-left: 0;
    justify-content: space-between;
  }
  .chat-input-wrapper {
    padding: 14px 16px;
  }
  .input-area {
    flex-wrap: wrap;
  }
}
</style>
