<template>
  <nav class="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-white/10">
    <NuxtLink to="/" class="text-white font-bold text-xl">New-hor</NuxtLink>

    <div class="flex items-center gap-3">
      <!-- ถ้า login แล้ว -->
      <template v-if="user">
        <!-- รูปโปรไฟล์ -->
        <div class="flex items-center gap-2">
          <div class="w-9 h-9 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm">
            {{ user.charAt(0).toUpperCase() }}
          </div>
          <span class="text-white text-sm hidden sm:block">{{ user }}</span>
        </div>

        <!-- ปุ่ม Logout -->
        <button
          @click="logout"
          class="px-4 py-2 bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/30 text-gray-300 hover:text-red-400 rounded-xl text-sm font-medium transition-all"
        >
          ออกจากระบบ
        </button>
      </template>

      <!-- ถ้ายังไม่ login -->
      <template v-else>
        <NuxtLink
          to="/login"
          class="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl text-sm font-bold transition-all"
        >
          ลงชื่อเข้าใช้
        </NuxtLink>
      </template>
    </div>
  </nav>
</template>

<script setup>
const { user, logout } = useAuth()
</script>