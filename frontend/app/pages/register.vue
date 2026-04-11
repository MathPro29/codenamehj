<template>
  <div class="min-h-screen bg-slate-900 flex items-center justify-center px-6">
    <div class="w-full max-w-md bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-white mb-2">สมัครสมาชิก</h1>
        <p class="text-gray-400">สร้างบัญชีใหม่เพื่อเริ่มใช้งาน New-hor</p>
      </div>

      <div v-if="message" :class="['mb-6 px-4 py-3 rounded-xl text-sm font-medium text-center', isError ? 'bg-red-500/10 border border-red-500/30 text-red-400' : 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400']">
        {{ message }}
      </div>

      <div class="space-y-6">
        <div class="space-y-2">
          <label class="text-sm font-medium text-gray-300 ml-1">อีเมล</label>
          <input v-model="email" type="email" placeholder="Email" :disabled="loading"
            class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all disabled:opacity-50">
        </div>

        <div class="space-y-2">
          <label class="text-sm font-medium text-gray-300 ml-1">ชื่อผู้ใช้งาน</label>
          <input v-model="username" type="text" placeholder="Username" :disabled="loading"
            class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all disabled:opacity-50">
        </div>

        <div class="space-y-2">
          <label class="text-sm font-medium text-gray-300 ml-1">รหัสผ่าน</label>
          <input v-model="password" type="password" placeholder="Password" :disabled="loading"
            class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all disabled:opacity-50">
        </div>

        <div class="space-y-2">
          <label class="text-sm font-medium text-gray-300 ml-1">ยืนยันรหัสผ่าน</label>
          <input v-model="confirmPassword" type="password" placeholder="Confirm Password" :disabled="loading" @keyup.enter="submit"
            class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all disabled:opacity-50">
        </div>

        <button @click="submit" :disabled="loading"
          class="w-full py-4 bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-500/50 text-white rounded-xl font-bold text-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2">
          <svg v-if="loading" class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
          </svg>
          {{ loading ? 'กำลังสมัคร...' : 'สมัครสมาชิก' }}
        </button>
      </div>

      <div class="mt-8 text-center text-gray-400 text-sm">
        มีบัญชีอยู่แล้ว?
        <NuxtLink to="/login" class="text-emerald-400 font-semibold hover:underline ml-1">เข้าสู่ระบบ</NuxtLink>
      </div>

      <div class="mt-4 text-center">
        <NuxtLink to="/" class="text-sm text-gray-500 hover:text-white transition-colors">กลับหน้าหลัก</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { supabase } from '~/plugins/supabase'

const email = ref('')
const username = ref('')
const password = ref('')
const confirmPassword = ref('')
const message = ref('')
const isError = ref(false)
const loading = ref(false)

async function submit() {
  message.value = ''

  if (!email.value || !username.value || !password.value || !confirmPassword.value) {
    isError.value = true
    message.value = 'กรุณากรอกข้อมูลให้ครบ'
    return
  }
  if (password.value !== confirmPassword.value) {
    isError.value = true
    message.value = 'รหัสผ่านไม่ตรงกัน'
    return
  }
  if (password.value.length < 6) {
    isError.value = true
    message.value = 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร'
    return
  }

  loading.value = true
  try {
    const { error } = await supabase.auth.signUp({
      email: email.value,
      password: password.value,
      options: {
        data: { username: username.value }
      }
    })

    if (error) {
      isError.value = true
      message.value = error.message
    } else {
      isError.value = false
      message.value = 'สมัครสมาชิกสำเร็จ! กรุณายืนยันอีเมลก่อน login'
      setTimeout(() => navigateTo('/login'), 2000)
    }
  } catch {
    isError.value = true
    message.value = 'เกิดข้อผิดพลาด กรุณาลองใหม่'
  } finally {
    loading.value = false
  }
}
</script>