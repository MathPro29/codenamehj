<template>
  <div class="relative h-[600px] w-full rounded-3xl overflow-hidden shadow-2xl border border-white/5 bg-slate-900 font-sans">
    <!-- Loading State -->
    <div v-if="!isLoaded" class="absolute inset-0 bg-slate-900 flex items-center justify-center z-50 pointer-events-none">
      <div class="flex flex-col items-center gap-4">
        <div class="w-10 h-10 border-2 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
        <p class="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Map Loading</p>
      </div>
    </div>

    <!-- Map Container -->
    <div ref="mapContainer" class="w-full h-full outline-none" />

    <!-- ✨ Zone Info Overlay -->
    <Transition name="slide-up">
      <div v-if="isLoaded && zone" class="absolute bottom-6 left-6 z-20 w-[280px]">
        <div class="bg-slate-900/80 backdrop-blur-xl p-5 rounded-2xl border border-white/10 shadow-2xl overflow-hidden relative group">
          <div class="absolute -top-12 -right-12 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-colors"></div>
          
          <div class="relative">
            <div class="flex items-center justify-between mb-4">
              <span class="text-3xl filter drop-shadow-lg">{{ zone.emoji || '📍' }}</span>
              <div class="px-2.5 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded-lg">
                <span class="text-[10px] font-bold text-emerald-400 uppercase tracking-tighter">Selected Zone</span>
              </div>
            </div>

            <h3 class="text-white font-bold text-lg mb-1 leading-tight">{{ zone.title }}</h3>
            <p class="text-gray-400 text-[11px] mb-4 line-clamp-2 leading-relaxed">{{ zone.description }}</p>

            <div class="space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-gray-500 text-[10px] font-bold uppercase tracking-wider">ราคาเริ่มต้น</span>
                <div class="flex items-baseline gap-1">
                  <span class="text-white font-bold text-lg">฿{{ zone.price?.toLocaleString() }}</span>
                  <span class="text-gray-500 text-[9px]">/เดือน</span>
                </div>
              </div>

              <div class="flex items-center justify-between">
                <span class="text-gray-500 text-[10px] font-bold uppercase tracking-wider">สถานะว่าง</span>
                <span 
                  class="px-2 py-0.5 rounded-md text-[9px] font-bold"
                  :class="zone.available > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'"
                >
                  {{ zone.available > 0 ? `ว่าง ${zone.available} แห่ง` : 'เต็มแล้ว' }}
                </span>
              </div>

              <div class="flex flex-wrap gap-1.5 pt-1">
                <span v-for="tag in zone.tags" :key="tag" class="text-[9px] bg-white/5 text-gray-400 px-2 py-0.5 rounded-md border border-white/5">
                  #{{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <div class="absolute bottom-4 right-4 z-10 opacity-40">
      <div class="flex items-center gap-2 px-3 py-1 bg-black/40 backdrop-blur-sm rounded-full border border-white/5 font-mono">
        <span class="text-[9px] text-white/70">OSM ENGINE</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps({
  zone:  { type: Object, default: null },
  pins:  { type: Array,  default: () => [] },
})

const emit = defineEmits(['select-zone'])

const mapContainer = ref(null)
const isLoaded = ref(false)

let map = null
let markers = []
let maplibregl = null

const SRC_POLYGON = 'src-polygon'

const initLayers = () => {
  map.addSource(SRC_POLYGON, { type: 'geojson', data: { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[]] } } })
  map.addLayer({ id: 'zone-fill', type: 'fill', source: SRC_POLYGON, paint: { 'fill-color': '#10b981', 'fill-opacity': 0.15 } })
  map.addLayer({ id: 'zone-line', type: 'line', source: SRC_POLYGON, paint: { 'line-color': '#10b981', 'line-width': 3, 'line-dasharray': [2, 1] } })
}

const updateActivePolicy = (zone) => {
  if (!map?.getSource(SRC_POLYGON)) return
  const coords = (zone?.polygon && Array.isArray(zone.polygon[0])) ? zone.polygon : [[]]
  map.getSource(SRC_POLYGON).setData({
    type: 'Feature',
    geometry: { type: 'Polygon', coordinates: [coords] }
  })
}

const addMarkers = () => {
  markers.forEach(m => m.remove()); markers = []
  props.pins.forEach(pin => {
    if (!pin.lat || !pin.lng) return
    const el = document.createElement('div')
    el.style.width = '32px'
    el.style.height = '32px'
    // เพิ่มเอฟเฟกต์สีเขียวถ้ามาร์กเกอร์นี้ถูกเลือกอยู่
    const isActive = props.zone?.id === pin.id
    
    el.innerHTML = `
      <div style="
        width:32px; height:32px;
        background:${isActive ? 'linear-gradient(135deg,#34d399,#10b981)' : 'linear-gradient(135deg,#10b981,#0d9488)'};
        border:2px solid ${isActive ? '#fff' : 'rgba(255,255,255,0.8)'}; 
        border-radius:50%;
        display:flex; align-items:center; justify-content:center;
        font-size:16px; 
        box-shadow:${isActive ? '0 0 15px rgba(16,185,129,0.7)' : '0 4px 12px rgba(0,0,0,0.5)'};
        cursor:pointer; transition:all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        transform: ${isActive ? 'scale(1.3)' : 'scale(1)'};
      " onmouseover="this.style.transform='scale(1.3)'" onmouseout="this.style.transform='${isActive ? 'scale(1.3)' : 'scale(1)'}'">
        ${pin.emoji || '📍'}
      </div>`

    // เมื่อคลิกที่มาร์กเกอร์ ให้ส่งสัญญาณบอกแม่
    el.onclick = () => {
      emit('select-zone', pin)
    }

    const m = new maplibregl.Marker({ element: el, anchor: 'center' }).setLngLat([pin.lng, pin.lat]).addTo(map)
    markers.push(m)
  })
}

onMounted(async () => {
  maplibregl = (await import('maplibre-gl')).default
  await import('maplibre-gl/dist/maplibre-gl.css')

  map = new maplibregl.Map({
    container: mapContainer.value,
    style: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
    center: [99.01, 18.89], 
    zoom: 14,
    attributionControl: false,
    dragRotate: false
  })

  map.on('load', () => {
    initLayers()
    isLoaded.value = true
    addMarkers()
    if (props.zone) updateActivePolicy(props.zone)
  })
})

watch(() => props.zone, (z) => {
  if (!map || !z || !isLoaded.value) return
  updateActivePolicy(z)
  addMarkers() // รีเฟรชมาร์กเกอร์เพื่อให้ตัวที่เลือกเด่นขึ้น
  
  const center = map.getCenter()
  if (Math.abs(center.lng - z.lng) > 0.0001 || Math.abs(center.lat - z.lat) > 0.0001) {
    map.flyTo({ center: [z.lng, z.lat], zoom: 16, duration: 800 })
  }
}, { immediate: true })

watch(() => props.pins, () => { if (isLoaded.value) addMarkers() }, { deep: true })

onUnmounted(() => { if (map) map.remove() })
</script>

<style scoped>
.slide-up-enter-active, .slide-up-leave-active {
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-up-enter-from, .slide-up-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}
</style>
