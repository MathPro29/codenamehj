<template>
  <div class="min-h-screen bg-slate-900 pt-24 pb-12 px-6">
    <div class="container mx-auto">

      <!-- Header + Filters -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div class="space-y-1">
          <h1 class="text-4xl font-bold text-white tracking-tight">โซนแนะนำ</h1>
          <p class="text-gray-400">ใกล้มหาวิทยาลัยแม่โจ้, เชียงใหม่</p>
        </div>

        <!-- Multi-select filter chips -->
        <div class="flex flex-col gap-2">
          <p class="text-xs text-gray-500 font-medium uppercase tracking-wider">กรองตาม</p>
          <div class="flex gap-2 flex-wrap">
            <button
              v-for="tag in filterTags"
              :key="tag.id"
              @click="toggleTag(tag.id)"
              class="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold border transition-all duration-200"
              :class="activeTagIds.includes(tag.id)
                ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 shadow-lg shadow-emerald-500/10'
                : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:border-white/20'"
            >
              <!-- Checkmark -->
              <svg v-if="activeTagIds.includes(tag.id)" class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {{ tag.label }}
            </button>
          </div>
        </div>
      </div>

      <!-- Map + Sidebar -->
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">

        <!-- Zone List Sidebar -->
        <div class="lg:col-span-1 space-y-3 max-h-[600px] overflow-y-auto pr-1 custom-scrollbar">
          <div
            v-for="zone in filteredZones"
            :key="zone.id"
            @click="selectedZone = zone"
            class="p-4 rounded-2xl border cursor-pointer transition-all duration-200 group relative overflow-hidden"
            :class="selectedZone?.id === zone.id
              ? 'bg-emerald-500/10 border-emerald-500/50 shadow-lg shadow-emerald-500/10'
              : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'"
          >
            <!-- Active indicator bar -->
            <div
              v-if="selectedZone?.id === zone.id"
              class="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500 rounded-l-2xl"
            />

            <div class="flex items-start gap-3">
              <div
                class="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                :class="selectedZone?.id === zone.id ? 'bg-emerald-500/20' : 'bg-white/5'"
              >
                {{ zone.emoji }}
              </div>
              <div class="flex-1 min-w-0">
                <p class="font-bold text-sm truncate" :class="selectedZone?.id === zone.id ? 'text-emerald-400' : 'text-white'">
                  {{ zone.title }}
                </p>
                <p class="text-xs text-gray-500 mt-0.5">{{ zone.area }}</p>
                <div class="flex items-center gap-2 mt-2 flex-wrap">
                  <span
                    class="text-xs font-semibold"
                    :class="zone.available > 0 ? 'text-emerald-400' : 'text-red-400'"
                  >{{ zone.available > 0 ? `ว่าง ${zone.available} ห้อง` : 'เต็มแล้ว' }}</span>
                  <span class="text-gray-600">•</span>
                  <span class="text-xs text-gray-500">฿{{ zone.price.toLocaleString() }}/เดือน</span>
                </div>
                <!-- Tags -->
                <div class="flex gap-1 mt-2 flex-wrap">
                  <span
                    v-for="t in zone.tags"
                    :key="t"
                    class="text-[10px] px-2 py-0.5 bg-white/5 text-gray-400 rounded-md"
                  >{{ t }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Empty state -->
          <div v-if="filteredZones.length === 0" class="py-10 text-center">
            <p class="text-gray-500 text-sm">ไม่พบโซนที่ตรงกับตัวกรอง</p>
            <button @click="activeTagIds = []" class="mt-2 text-xs text-emerald-400 hover:underline">ล้างตัวกรอง</button>
          </div>
        </div>

        <!-- Map Column -->
        <div class="lg:col-span-3 space-y-4">
          <MapView 
            :zone="selectedZone" 
            :pins="filteredZones" 
            @select-zone="selectedZone = $event"
          />

          <!-- Zone Detail Bar -->
          <Transition name="slide-up">
            <div v-if="selectedZone" class="p-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="flex items-center gap-3">
                <span class="text-3xl">{{ selectedZone.emoji }}</span>
                <div>
                  <h3 class="text-white font-bold">{{ selectedZone.title }}</h3>
                  <p class="text-gray-400 text-sm">{{ selectedZone.description }}</p>
                </div>
              </div>
              <div class="flex items-center gap-3 shrink-0">
                <div class="text-right">
                  <p class="text-xl font-bold text-white">฿{{ selectedZone.price.toLocaleString() }}</p>
                  <p class="text-xs text-gray-500">/ เดือน</p>
                </div>
                <button class="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl transition-all hover:scale-105 text-sm shadow-lg shadow-emerald-500/20">
                  ดูรายละเอียด
                </button>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// --- Multi-select filter tags ---
const filterTags = [
  { id: 'near-uni', label: 'ใกล้ ม.' },
  { id: 'cheap', label: 'ราคาดี' },
  { id: 'popular', label: 'ยอดนิยม' },
]
const activeTagIds = ref([])

const toggleTag = (id) => {
  const idx = activeTagIds.value.indexOf(id)
  if (idx === -1) activeTagIds.value.push(id)
  else activeTagIds.value.splice(idx, 1)
}

// --- Zone data with Maejo University area, Chiang Mai ---
// Maejo University: ~18.9026, 98.9408
const zones = ref([
    {
    id: 1,
    emoji: '🏫',
    title: 'โซนหน้ามหาวิทยาลัยแม่โจ้',
    area: 'หน้า ม.แม่โจ้, สันทราย, เชียงใหม่',
    description: 'ทำเลดีที่สุด ติดประตูมหาวิทยาลัย ร้านค้าครบครัน',
    // ต้องมี lat, lng เพื่อให้แผนที่บินไปถูกจุด และแสดง Marker
    lat: 18.892948, 
    lng: 99.010289, 
    zoom: 15,
    available: 5, price: 5500,
    tags: ['ใกล้ ม.', 'ยอดนิยม'],
    tagIds: ['near-uni', 'popular'],
    // ปรับวงเล็บเหลือ 2 ชั้นเพื่อให้ส่งเข้าแผนที่ได้ทันที
    polygon: [
      [99.010289, 18.892948],
      [99.006139, 18.891284],
      [98.996642, 18.897540],
      [99.004450, 18.902997],
      [99.010360, 18.892881]
    ],
  },
  {
    id: 2,
    emoji: '🌳',
    title: 'โซนหลังมหาวิทยาลัยแม่โจ้',
    area: 'หลัง ม.แม่โจ้, สันทราย, เชียงใหม่',
    description: 'บรรยากาศสงบ ติดธรรมชาติ ราคาเป็นมิตร',
    lat: 18.9100, lng: 98.9470, zoom: 16,
    available: 8, price: 3800,
    tags: ['ใกล้ ม.', 'ราคาดี'],
    tagIds: ['near-uni', 'cheap'],
    polygon: [
      [98.9430, 18.9060], [98.9520, 18.9060],
      [98.9520, 18.9140], [98.9430, 18.9140],
      [98.9430, 18.9060],
    ],
  },
  {
    id: 3,
    emoji: '🏦',
    title: 'โซนซอยกรุงไทย',
    area: 'ซอยกรุงไทย, สันทราย, เชียงใหม่',
    description: 'ใกล้ธนาคาร ร้านอาหาร และตลาดสด',
    lat: 18.8960, lng: 98.9320, zoom: 16,
    available: 3, price: 4200,
    tags: ['ราคาดี'],
    tagIds: ['cheap'],
    polygon: [
      [98.9285, 18.8930], [98.9360, 18.8930],
      [98.9360, 18.9000], [98.9285, 18.9000],
      [98.9285, 18.8930],
    ],
  },
  {
    id: 4,
    emoji: '🏘️',
    title: 'โซนหลิ่งหมื่น',
    area: 'หลิ่งหมื่น, สันทราย, เชียงใหม่',
    description: 'ย่านชุมชน บรรยากาศดี ไม่ไกลจาก ม.',
    lat: 18.8880, lng: 98.9250, zoom: 16,
    available: 0, price: 3200,
    tags: ['ราคาดี'],
    tagIds: ['cheap'],
    polygon: [
      [98.9210, 18.8845], [98.9295, 18.8845],
      [98.9295, 18.8920], [98.9210, 18.8920],
      [98.9210, 18.8845],
    ],
  },
  {
    id: 5,
    emoji: '🗺️',
    title: 'โซนบางเขน',
    area: 'บางเขน, เชียงใหม่',
    description: 'ตัวเลือกอื่นๆ ในบริเวณใกล้เคียง',
   lat: 18.885296, 
    lng: 99.020596, zoom: 14,
    available: 12, price: 2800,
    tags: ['ราคาดี'],
    tagIds: ['cheap'],
    polygon: [
      
  [
            99.01073580915659,
            18.89282586634104
          ],
          [
            99.01312565970102,
            18.888335908519863
          ],
          [
            99.01602875638679,
            18.873857414698378
          ],
          [
            99.02888283423653,
            18.874335935501918
          ],
          [
            99.03407261544817,
            18.878591404546484
          ],
          [
            99.03438846861997,
            18.881946553342303
          ],
          [
            99.03179127603153,
            18.887398253989815
          ],
          [
            99.03008146662881,
            18.88805730912813
          ],
          [
            99.01072833341038,
            18.892841840161026
          ]

    ],
  },
])

const selectedZone = ref(zones.value[0])

// Filter: if no tags selected, show all. Else show zones matching ANY selected tag.
const filteredZones = computed(() => {
  if (activeTagIds.value.length === 0) return zones.value
  return zones.value.filter(z =>
    z.tagIds.some(t => activeTagIds.value.includes(t))
  )
})
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 4px; }
.custom-scrollbar::-webkit-scrollbar-track { @apply bg-transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { @apply bg-white/10 rounded-full; }

.slide-up-enter-active, .slide-up-leave-active {
  transition: all 0.3s ease;
}
.slide-up-enter-from, .slide-up-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>