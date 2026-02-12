import { defineBoot } from '#q-app/wrappers'
import axios from 'axios'

// 🧠 ถ้าเป็น dev (quasar dev) ให้ยิงตรงไป backend
// ถ้าเป็น production (nginx) ให้ใช้ /api
const apiBase =
  process.env.DEV
    ? 'http://localhost:3000/api'
    : '/api'

const api = axios.create({
  baseURL: apiBase
})

export default defineBoot(({ app }) => {
  app.config.globalProperties.$axios = axios
  app.config.globalProperties.$api = api
})

export { api }
