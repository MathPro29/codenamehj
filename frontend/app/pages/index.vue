<template>
  <div class="min-h-screen bg-slate-900 pt-24 px-6 flex flex-col items-center justify-center">
    <div class="text-center space-y-6">
      <h1 class="text-6xl font-extrabold text-white tracking-tight">
        ยินดีต้อนรับสู่ <span class="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-500">New-hor</span>
      </h1>
      <p class="text-xl text-gray-400 max-w-2xl mx-auto">
        แหล่งรวมที่พักและโซนยอดฮิตสำหรับการพักผ่อนของคุณ พบกับรีวิวและความคิดเห็นจากผู้ใช้งานจริง
      </p>
      <div class="flex gap-4 justify-center pt-8">
        <NuxtLink to="/login" class="px-8 py-3 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-xl shadow-emerald-500/20">
          เริ่มต้นใช้งาน
        </NuxtLink>
        <button class="px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full font-bold text-lg transition-all border border-white/20">
         <NuxtLink to="/zones">ดูโซนทั้งหมด</NuxtLink>
        </button>
      </div>
    </div>
  </div>
</template>
