<template>
  <div class="min-h-screen bg-slate-900 flex items-center justify-center px-6">
    <div class="w-full max-w-md bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-white mb-2">เข้าสู่ระบบ</h1>
        <p class="text-gray-400">เข้าสู่ระบบเพื่อเริ่มใช้งาน New-hor</p>
      </div>

      <form class="space-y-6" @submit.prevent>
        <div class="space-y-2">
          <label class="text-sm font-medium text-gray-300 ml-1">ชื่อผู้ใช้งาน</label>
          <input 
            type="text" 
            placeholder="Username" 
            class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all font-sans"
          >
        </div>
        
        <div class="space-y-2">
          <label class="text-sm font-medium text-gray-300 ml-1">รหัสผ่าน</label>
          <input 
            type="password" 
            placeholder="Password" 
            class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all font-sans"
          >
        </div>

        <button class="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl font-bold text-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-emerald-500/20">
          ลงชื่อเข้าใช้
        </button>
      </form>

      <div class="mt-8 text-center text-gray-400 text-sm">
        ยังไม่ได้เป็นสมาชิก? 
        <a href="#" class="text-emerald-400 font-semibold hover:underline ml-1">สมัครสมาชิก</a>
      </div>
      
      <div class="mt-4 text-center">
        <NuxtLink to="/" class="text-sm text-gray-500 hover:text-white transition-colors">
          กลับหน้าหลัก
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
