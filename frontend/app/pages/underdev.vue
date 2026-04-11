<script setup>
const router = useRouter()

const handleClose = () => {
  router.back() // กลับไปหน้าก่อนหน้า
}
</script>

<template>
  <div class="min-h-screen bg-slate-900">
    <!-- เรียกใช้ component UnderDev (Nuxt auto-imports it) -->
    <UnderDev @close="handleClose" />
  </div>
</template>
