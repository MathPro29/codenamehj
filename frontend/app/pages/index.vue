<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const { user } = useAuth()

const words = ['น้อง', 'เพื่อน', 'ทุกคน']
const currentWordIndex = ref(0)
const visible = ref(true)

let interval = null

onMounted(() => {
  interval = setInterval(() => {
    visible.value = false
    setTimeout(() => {
      currentWordIndex.value = (currentWordIndex.value + 1) % words.length
      visible.value = true
    }, 400)
  }, 5000)
})

onUnmounted(() => {
  clearInterval(interval)
})

function handleStart() {
  if (user.value) {
    navigateTo('/zones')   // ล็อกอินแล้ว → ไปหน้าโซน
  } else {
    navigateTo('/login')   // ยังไม่ล็อกอิน → ไปหน้า login
  }
}
</script>

<template>
  <div class="min-h-screen bg-slate-900 pt-24 px-6 flex flex-col items-center justify-center">
    <div class="text-center space-y-6">
      <h1 class="text-6xl font-extrabold text-white tracking-tight">
        New-hor
      </h1>
      <h1 class="text-6xl font-extrabold text-white tracking-tight">
        กำลังหาหรือย้ายหออยู่ใช่มั๊ย?
      </h1>
      <p class="text-xl text-white/80 text-center">
        ยินดีต้อนรับสู่ New-hor จากพี่สู่ 
        <span
          class="animated-word ml-2"
          :class="{ 'word-visible': visible, 'word-hidden': !visible }"
        >{{ words[currentWordIndex] }}</span>
      </p>
      <p class="text-sm text-white/80 text-center">
        *ตอนนี้ให้บริการเฉพาะโซนใกล้มหาวิทยาลัยแม่โจ้เท่านั้น
      </p>
      <div class="flex gap-4 justify-center pt-8">
        <!-- เปลี่ยนจาก NuxtLink เป็น button -->
        <button
          @click="handleStart"
          class="px-8 py-3 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-xl shadow-emerald-500/20">
          เริ่มต้นใช้งาน
        </button>
        <button class="px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full font-bold text-lg transition-all border border-white/20">
          <NuxtLink to="/zones">ดูโซนทั้งหมด</NuxtLink>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animated-word {
  display: inline-block;
  font-weight: 800;
  background: linear-gradient(90deg, #34d399, #14b8a6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.word-visible {
  opacity: 1;
  transform: translateY(0);
}

.word-hidden {
  opacity: 0;
  transform: translateY(-8px);
}
</style>