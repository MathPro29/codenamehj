<template>
  <div style="position:absolute;inset:0;overflow:hidden;background:#0f172a;font-family:sans-serif;">
    <!-- Loading State -->
    <div v-if="!isLoaded" class="absolute inset-0 bg-slate-900 flex items-center justify-center z-50 pointer-events-none">
      <div class="flex flex-col items-center gap-4">
        <div class="w-10 h-10 border-2 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
        <p class="text-[10px] text-gray-400 font-bold uppercase tracking-widest">กำลังโหลดแผนที่...</p>
      </div>
    </div>

    <!-- Map Container -->
    <div ref="mapContainer" class="w-full h-full outline-none" />

    <!-- ✨ Zone Info Overlay -->
    <!-- Zone hover info panel -->
    <Transition name="slide-up">
      <div v-if="isLoaded && zone" class="absolute left-6 z-20 w-[300px]" style="bottom: 90px;">
        <div style="
          background: rgba(15,23,42,0.88);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 20px;
          padding: 20px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.5);
          position: relative;
          overflow: hidden;
        ">
          <!-- Glow accent -->
          <div style="position:absolute;top:-30px;right:-30px;width:80px;height:80px;background:rgba(16,185,129,0.12);border-radius:50%;filter:blur(20px);pointer-events:none"></div>

          <div style="position:relative">
            <!-- Top row -->
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
              <span style="font-size:2rem;filter:drop-shadow(0 2px 6px rgba(0,0,0,0.5))">{{ zone.emoji || '📍' }}</span>
              <span style="
                padding:3px 10px;
                background:rgba(16,185,129,0.18);
                border:1px solid rgba(16,185,129,0.3);
                border-radius:8px;
                font-size:9px;font-weight:700;color:#34d399;
                text-transform:uppercase;letter-spacing:0.08em;
              ">โซนที่เลือก</span>
            </div>

            <h3 style="color:#fff;font-weight:800;font-size:1rem;margin:0 0 4px;line-height:1.3">{{ zone.title }}</h3>
            <p style="color:#64748b;font-size:11px;margin:0 0 16px;line-height:1.6;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">{{ zone.description }}</p>

            <!-- Stats -->
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
              <span style="color:#475569;font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em">ราคาเริ่มต้น</span>
              <div style="display:flex;align-items:baseline;gap:3px">
                <span style="color:#fff;font-weight:800;font-size:1.1rem">฿{{ zone.price?.toLocaleString() }}</span>
                <span style="color:#475569;font-size:9px">/เดือน</span>
              </div>
            </div>

            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
              <span style="color:#475569;font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em">สถานะ</span>
              <span :style="zone.available > 0
                ? 'background:rgba(16,185,129,0.12);color:#34d399;padding:2px 10px;border-radius:7px;font-size:9px;font-weight:700'
                : 'background:rgba(248,113,113,0.12);color:#f87171;padding:2px 10px;border-radius:7px;font-size:9px;font-weight:700'">
                {{ zone.available > 0 ? `ว่าง ${zone.available} แห่ง` : 'เต็มแล้ว' }}
              </span>
            </div>

            <!-- Tags -->
            <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:16px">
              <span v-for="tag in zone.tags" :key="tag" style="background:rgba(255,255,255,0.05);color:#64748b;padding:2px 8px;border-radius:6px;font-size:9px;border:1px solid rgba(255,255,255,0.06)">#{{ tag }}</span>
            </div>

            <!-- Action button -->
            <button
              @click="router.push(`/zones/${zone.id}`)"
              style="
              width:100%;
              padding:10px;
              background:linear-gradient(135deg,#10b981,#059669);
              color:#fff;
              font-weight:700;
              font-size:0.8rem;
              border:none;
              border-radius:12px;
              cursor:pointer;
              transition:all 0.2s ease;
              box-shadow:0 4px 16px rgba(16,185,129,0.25);
            "
            onmouseover="this.style.opacity='0.9';this.style.transform='translateY(-1px)'"
            onmouseout="this.style.opacity='1';this.style.transform='translateY(0)'"
            >ดูรายละเอียดโซน →</button>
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
const router = useRouter()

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

  map = new maplibregl.Map({
    container: mapContainer.value,
    style: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
    center: [99.01, 18.89], 
    zoom: 14,
    attributionControl: false,
    dragRotate: false,
    localIdeographFontFamily: "'Noto Sans Thai', 'sans-serif'" // ป้องกันการโหลด Font CJK หนักๆ จากเซิร์ฟเวอร์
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
  // ไม่ zoom / ไม่ fly — แค่ไฮไลต์โซน
}, { immediate: true })

watch(() => props.pins, () => { if (isLoaded.value) addMarkers() }, { deep: true })

onUnmounted(() => { if (map) map.remove() })
</script>

<style>
@import 'maplibre-gl/dist/maplibre-gl.css';
</style>

<style scoped>
.slide-up-enter-active, .slide-up-leave-active {
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-up-enter-from, .slide-up-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}
</style>
