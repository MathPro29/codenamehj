<template>
  <div class="zones-page">
    <!-- Full-screen Map -->
    <MapView
      :zone="selectedZone"
      :pins="filteredZones"
      @select-zone="selectedZone = $event"
    />

    <!-- Zone List Pills (bottom floating bar) -->
    <div class="zone-pills-bar">
      <button class="scroll-btn" @click="scrollPills(-1)" aria-label="เลื่อนซ้าย">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
          <path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/>
        </svg>
      </button>

      <div class="zone-pills" ref="pillsRef">
        <button
          v-for="zone in filteredZones"
          :key="zone.id"
          @click="selectedZone = zone"
          class="zone-pill"
          :class="{ 'zone-pill-active': selectedZone?.id === zone.id }"
        >
          <span class="pill-title">{{ zone.title }}</span>
          <span class="pill-price">฿{{ zone.price.toLocaleString() }}</span>
          <span class="pill-avail" :class="zone.available > 0 ? 'avail-ok' : 'avail-full'">
            {{ zone.available > 0 ? `ว่าง ${zone.available}` : 'เต็ม' }}
          </span>
        </button>

        <div v-if="filteredZones.length === 0" class="pill-empty">
          ไม่พบโซน —
          <button @click="activeTagIds = []" class="pill-empty-reset">ล้างตัวกรอง</button>
        </div>
      </div>

      <button class="scroll-btn" @click="scrollPills(1)" aria-label="เลื่อนขวา">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
          <path d="M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
definePageMeta({ middleware: 'auth' })
const pillsRef = ref(null)

const scrollPills = (dir) => {
  if (pillsRef.value) {
    pillsRef.value.scrollBy({ left: dir * 240, behavior: 'smooth' })
  }
}

const activeTagIds = ref([])

const zones = ref([
  {
    id: 1,
    emoji: '',
    title: 'โซนหน้ามหาวิทยาลัยแม่โจ้',
    area: 'หน้า ม.แม่โจ้, สันทราย, เชียงใหม่',
    description: 'ทำเลดีที่สุด ติดประตูมหาวิทยาลัย ร้านค้าครบครัน',
    lat: 18.89495604276668,
    lng: 99.00918317910407,
    zoom: 15,
    available: 5, price: 5500,
    tags: ['ใกล้ ม.', 'ยอดนิยม'],
    tagIds: ['near-uni', 'popular'],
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
    emoji: '',
    title: 'โซนหลังมหาวิทยาลัยแม่โจ้',
    area: 'หลัง ม.แม่โจ้, สันทราย, เชียงใหม่',
    description: 'บรรยากาศสงบ ติดธรรมชาติ ราคาเป็นมิตร',
    lat: 18.909529453141104, lng: 99.0253007390192, zoom: 16,
    available: 8, price: 3800,
    tags: ['ใกล้ ม.', 'ราคาดี'],
    tagIds: ['near-uni', 'cheap'],
    polygon: [
      [99.01270456315416, 18.91695158410039],
      [99.01159075066658, 18.914798626690015],
      [99.01197814479167, 18.911866815759737],
      [99.01270445461091, 18.908339428821066],
      [99.01420567011837, 18.907102511189024],
      [99.01468988623202, 18.905361680888376],
      [99.01643315009164, 18.903895700498452],
      [99.01962911844305, 18.902109016261903],
      [99.01992260909407, 18.90114279664624],
      [99.01895535453713, 18.89903407668089],
      [99.01916562726706, 18.89823832639199],
      [99.02143657274922, 18.896965118060635],
      [99.02295053640296, 18.89421972963963],
      [99.02362340913817, 18.893423956463266],
      [99.02459066369505, 18.8935831114009],
      [99.02543175461369, 18.89469719173016],
      [99.02644106371713, 18.89469719173016],
      [99.0274924273657,  18.893423956463266],
      [99.02829146373784, 18.893065857299746],
      [99.03220253651199, 18.894060575307222],
      [99.03392677289582, 18.894816557039732],
      [99.03430526380924, 18.89931258838807],
      [99.03607155473964, 18.902177253329782],
      [99.03607155473964, 18.905797801355703],
      [99.03301708092852, 18.92447957242109],
      [99.01210303121735, 18.91843997550525],
      [99.01247777904553, 18.91784004944944],
      [99.0126795653257,  18.91737647545628],
      [99.01270839261991, 18.916912908037574],
    ],
  },
  {
    id: 3,
    emoji: '',
    title: 'โซนซอยกรุงไทย',
    area: 'ซอยกรุงไทย, สันทราย, เชียงใหม่',
    description: 'ใกล้ธนาคาร ร้านอาหาร และตลาดสด',
    lat: 18.895817874841768, lng: 99.00399165591534, zoom: 16,
    available: 3, price: 4200,
    tags: ['ราคาดี'],
    tagIds: ['cheap'],
    polygon: [
      [99.00776548097195, 18.897356200010435],
      [99.00659951258297, 18.896749481234465],
      [99.00208721491725, 18.897168668987447],
      [98.99848437259436, 18.89798497896622],
      [98.99673344598938, 18.89804604556764],
      [98.99485005991943, 18.898120444973983],
      [98.99436912311762, 18.8960413915688],
      [98.99457514739419, 18.893572397939266],
      [99.00851541520694, 18.89545649936889],
      [99.0087581905106,  18.89560192284395],
      [99.00779061720215, 18.897350489770105],
      [99.00776637904653, 18.8973553796435],
    ],
  },
  {
    id: 4,
    emoji: '',
    title: 'โซนหลิ่งหมื่น',
    area: 'หลิ่งหมื่น, สันทราย, เชียงใหม่',
    description: 'ย่านชุมชน บรรยากาศดี ไม่ไกลจาก ม.',
    lat: 18.891122249987475, lng: 99.04889079884708, zoom: 16,
    available: 0, price: 3200,
    tags: ['ราคาดี'],
    tagIds: ['cheap'],
    polygon: [
      [99.02279767425921, 18.89396162186098],
      [99.02269099890418, 18.89039547424173],
      [99.02916263702411, 18.888578728327147],
      [99.03086944268051, 18.888141360625355],
      [99.03225622227848, 18.88713204618614],
      [99.03449640470342, 18.882152672597556],
      [99.0354920413373,  18.879864802671975],
      [99.03609653500706, 18.87912460277076],
      [99.0401857568952,  18.879965738767964],
      [99.0474396809388,  18.882320897094402],
      [99.05102704273565, 18.883993976259745],
      [99.05922490363264, 18.884964742593],
      [99.06208386657244, 18.885465524898066],
      [99.06284436706505, 18.89414549847764],
      [99.05912026561333, 18.894426136295124],
      [99.05828942328446, 18.89463775822358],
      [99.05694730717426, 18.895756347407314],
      [99.0536559987064,  18.896693534575107],
      [99.0523139150012,  18.898809754107987],
      [99.04929636277745, 18.89967568568116],
      [99.04684283917487, 18.89992801012353],
      [99.04476268182509, 18.900382164278327],
      [99.04230918430659, 18.901189518374096],
      [99.04134912427759, 18.901593194246402],
      [99.0399090568535,  18.901088542276085],
      [99.03862889148036, 18.899221536659525],
      [99.03740215435027, 18.897556270455567],
      [99.03628208102691, 18.895537759762504],
      [99.03350851808028, 18.89432665479154],
      [99.02929490548644, 18.89266134765623],
      [99.02736970627296, 18.892991675126737],
      [99.02642613447807, 18.894249629542074],
      [99.02548249771354, 18.894574280804164],
      [99.0248390146906,  18.89331634728528],
      [99.02363797889791, 18.89315404398387],
      [99.02273735608469, 18.893965627919613],
    ],
  },
  {
    id: 5,
    emoji: '',
    title: 'โซนบางเขน',
    area: 'บางเขน, เชียงใหม่',
    description: 'ตัวเลือกอื่นๆ ในบริเวณใกล้เคียง',
    lat: 18.885296,
    lng: 99.020596, zoom: 14,
    available: 12, price: 2800,
    tags: ['ราคาดี'],
    tagIds: ['cheap'],
    polygon: [
      [99.01073580915659, 18.89282586634104],
      [99.01312565970102, 18.888335908519863],
      [99.01602875638679, 18.873857414698378],
      [99.02888283423653, 18.874335935501918],
      [99.03407261544817, 18.878591404546484],
      [99.03438846861997, 18.881946553342303],
      [99.03179127603153, 18.887398253989815],
      [99.03008146662881, 18.88805730912813],
      [99.01072833341038, 18.892841840161026],
    ],
  },
  {
    id: 6,
    emoji: '',
    title: 'โซน สภ.แม่โจ้',
    area: 'สภ.แม่โจ้, เชียงใหม่',
    description: 'สภ.แม่โจ้',
    lat: 18.882729923535294,
    lng: 99.00589388991779,
    zoom: 14,
    available: 12, price: 2800,
    tags: ['ราคาดี'],
    tagIds: ['cheap'],
    polygon: [
      [99.01008149037267, 18.893048005249753],
      [98.99771602824228, 18.887566579598257],
      [99.00028239486448, 18.87402656336262],
      [99.01533107867618, 18.87542496452656],
      [99.01307565064553, 18.88701463266598],
      [99.01237569806699, 18.889074874182484],
      [99.01008149104473, 18.89301121903476],
    ],
  }
])

const selectedZone = ref(zones.value[0])

const filteredZones = computed(() => {
  if (activeTagIds.value.length === 0) return zones.value
  return zones.value.filter(z =>
    z.tagIds.some(t => activeTagIds.value.includes(t))
  )
})
</script>

<style scoped>
/* ── Layout ── */
.zones-page {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #0f172a;
}

/* ── Zone pills bottom bar ── */
.zone-pills-bar {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 30;
  width: calc(100% - 32px);
  max-width: 960px;
  display: flex;
  align-items: center;
  gap: 8px;
  pointer-events: none;
}
.zone-pills {
  display: flex;
  flex: 1;
  gap: 8px;
  overflow-x: auto;
  padding: 12px 16px;
  background: rgba(15, 23, 42, 0.82);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 20px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.5);
  pointer-events: all;
  scrollbar-width: none;
}
.zone-pills::-webkit-scrollbar { display: none; }

/* scroll arrow buttons */
.scroll-btn {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.1);
  background: rgba(15, 23, 42, 0.82);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: #94a3b8;
  cursor: pointer;
  pointer-events: all;
  transition: all 0.18s ease;
  box-shadow: 0 4px 16px rgba(0,0,0,0.4);
}
.scroll-btn svg {
  width: 14px;
  height: 14px;
  fill: currentColor;
}
.scroll-btn:hover {
  background: rgba(255,255,255,0.12);
  border-color: rgba(255,255,255,0.22);
  color: #fff;
  transform: scale(1.08);
}

.zone-pill {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 14px;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.08);
  background: rgba(255,255,255,0.04);
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
  flex-shrink: 0;
}
.zone-pill:hover {
  background: rgba(255,255,255,0.1);
  border-color: rgba(255,255,255,0.18);
  transform: translateY(-1px);
}
.zone-pill-active {
  background: rgba(16,185,129,0.15);
  border-color: #10b981;
  box-shadow: 0 0 16px rgba(16,185,129,0.2);
  transform: translateY(-2px);
}

.pill-title { font-size: 0.75rem; font-weight: 700; color: #e2e8f0; }
.pill-price { font-size: 0.7rem; color: #64748b; }
.avail-ok  { font-size: 0.65rem; font-weight: 700; color: #34d399;
             background: rgba(16,185,129,0.12); padding: 2px 7px; border-radius: 6px; }
.avail-full { font-size: 0.65rem; font-weight: 700; color: #f87171;
              background: rgba(248,113,113,0.12); padding: 2px 7px; border-radius: 6px; }

.pill-empty { display: flex; align-items: center; gap: 6px; color: #475569; font-size: 0.8rem; white-space: nowrap; }
.pill-empty-reset { color: #34d399; font-size: 0.8rem; background: none; border: none; cursor: pointer; padding: 0; }
.pill-empty-reset:hover { text-decoration: underline; }
</style>
