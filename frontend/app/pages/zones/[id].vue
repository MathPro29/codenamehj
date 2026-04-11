<script setup>
import { ref, computed } from 'vue'

const route = useRoute()
const router = useRouter()

const zoneId = computed(() => Number(route.params.id))

// ── Mock zone data
const zones = [
  {
    id: 1,
    emoji: '🏫',
    title: 'โซนหน้ามหาวิทยาลัยแม่โจ้',
    area: 'หน้า ม.แม่โจ้, สันทราย, เชียงใหม่',
    description: 'ทำเลดีที่สุด ติดประตูมหาวิทยาลัย มีร้านค้า ร้านอาหาร และบริการครบครัน เดินทางง่าย',
    available: 5, price: 5500,
    tags: ['ใกล้ ม.', 'ยอดนิยม'],
    dormitories: [
      { id: 101, name: 'หอพักสุขใจ', price: 4500, rooms: 3, distance: '50 ม.', rating: 4.5, amenities: ['AC', 'WiFi', 'Security'] },
      { id: 102, name: 'อพาร์เมนต์แม่โจ้วิลล่า', price: 5500, rooms: 2, distance: '80 ม.', rating: 4.2, amenities: ['AC', 'WiFi', 'Parking'] },
      { id: 103, name: 'หอพักบ้านสวน', price: 3800, rooms: 5, distance: '120 ม.', rating: 3.9, amenities: ['Fan', 'WiFi'] },
    ],
  },
  {
    id: 2,
    emoji: '🌳',
    title: 'โซนหลังมหาวิทยาลัยแม่โจ้',
    area: 'หลัง ม.แม่โจ้, สันทราย, เชียงใหม่',
    description: 'บรรยากาศสงบ ติดธรรมชาติ ราคาเป็นมิตร เหมาะกับผู้ที่ต้องการความสงบ',
    available: 8, price: 3800,
    tags: ['ใกล้ ม.', 'ราคาดี'],
    dormitories: [
      { id: 201, name: 'หอพักธรรมชาติ', price: 3200, rooms: 6, distance: '200 ม.', rating: 4.1, amenities: ['Fan', 'WiFi', 'Garden'] },
      { id: 202, name: 'บ้านเช่าสวนสน', price: 3800, rooms: 4, distance: '350 ม.', rating: 4.3, amenities: ['AC', 'Parking'] },
    ],
  },
  {
    id: 3,
    emoji: '🏦',
    title: 'โซนซอยกรุงไทย',
    area: 'ซอยกรุงไทย, สันทราย, เชียงใหม่',
    description: 'ใกล้ธนาคาร ร้านอาหาร และตลาดสด สะดวกสบาย',
    available: 3, price: 4200,
    tags: ['ราคาดี'],
    dormitories: [
      { id: 301, name: 'หอพักกรุงทอง', price: 4200, rooms: 2, distance: '100 ม.', rating: 4.0, amenities: ['AC', 'WiFi'] },
      { id: 302, name: 'อพาร์เมนต์ซอยกรุงไทย', price: 4800, rooms: 1, distance: '150 ม.', rating: 4.6, amenities: ['AC', 'WiFi', 'Security'] },
    ],
  },
  {
    id: 4,
    emoji: '🏘️',
    title: 'โซนหลิ่งหมื่น',
    area: 'หลิ่งหมื่น, สันทราย, เชียงใหม่',
    description: 'ย่านชุมชน บรรยากาศดี ไม่ไกลจาก ม.',
    available: 0, price: 3200,
    tags: ['ราคาดี'],
    dormitories: [
      { id: 401, name: 'หอพักหลิ่งหมื่น', price: 3200, rooms: 0, distance: '500 ม.', rating: 3.7, amenities: ['Fan', 'Parking'] },
    ],
  },
  {
    id: 5,
    emoji: '🗺️',
    title: 'โซนบางเขน',
    area: 'บางเขน, เชียงใหม่',
    description: 'ตัวเลือกอื่นๆ ในบริเวณใกล้เคียง',
    available: 12, price: 2800,
    tags: ['ราคาดี'],
    dormitories: [
      { id: 501, name: 'บ้านเช่าบางเขน', price: 2800, rooms: 8, distance: '300 ม.', rating: 3.8, amenities: ['Fan', 'WiFi'] },
      { id: 502, name: 'หอพักใหม่', price: 3500, rooms: 4, distance: '400 ม.', rating: 4.0, amenities: ['AC', 'WiFi'] },
    ],
  },
  {
    id: 6,
    emoji: '🏢',
    title: 'โซน สภ.แม่โจ้',
    area: 'สภ.แม่โจ้, เชียงใหม่',
    description: 'ย่านปลอดภัย ใกล้สถานีตำรวจ สงบ',
    available: 12, price: 2800,
    tags: ['ราคาดี'],
    dormitories: [
      { id: 601, name: 'หอพักสังคมดี', price: 2800, rooms: 7, distance: '150 ม.', rating: 4.2, amenities: ['Fan', 'Security'] },
      { id: 602, name: 'อพาร์เมนต์แม่โจ้ใต้', price: 3200, rooms: 5, distance: '250 ม.', rating: 3.9, amenities: ['AC', 'WiFi'] },
    ],
  },
]

const zone = computed(() => zones.find(z => z.id === zoneId.value) || null)

// amenity icons map
const amenityIcon = {
  AC: '❄️',
  WiFi: '📶',
  Parking: '🅿️',
  Security: '🔒',
  Garden: '🌿',
  Fan: '🌀',
}
</script>

<template>
  <div class="detail-page">

    <!-- Back Button -->
    <button class="back-btn" @click="router.back()">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
      </svg>
      กลับ
    </button>

    <!-- Not found -->
    <div v-if="!zone" class="not-found">
      <span>⚠️</span>
      <p>ไม่พบโซนนี้</p>
      <button @click="router.push('/zones')">ดูโซนทั้งหมด</button>
    </div>

    <template v-else>

      <!-- Hero Section -->
      <div class="hero">
        <div class="hero-glow" />
        <div class="hero-content">
          <span class="hero-emoji">{{ zone.emoji }}</span>
          <div>
            <h1 class="hero-title">{{ zone.title }}</h1>
            <p class="hero-area">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {{ zone.area }}
            </p>
          </div>
        </div>
        <p class="hero-desc">{{ zone.description }}</p>

        <!-- Stats Row -->
        <div class="stats-row">
          <div class="stat-card">
            <span class="stat-label">ราคาเริ่มต้น</span>
            <span class="stat-value">฿{{ zone.price.toLocaleString() }}<small>/เดือน</small></span>
          </div>
          <div class="stat-card">
            <span class="stat-label">ห้องว่าง</span>
            <span class="stat-value" :class="zone.available > 0 ? 'avail-ok' : 'avail-full'">
              {{ zone.available > 0 ? zone.available + ' แห่ง' : 'เต็ม' }}
            </span>
          </div>
          <div class="stat-card">
            <span class="stat-label">หอพัก</span>
            <span class="stat-value">{{ zone.dormitories.length }} แห่ง</span>
          </div>
        </div>

        <!-- Tags -->
        <div class="tags-row">
          <span v-for="tag in zone.tags" :key="tag" class="tag">#{{ tag }}</span>
        </div>
      </div>

      <!-- Dormitory List -->
      <div class="section">
        <h2 class="section-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          รายชื่อหอพักในโซน
        </h2>

        <div class="dorm-grid">
          <div
            v-for="dorm in zone.dormitories"
            :key="dorm.id"
            class="dorm-card"
          >
            <!-- Card Glow -->
            <div class="dorm-glow" />

            <!-- Header -->
            <div class="dorm-header">
              <h3 class="dorm-name">{{ dorm.name }}</h3>
              <span class="dorm-avail" :class="dorm.rooms > 0 ? 'avail-ok' : 'avail-full'">
                {{ dorm.rooms > 0 ? `ว่าง ${dorm.rooms}` : 'เต็ม' }}
              </span>
            </div>

            <!-- Info Row -->
            <div class="dorm-info-row">
              <span class="dorm-info-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {{ dorm.distance }} จากใจกลางโซน
              </span>

              <!-- Star Rating -->
              <span class="dorm-rating">
                ⭐ {{ dorm.rating }}
              </span>
            </div>

            <!-- Amenities -->
            <div class="amenities">
              <span v-for="am in dorm.amenities" :key="am" class="amenity-chip">
                {{ amenityIcon[am] || '•' }} {{ am }}
              </span>
            </div>

            <!-- Price + CTA -->
            <div class="dorm-footer">
              <div class="dorm-price">
                <span class="price-num">฿{{ dorm.price.toLocaleString() }}</span>
                <span class="price-unit">/เดือน</span>
              </div>
              <button class="cta-btn" :disabled="dorm.rooms === 0">
                {{ dorm.rooms > 0 ? 'ดูรายละเอียด' : 'เต็มแล้ว' }}
              </button>
            </div>
          </div>
        </div>
      </div>

    </template>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;600;700;800&display=swap');

* { box-sizing: border-box; }

.detail-page {
  min-height: 100vh;
  background: #080f1e;
  padding: 80px 16px 60px;
  font-family: 'Noto Sans Thai', sans-serif;
  color: #e2e8f0;
  position: relative;
  overflow-x: hidden;
}

/* Background radial decoration */
.detail-page::before {
  content: '';
  position: fixed;
  top: -200px;
  left: 50%;
  transform: translateX(-50%);
  width: 800px;
  height: 500px;
  background: radial-gradient(ellipse, rgba(16,185,129,0.08) 0%, transparent 70%);
  pointer-events: none;
}

/* ── Back Button ── */
.back-btn {
  position: fixed;
  top: 72px;
  left: 20px;
  z-index: 50;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 12px;
  color: #94a3b8;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.back-btn svg { width: 16px; height: 16px; }
.back-btn:hover { color: #fff; border-color: rgba(255,255,255,0.25); background: rgba(255,255,255,0.08); }

/* ── Not Found ── */
.not-found {
  text-align: center;
  padding: 80px 20px;
  color: #475569;
}
.not-found span { font-size: 3rem; }
.not-found p { font-size: 1.2rem; margin: 12px 0; }
.not-found button {
  padding: 10px 24px;
  background: #10b981;
  color: #fff;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 700;
}

/* ── Hero ── */
.hero {
  max-width: 760px;
  margin: 0 auto 40px;
  padding: 32px;
  background: rgba(15, 23, 42, 0.7);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255,255,255,0.09);
  border-radius: 28px;
  box-shadow: 0 24px 64px rgba(0,0,0,0.5);
  position: relative;
  overflow: hidden;
}
.hero-glow {
  position: absolute;
  top: -60px;
  right: -60px;
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, rgba(16,185,129,0.2) 0%, transparent 70%);
  pointer-events: none;
}
.hero-content {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 12px;
}
.hero-emoji { font-size: 2.8rem; filter: drop-shadow(0 4px 12px rgba(0,0,0,0.5)); }
.hero-title {
  font-size: 1.6rem;
  font-weight: 800;
  color: #fff;
  margin: 0 0 4px;
  line-height: 1.25;
}
.hero-area {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 0.82rem;
  color: #64748b;
  margin: 0;
}
.hero-area svg { width: 13px; height: 13px; flex-shrink: 0; }
.hero-desc {
  font-size: 0.9rem;
  color: #94a3b8;
  line-height: 1.7;
  margin: 0 0 24px;
}

/* Stats */
.stats-row {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}
.stat-card {
  flex: 1;
  min-width: 120px;
  padding: 14px 16px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.stat-label { font-size: 0.67rem; font-weight: 700; color: #475569; text-transform: uppercase; letter-spacing: 0.08em; }
.stat-value { font-size: 1.2rem; font-weight: 800; color: #fff; }
.stat-value small { font-size: 0.7rem; font-weight: 500; color: #64748b; margin-left: 2px; }

/* Tags */
.tags-row { display: flex; flex-wrap: wrap; gap: 6px; }
.tag {
  padding: 3px 10px;
  background: rgba(16,185,129,0.1);
  border: 1px solid rgba(16,185,129,0.25);
  border-radius: 8px;
  font-size: 0.72rem;
  font-weight: 600;
  color: #34d399;
}

/* Avail colors */
.avail-ok { color: #34d399 !important; }
.avail-full { color: #f87171 !important; }

/* ── Section ── */
.section { max-width: 760px; margin: 0 auto; }
.section-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.15rem;
  font-weight: 800;
  color: #fff;
  margin: 0 0 20px;
}
.section-title svg { width: 20px; height: 20px; color: #10b981; flex-shrink: 0; }

/* ── Dorm Grid ── */
.dorm-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
}

.dorm-card {
  position: relative;
  overflow: hidden;
  padding: 20px;
  background: rgba(15, 23, 42, 0.75);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 20px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.4);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}
.dorm-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 48px rgba(0,0,0,0.5);
  border-color: rgba(16,185,129,0.3);
}
.dorm-glow {
  position: absolute;
  top: -40px;
  right: -40px;
  width: 100px;
  height: 100px;
  background: radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%);
  pointer-events: none;
}

.dorm-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
}
.dorm-name {
  font-size: 1rem;
  font-weight: 800;
  color: #fff;
  margin: 0;
  line-height: 1.3;
}
.dorm-avail {
  flex-shrink: 0;
  padding: 3px 10px;
  border-radius: 8px;
  font-size: 0.7rem;
  font-weight: 700;
}
.dorm-avail.avail-ok { background: rgba(16,185,129,0.12); }
.dorm-avail.avail-full { background: rgba(248,113,113,0.12); }

.dorm-info-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}
.dorm-info-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.72rem;
  color: #64748b;
}
.dorm-info-item svg { width: 12px; height: 12px; flex-shrink: 0; }
.dorm-rating { font-size: 0.78rem; font-weight: 700; color: #fbbf24; }

/* Amenities */
.amenities { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 18px; }
.amenity-chip {
  padding: 3px 9px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 8px;
  font-size: 0.68rem;
  color: #94a3b8;
}

/* Footer */
.dorm-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 16px;
  border-top: 1px solid rgba(255,255,255,0.06);
}
.dorm-price { display: flex; align-items: baseline; gap: 3px; }
.price-num { font-size: 1.25rem; font-weight: 800; color: #10b981; }
.price-unit { font-size: 0.72rem; color: #475569; }

.cta-btn {
  padding: 8px 18px;
  background: linear-gradient(135deg, #10b981, #059669);
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 14px rgba(16,185,129,0.25);
}
.cta-btn:hover:not(:disabled) {
  opacity: 0.9;
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(16,185,129,0.35);
}
.cta-btn:disabled {
  background: rgba(255,255,255,0.06);
  color: #475569;
  cursor: not-allowed;
  box-shadow: none;
}
</style>
