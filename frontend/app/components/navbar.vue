<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-500 "
    :class="scrolled ? 'bg-gray-900/95 backdrop-blur-md shadow-lg shadow-black/20 py-3' : 'bg-gray-800 py-5'"
  >
    <div class="container mx-auto px-6">
      <div class="flex justify-between items-center">

        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-2 group">
          <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-md shadow-emerald-500/30 group-hover:shadow-emerald-500/60 transition-all duration-300 group-hover:scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
          </div>
          <span class="text-white font-bold text-xl tracking-tight">
            New<span class="text-emerald-400">-hor</span>
          </span>
        </NuxtLink>

        <!-- Desktop Nav Links -->
        <div class="hidden md:flex items-center gap-1">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.label"
            :to="link.href"
            class="relative px-4 py-2 text-sm font-medium text-gray-300 hover:text-white rounded-lg transition-all duration-200 group"
            :class="link.active ? 'text-white' : ''"
          >
            <span class="relative z-10">{{ link.label }}</span>
            <span
              class="absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 bg-emerald-400 rounded-full transition-all duration-300"
              :class="link.active ? 'w-5' : 'w-0 group-hover:w-5'"
            ></span>
          </NuxtLink>
        </div>

        <!-- CTA Button + Hamburger -->
        <div class="flex items-center gap-4">

          <!-- ถ้า login แล้ว → แสดง profile + logout -->
          <template v-if="user">
            <div class="hidden md:flex items-center gap-3">
              <!-- Profile -->
              <div class="flex items-center gap-2">
                <div class="w-9 h-9 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-emerald-500/30">
                  {{ user.charAt(0).toUpperCase() }}
                </div>
                <span class="text-white text-sm font-medium">{{ user }}</span>
              </div>
              <!-- Logout -->
              <button
                @click="logout"
                class="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-white/5 border border-white/10 text-gray-300 hover:text-red-400 hover:border-red-500/30 hover:bg-red-500/10 transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                  <polyline points="16 17 21 12 16 7"/>
                  <line x1="21" y1="12" x2="9" y2="12"/>
                </svg>
                ออกจากระบบ
              </button>
            </div>
          </template>

          <!-- ถ้ายังไม่ login → แสดงปุ่มเข้าสู่ระบบ -->
          <template v-else>
            <NuxtLink
              to="/login"
              class="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold bg-emerald-500 text-white shadow-md shadow-emerald-500/30 hover:bg-emerald-400 hover:shadow-emerald-400/50 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
                <polyline points="10 17 15 12 10 7"/>
                <line x1="15" y1="12" x2="3" y2="12"/>
              </svg>
              เข้าสู่ระบบ
            </NuxtLink>
          </template>

          <!-- Hamburger (Mobile) -->
          <button
            @click="mobileOpen = !mobileOpen"
            class="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-white/10 transition-colors duration-200 group"
            aria-label="Toggle menu"
          >
            <span
              class="block w-5 h-0.5 bg-white rounded-full transition-all duration-300 origin-center"
              :class="mobileOpen ? 'rotate-45 translate-y-2' : ''"
            ></span>
            <span
              class="block w-5 h-0.5 bg-white rounded-full transition-all duration-300"
              :class="mobileOpen ? 'opacity-0 scale-x-0' : ''"
            ></span>
            <span
              class="block w-5 h-0.5 bg-white rounded-full transition-all duration-300 origin-center"
              :class="mobileOpen ? '-rotate-45 -translate-y-2' : ''"
            ></span>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div
        class="md:hidden overflow-hidden transition-all duration-300 ease-in-out"
        :class="mobileOpen ? 'max-h-64 opacity-100 mt-4' : 'max-h-0 opacity-0'"
      >
        <div class="flex flex-col gap-1 pb-4 border-t border-white/10 pt-4">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.label"
            :to="link.href"
            class="px-4 py-2.5 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
            :class="link.active ? 'text-white bg-white/10' : ''"
            @click="mobileOpen = false"
          >
            {{ link.label }}
          </NuxtLink>

          <!-- Mobile: logout หรือ login -->
          <template v-if="user">
            <button
              @click="logout; mobileOpen = false"
              class="mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-white/5 border border-white/10 text-red-400 hover:bg-red-500/10 transition-colors duration-200"
            >
              ออกจากระบบ
            </button>
          </template>
          <template v-else>
            <NuxtLink
              to="/login"
              @click="mobileOpen = false"
              class="mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-emerald-500 text-white hover:bg-emerald-400 transition-colors duration-200"
            >
              เข้าสู่ระบบ
            </NuxtLink>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const { user, logout } = useAuth()

const scrolled = ref(false)
const mobileOpen = ref(false)

const navLinks = ref([
  { label: 'หน้าหลัก', href: '/', active: false },
  { label: 'ดูโซน', href: '/zones', active: false },
  { label: 'รีวิว', href: '/underdev', active: false },
])

const handleScroll = () => {
  scrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>