<template>
  <div class="page">

    <!-- ===== HERO ===== -->
    <section class="hero">
      <img class="hero-img" src="https://images.unsplash.com/photo-1625492206717-61c584a8b11e?w=1200&q=80&auto=format&fit=crop" alt="Pattaya" />
      <div class="hero-overlay"></div>
      <div class="hero-body">
        <div class="hero-date">🌊 29–30 พ.ค. 2026</div>
        <h1 class="hero-title">Pattaya<br/><span>Summer Trip</span></h1>
        <p class="hero-tags">ทะเล &nbsp;·&nbsp; คาเฟ่ &nbsp;·&nbsp; Local Food &nbsp;·&nbsp; ชิลไม่รีบ</p>
        <div class="hero-hotel">
          <span>🏨</span>
          <div>
            <strong>Zand Morada Pattaya</strong>
            <small>ติดหาดจอมเทียน · ⭐ 4.2</small>
          </div>
        </div>
      </div>
      <div class="hero-wave"></div>
    </section>

    <!-- ===== STATS BAR ===== -->
    <div class="stats-bar">
      <div class="stat"><span class="stat-n">2</span><span class="stat-l">วัน</span></div>
      <div class="stat-div"></div>
      <div class="stat"><span class="stat-n">2</span><span class="stat-l">จังหวัด</span></div>
      <div class="stat-div"></div>
      <div class="stat"><span class="stat-n">🦐</span><span class="stat-l">ซีฟู้ด</span></div>
      <div class="stat-div"></div>
      <div class="stat"><span class="stat-n">☕</span><span class="stat-l">คาเฟ่</span></div>
    </div>

    <div class="infographic">

      <!-- ==================== DAY 1 ==================== -->
      <div class="day-banner day1-banner">
        <div class="day-banner-inner">
          <span class="day-num">DAY 1</span>
          <span class="day-date">29 พ.ค. ☀️</span>
        </div>
        <div class="day-route">กรุงเทพ → บางแสน → พัทยา</div>
      </div>

      <!-- STOP: ออกเดินทาง -->
      <div class="stop">
        <div class="stop-header bkg-depart">
          <div class="stop-icon">🚗</div>
          <div class="stop-meta">
            <div class="stop-time">09:00 น.</div>
            <div class="stop-name">ออกเดินทางจากกรุงเทพ</div>
          </div>
        </div>
        <div class="stop-body">
          <div class="tip-box">
            💡 แนะนำออกสายหน่อย — รถไม่แน่นมาก และถึงบางแสนกำลังหิวพอดี
          </div>
        </div>
      </div>

      <!-- STOP: บางแสน -->
      <div class="stop">
        <div class="stop-header bkg-food">
          <div class="stop-icon">🍜</div>
          <div class="stop-meta">
            <div class="stop-time">แวะ</div>
            <div class="stop-name">บางแสน — กินและเดินเล่น</div>
          </div>
        </div>
        <img class="stop-photo" src="https://images.unsplash.com/photo-1631636972135-683539228f19?w=800&q=80&auto=format&fit=crop" alt="หาดบางแสน ชลบุรี" />
        <div class="stop-body">
          <div class="category-label seafood-label">🦐 ร้านซีฟู้ด / Local</div>
          <div class="chip-scroll">
            <a class="chip chip-seafood" v-for="p in bangsaenSeafood" :key="p.name" :href="p.maps" target="_blank" rel="noopener">
              <div class="chip-name">{{ p.name }} <span class="pin">📍</span></div>
              <div class="chip-desc">{{ p.desc }}</div>
            </a>
          </div>
          <div class="category-label cafe-label">☕ คาเฟ่ / Brunch</div>
          <div class="chip-scroll">
            <a class="chip chip-cafe" v-for="p in bangsaenCafe" :key="p.name" :href="p.maps" target="_blank" rel="noopener">
              <div class="chip-name">{{ p.name }} <span class="pin">📍</span></div>
              <div class="chip-desc">{{ p.desc }}</div>
            </a>
          </div>
        </div>
      </div>

      <!-- STOP: อควาเรียม -->
      <div class="stop">
        <div class="stop-header bkg-sea">
          <div class="stop-icon">🐠</div>
          <div class="stop-meta">
            <div class="stop-time">เที่ยว</div>
            <div class="stop-name">อควาเรียมบางแสน</div>
          </div>
        </div>
        <img class="stop-photo" src="https://images.unsplash.com/photo-1678523398416-d74bd7bdeecb?w=800&q=80&auto=format&fit=crop" alt="แมงกะพรุน อควาเรียม ไทย" />
        <div class="stop-body">
          <div class="or-choice">
            <div class="choice-item" @click="openMap('https://www.google.com/maps/search/?api=1&query=Institute+of+Marine+Science+Burapha+University+Bangsaen')">
              <div class="choice-icon">🔬</div>
              <div class="choice-text">Institute of Marine Science<br/><small>Burapha University 📍</small></div>
            </div>
            <div class="or-badge">หรือ</div>
            <div class="choice-item" @click="openMap('https://www.google.com/maps/search/?api=1&query=Bangsaen+Aquarium+Chonburi')">
              <div class="choice-icon">🐡</div>
              <div class="choice-text">Bangsaen Aquarium 📍</div>
            </div>
          </div>
          <div class="tag-row">
            <span class="tag tag-blue" v-for="a in aquariumActivities" :key="a">{{ a }}</span>
          </div>
          <div class="bonus-bar">
            <span class="bonus-label">⏰ ถ้ามีเวลา</span>
            <a class="tag tag-yellow tag-link" v-for="p in extraBangsaen" :key="p.name" :href="p.maps" target="_blank" rel="noopener">{{ p.name }} 📍</a>
          </div>
        </div>
      </div>

      <!-- STOP: เช็กอิน -->
      <div class="stop">
        <div class="stop-header bkg-hotel">
          <div class="stop-icon">🏨</div>
          <div class="stop-meta">
            <div class="stop-time">14:00 น.</div>
            <div class="stop-name">เช็กอินโรงแรม</div>
          </div>
        </div>
        <div class="stop-body">
          <div class="hotel-card" @click="openMap('https://www.google.com/maps/search/?api=1&query=Zand+Morada+Pattaya+Jomtien')">
            <div class="hotel-card-name">Zand Morada Pattaya 📍</div>
            <div class="hotel-card-tags">
              <span>⭐ 4.2</span>
              <span>📞 038-706-111</span>
              <span>🌊 ติดหาดจอมเทียน</span>
            </div>
            <div class="hotel-perks">
              <div class="perk">✓ เดินลงทะเลได้เลย</div>
              <div class="perk">✓ แสงช่วงเย็นสวยมาก</div>
            </div>
          </div>
        </div>
      </div>

      <!-- STOP: กิจกรรมแนะนำ -->
      <div class="stop">
        <div class="stop-header bkg-activity">
          <div class="stop-icon">🎡</div>
          <div class="stop-meta">
            <div class="stop-time">แนะนำ</div>
            <div class="stop-name">กิจกรรมพัทยา</div>
          </div>
        </div>
        <div class="stop-body">
          <div class="category-label activity-label">🏛️ สถานที่ท่องเที่ยว</div>
          <div class="chip-scroll">
            <div class="chip chip-activity" v-for="a in pattayaAttractions" :key="a.name" @click="openMap(a.maps)">
              <div class="chip-name">{{ a.name }} 📍</div>
              <div class="chip-desc">{{ a.desc }}</div>
            </div>
          </div>
          <div class="tip-box" style="margin-top:0.75rem">
            ⛴️ <strong>เกาะล้าน</strong> — นั่ง ferry จากท่าเรือบาลีฮาย ~30 นาที หาดสวยกว่ามาก เหมาะถ้ามีเวลาทั้งวัน
          </div>
        </div>
      </div>

      <!-- STOP: จอมเทียน -->
      <div class="stop">
        <div class="stop-header bkg-sunset">
          <div class="stop-icon">🌅</div>
          <div class="stop-meta">
            <div class="stop-time">เย็น</div>
            <div class="stop-name">หาดจอมเทียน</div>
          </div>
        </div>
        <img class="stop-photo" src="https://images.unsplash.com/photo-1584695930350-a36d5cf9b192?w=800&q=80&auto=format&fit=crop" alt="Jomtien Beach" />
        <div class="stop-body">
          <div class="tag-row">
            <span class="tag tag-blue" v-for="a in jomtienActivities" :key="a">{{ a }}</span>
          </div>
        </div>
      </div>

      <!-- STOP: ร้านอาหารเย็น -->
      <div class="stop">
        <div class="stop-header bkg-food">
          <div class="stop-icon">🍽️</div>
          <div class="stop-meta">
            <div class="stop-time">ค่ำ</div>
            <div class="stop-name">ร้านอาหารเย็น พัทยา</div>
          </div>
        </div>
        <img class="stop-photo" src="https://images.unsplash.com/photo-1746715803504-8057b4fb6f08?w=800&q=80&auto=format&fit=crop" alt="The Glass House Pattaya" />
        <div class="stop-body">
          <div class="category-label seafood-label">local + ร้านดัง + วิวดี</div>
          <div class="chip-scroll">
            <a class="chip chip-seafood" v-for="p in pattayaDinner" :key="p.name" :href="p.maps" target="_blank" rel="noopener">
              <div class="chip-name">{{ p.name }} <span class="pin">📍</span></div>
              <div class="chip-desc">{{ p.desc }}</div>
            </a>
          </div>
        </div>
      </div>

      <!-- STOP: กลับโรงแรม -->
      <div class="stop">
        <div class="stop-header bkg-night">
          <div class="stop-icon">🌃</div>
          <div class="stop-meta">
            <div class="stop-time">คืน</div>
            <div class="stop-name">กลับโรงแรม / พักผ่อน</div>
          </div>
        </div>
      </div>

      <!-- ==================== DAY 2 ==================== -->
      <div class="day-banner day2-banner">
        <div class="day-banner-inner">
          <span class="day-num">DAY 2</span>
          <span class="day-date">30 พ.ค. 🌤️</span>
        </div>
        <div class="day-route">พัทยา → บางแสน/อ่างศิลา → กรุงเทพ</div>
      </div>

      <!-- STOP: คาเฟ่เช้า -->
      <div class="stop">
        <div class="stop-header bkg-cafe">
          <div class="stop-icon">☕</div>
          <div class="stop-meta">
            <div class="stop-time">เช้า</div>
            <div class="stop-name">คาเฟ่ + Brunch พัทยา</div>
          </div>
        </div>
        <img class="stop-photo" src="https://images.unsplash.com/photo-1617676367459-e25e7d90c02a?w=800&q=80&auto=format&fit=crop" alt="Thai cafe" />
        <div class="stop-body">
          <div class="chip-scroll">
            <a class="chip chip-cafe" v-for="p in pattayaCafe" :key="p.name" :href="p.maps" target="_blank" rel="noopener">
              <div class="chip-name">{{ p.name }} <span class="pin">📍</span></div>
              <div class="chip-desc">{{ p.desc }}</div>
            </a>
          </div>
        </div>
      </div>

      <!-- STOP: ของกินก่อนกลับ -->
      <div class="stop">
        <div class="stop-header bkg-food">
          <div class="stop-icon">🍛</div>
          <div class="stop-meta">
            <div class="stop-time">สาย</div>
            <div class="stop-name">ของกินก่อนกลับ</div>
          </div>
        </div>
        <div class="stop-body">
          <div class="chip-scroll">
            <a class="chip chip-seafood" v-for="p in pattayaLocal" :key="p.name" :href="p.maps" target="_blank" rel="noopener">
              <div class="chip-name">{{ p.name }} <span class="pin">📍</span></div>
              <div class="chip-desc">{{ p.desc }}</div>
            </a>
          </div>
        </div>
      </div>

      <!-- STOP: ขากลับ -->
      <div class="stop">
        <div class="stop-header bkg-depart">
          <div class="stop-icon">🚗</div>
          <div class="stop-meta">
            <div class="stop-time">บ่าย</div>
            <div class="stop-name">ขากลับกรุงเทพ</div>
          </div>
        </div>
        <div class="stop-body">
          <div class="category-label" style="color:#92400e">แวะระหว่างทาง</div>
          <div class="tag-row">
            <a class="tag tag-yellow tag-link" v-for="p in stopOnWayBack" :key="p.name" :href="p.maps" target="_blank" rel="noopener">{{ p.name }} 📍</a>
          </div>
        </div>
      </div>

      <!-- ==================== SUMMARY ==================== -->
      <div class="summary">
        <div class="summary-title">🌴 สรุปเส้นทาง</div>
        <div class="route-card">
          <div class="route-day-label">DAY 1</div>
          <div class="route-steps">
            <span class="rs">กรุงเทพ</span>
            <span class="ra">→</span>
            <span class="rs">บางแสน</span>
            <span class="ra">→</span>
            <span class="rs">อควาเรียม</span>
            <span class="ra">→</span>
            <span class="rs">คาเฟ่</span>
            <span class="ra">→</span>
            <span class="rs">เช็กอิน</span>
            <span class="ra">→</span>
            <span class="rs">จอมเทียน</span>
            <span class="ra">→</span>
            <span class="rs">Dinner</span>
          </div>
        </div>
        <div class="route-card">
          <div class="route-day-label">DAY 2</div>
          <div class="route-steps">
            <span class="rs">คาเฟ่</span>
            <span class="ra">→</span>
            <span class="rs">Brunch</span>
            <span class="ra">→</span>
            <span class="rs">บางแสน/อ่างศิลา</span>
            <span class="ra">→</span>
            <span class="rs">กรุงเทพ</span>
          </div>
        </div>
        <div class="summary-note">
          ร้านซีฟู้ด คาเฟ่ และโซนจอมเทียน/บางแสน<br/>ยังเป็นโซนฮิตสายเที่ยวทะเลปี 2026 🌊
        </div>
      </div>

    </div>
  </div>
</template>

<script>
const gmap = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

export default {
  name: 'PattayaPage',
  data() {
    return {
      bangsaenSeafood: [
        { name: 'Jarin Bangsaen', desc: 'ซีฟู้ดเจ้าดัง รสจัด วิวทะเล', maps: gmap('Jarin Bangsaen Restaurant บางแสน') },
        { name: "Andy's Seafood", desc: 'ฟีลบ้านๆ ราคาดี ของสด', maps: gmap("Andy's Seafood Bangsaen") },
        { name: 'ครัวลุงแถม', desc: 'อาหารตามสั่ง คนท้องถิ่นเยอะ', maps: gmap('ครัวลุงแถม บางแสน') },
        { name: 'เจ๊เปิ้ล หาดวอน', desc: 'ริมทะเล หอย ปู ปลา สด', maps: gmap('เจ๊เปิ้ล หาดวอน บางแสน') },
        { name: 'ป้าติ๋มส้มตำ', desc: 'ส้มตำ+ซีฟู้ด ราคาดีมาก', maps: gmap('ป้าติ๋มส้มตำ หาดวอน บางแสน') },
        { name: 'ร้านข้าวต้มปลา หาดบางแสน', desc: 'เช้าๆ ข้าวต้มปลาสด ร้อนๆ ริมทะเล', maps: gmap('ร้านข้าวต้มปลา บางแสน ชลบุรี') },
        { name: 'ตลาดหนองมน', desc: 'ตลาดของกิน local เด็ดๆ ราคาถูก', maps: gmap('ตลาดหนองมน ชลบุรี') },
      ],
      bangsaenCafe: [
        { name: 'Quincy Jones Bang Saen', desc: 'brunch โทน summer ถ่ายรูปสวย', maps: gmap('Quincy Jones Bang Saen Cafe') },
        { name: "Earl Grey Cafe'", desc: 'mood ดี ใกล้ทะเล', maps: gmap("Earl Grey Cafe Bangsaen") },
        { name: 'SAN Coffee', desc: 'specialty coffee สายกาแฟ', maps: gmap('SAN Coffee Bangsaen') },
        { name: 'Dream Cottage', desc: 'คาเฟ่สวน ฟีลพักผ่อน', maps: gmap('Dream Cottage We Cottage Bangsaen') },
        { name: 'SEA SALT Bang Phra', desc: 'วิวทะเล sunset สวยมาก', maps: gmap('SEA SALT Bang Phra Chonburi') },
        { name: 'Baan Rabiang Nam', desc: 'คาเฟ่ริมน้ำ บรรยากาศเงียบสงบ', maps: gmap('Baan Rabiang Nam Bangsaen') },
      ],
      aquariumActivities: ['เดินอควาเรียม', 'ดูแมงกะพรุน', 'อุโมงค์ปลา', 'ถ่ายรูป', 'เดินหาดต่อ'],
      extraBangsaen: [
        { name: 'เขาสามมุก', maps: gmap('เขาสามมุก บางแสน') },
        { name: 'จุดชมวิวบางแสน', maps: gmap('จุดชมวิวบางแสน ชลบุรี') },
        { name: 'ตลาดปลาญี่ปุ่นอ่างศิลา', maps: gmap('ตลาดปลาอ่างศิลา ชลบุรี') },
      ],
      jomtienActivities: ['เดินริมหาด', 'เช่าเสื่อชิล', 'เล่นน้ำ', 'ถ่ายรูป sunset', 'ขี่ ATV', 'คาเฟ่ริมทะเล', 'Jet Ski', 'Parasailing'],
      pattayaAttractions: [
        { name: 'ปราสาทสัจธรรม', desc: 'ไม้แกะสลักทั้งหลัง งามมาก ติดทะเล', maps: gmap('Sanctuary of Truth Pattaya') },
        { name: 'Art in Paradise', desc: '3D interactive art ถ่ายรูปสนุกมาก', maps: gmap('Art in Paradise Pattaya') },
        { name: 'Pattaya Floating Market', desc: 'ตลาดน้ำ 4 ภาค ของกินเยอะ', maps: gmap('Pattaya Floating Market') },
        { name: 'Terminal 21 Pattaya', desc: 'ช้อปปิ้ง + food court นานาชาติ', maps: gmap('Terminal 21 Pattaya') },
        { name: 'Cartoon Network Amazone', desc: 'Water park ธีม CN สนุกมาก', maps: gmap('Cartoon Network Amazone Water Park Pattaya') },
        { name: 'Nong Nooch Garden', desc: 'สวนพฤกษศาสตร์ยักษ์ ถ่ายรูปสวย', maps: gmap('Nong Nooch Tropical Garden Pattaya') },
      ],
      pattayaDinner: [
        { name: 'Lung Sawai Seafood', desc: 'ซีฟู้ดตำนาน ของสดมาก', maps: gmap('ร้านลุงสวาย อาหารทะเล พัทยา') },
        { name: 'Tonhard Seafood', desc: 'local ราคาดี ใกล้จอมเทียน', maps: gmap('Tonhard Seafood Pattaya') },
        { name: 'Salt Pattaya', desc: 'วิวทะเล บรรยากาศดี', maps: gmap('Salt Pattaya Restaurant') },
        { name: 'Pladao Cafe', desc: 'คาเฟ่+อาหารริมทะเล', maps: gmap('Pladao Cafe Pattaya') },
        { name: 'The Glass House', desc: 'ร้านดัง วิวทะเล โรแมนติก', maps: gmap('The Glass House Pattaya') },
        { name: 'Cave Beach Club', desc: 'beach club สาย summer', maps: gmap('Cave Beach Club Pattaya') },
        { name: 'The Sky Gallery', desc: 'วิวพระอาทิตย์ตก', maps: gmap('The Sky Gallery Pattaya') },
        { name: 'Mantra Restaurant', desc: 'ร้านดังหลายสไตล์ บรรยากาศดีมาก', maps: gmap('Mantra Restaurant Bar Pattaya') },
        { name: 'Rimpa Lapin', desc: 'rooftop + วิวเมืองพัทยากลางคืน', maps: gmap('Rimpa Lapin Pattaya') },
        { name: 'Oasis Sea World', desc: 'ซีฟู้ดสด เลือกเองได้ ราคาดี', maps: gmap('Oasis Sea World Pattaya') },
        { name: 'Nong Nooch Restaurant', desc: 'อาหารไทย บรรยากาศสวนสวย', maps: gmap('Nong Nooch Restaurant Pattaya') },
      ],
      pattayaCafe: [
        { name: 'Sheeva Cafe', desc: 'mood เกาหลี ดังมาก', maps: gmap('Sheeva Cafe Pattaya') },
        { name: 'Albatross Coffee', desc: 'specialty coffee จริงจัง', maps: gmap('Albatross Coffee Roasters Pattaya') },
        { name: 'Backstreet House', desc: 'ฟีลญี่ปุ่น สวยมาก', maps: gmap('Backstreet House Pattaya') },
        { name: 'Skoop Beach Cafe', desc: 'ไอศกรีม+คาเฟ่ติดทะเล', maps: gmap('Skoop Beach Cafe Pattaya') },
        { name: 'Papa Beach', desc: 'มุมถ่ายรูปเยอะ', maps: gmap('Papa Beach Pattaya') },
        { name: 'Bunny Cafe', desc: 'คาเฟ่น่ารัก มีกระต่ายจริง', maps: gmap('Bunny Cafe Pattaya') },
        { name: 'Rocket Coffee Bar', desc: 'coffee specialty ติดทะเล', maps: gmap('Rocket Coffee Bar Pattaya') },
        { name: 'Beach Republic', desc: 'beach bar คาเฟ่ วิวดีมาก', maps: gmap('Beach Republic Pattaya') },
      ],
      pattayaLocal: [
        { name: 'เจ๊ตุ้มซีฟู้ด สัตหีบ', desc: 'local คนพื้นที่เยอะ', maps: gmap('เจ๊ตุ้มซีฟู้ด สัตหีบ') },
        { name: 'ป้าบุญคาเฟ่', desc: 'brunch ไทยๆ ราคาดี', maps: gmap('ป้าบุญคาเฟ่ พัทยา') },
        { name: 'แดง ดำ อาหารทะเล', desc: 'แวะขากลับได้เลย', maps: gmap('แดง ดำ อาหารทะเล พัทยา') },
        { name: 'ตลาดปลาอ่างศิลา', desc: 'ซื้อปลาสดราคาถูก ของฝาก', maps: gmap('ตลาดปลาอ่างศิลา ชลบุรี') },
        { name: 'ก๋วยเตี๋ยวเรือบางแสน', desc: 'อร่อยถูก ฟีล local มาก', maps: gmap('ก๋วยเตี๋ยวเรือ บางแสน ชลบุรี') },
      ],
      stopOnWayBack: [
        { name: 'Khao Sam Muk', maps: gmap('เขาสามมุก ชลบุรี') },
        { name: 'Ang Sila Fish Market', maps: gmap('ตลาดปลาอ่างศิลา ชลบุรี') },
        { name: 'J Space Bangsaen', maps: gmap('J Space Bangsaen') },
        { name: 'HarborLand Pattaya', maps: gmap('HarborLand Pattaya') },
      ],
    }
  },
  methods: {
    openMap(url) {
      window.open(url, '_blank', 'noopener')
    }
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;500;600;700;800&display=swap');

* { box-sizing: border-box; }

a.chip, a.tag { text-decoration: none; color: inherit; }
a.chip:active, .hotel-card:active, .choice-item:active { opacity: 0.75; }
.hotel-card, .choice-item { cursor: pointer; }

.page {
  min-height: 100vh;
  background: #f0f9ff;
  font-family: 'Prompt', sans-serif;
  color: #0c4a6e;
}

/* ===== HERO ===== */
.hero {
  position: relative;
  height: 100svh;
  min-height: 560px;
  max-height: 800px;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
}

.hero-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 60%;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(2,132,199,0.3) 0%,
    rgba(2,132,199,0.55) 50%,
    rgba(0,0,0,0.65) 100%
  );
}

.hero-body {
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 2rem 1.5rem 5rem;
  color: #fff;
}

.hero-date {
  display: inline-block;
  background: rgba(255,255,255,0.2);
  border: 1px solid rgba(255,255,255,0.45);
  border-radius: 999px;
  padding: 0.25rem 1rem;
  font-size: 0.85rem;
  font-weight: 500;
  margin-bottom: 0.75rem;
}

.hero-title {
  font-size: clamp(2.4rem, 10vw, 4rem);
  font-weight: 800;
  line-height: 1.1;
  margin: 0 0 0.6rem;
  text-shadow: 0 2px 16px rgba(0,0,0,0.3);
}

.hero-title span {
  color: #fde68a;
}

.hero-tags {
  font-size: 0.9rem;
  color: rgba(255,255,255,0.85);
  margin-bottom: 1.25rem;
}

.hero-hotel {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  background: rgba(255,255,255,0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.35);
  border-radius: 14px;
  padding: 0.6rem 1.1rem;
  font-size: 0.9rem;
}

.hero-hotel strong { display: block; font-weight: 700; }
.hero-hotel small  { display: block; opacity: 0.8; font-size: 0.78rem; }
.hero-hotel > span { font-size: 1.4rem; }

.hero-wave {
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 56px;
  background: #f0f9ff;
  clip-path: ellipse(60% 100% at 50% 100%);
  z-index: 3;
}

/* ===== STATS BAR ===== */
.stats-bar {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0;
  background: #fff;
  border-bottom: 2px solid #e0f2fe;
  padding: 0.85rem 0;
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 1.5rem;
}

.stat-n {
  font-size: 1.3rem;
  font-weight: 800;
  color: #0ea5e9;
  line-height: 1;
}

.stat-l {
  font-size: 0.72rem;
  color: #64748b;
  margin-top: 2px;
}

.stat-div {
  width: 1px;
  height: 2rem;
  background: #e0f2fe;
}

/* ===== INFOGRAPHIC WRAPPER ===== */
.infographic {
  max-width: 480px;
  margin: 0 auto;
  padding: 1.5rem 0 3rem;
}

/* ===== DAY BANNER ===== */
.day-banner {
  margin: 1.5rem 1rem 0.75rem;
  border-radius: 20px;
  padding: 1.1rem 1.4rem;
  color: #fff;
}

.day1-banner {
  background: linear-gradient(135deg, #f59e0b, #fbbf24);
  color: #78350f;
}

.day2-banner {
  background: linear-gradient(135deg, #0ea5e9, #38bdf8);
  color: #fff;
  margin-top: 2rem;
}

.day-banner-inner {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  margin-bottom: 0.3rem;
}

.day-num {
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: 1px;
}

.day-date {
  font-size: 1rem;
  font-weight: 600;
  opacity: 0.85;
}

.day-route {
  font-size: 0.8rem;
  opacity: 0.75;
  font-weight: 500;
}

/* ===== STOP BLOCK ===== */
.stop {
  margin: 0.75rem 1rem;
  background: #fff;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 2px 16px rgba(14,165,233,0.08);
  border: 1px solid #e0f2fe;
}

/* Stop header backgrounds */
.stop-header {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.9rem 1.1rem;
}

.bkg-depart { background: linear-gradient(90deg, #fff7ed, #fffbeb); }
.bkg-food   { background: linear-gradient(90deg, #f0fdf4, #f7fef9); }
.bkg-sea    { background: linear-gradient(90deg, #ecfeff, #f0f9ff); }
.bkg-hotel  { background: linear-gradient(90deg, #e0f2fe, #f0f9ff); }
.bkg-sunset { background: linear-gradient(90deg, #fff7ed, #fef9ee); }
.bkg-cafe   { background: linear-gradient(90deg, #fefce8, #fffef0); }
.bkg-night    { background: linear-gradient(90deg, #1e293b, #334155); }
.bkg-activity { background: linear-gradient(90deg, #f5f3ff, #ede9fe); }
.bkg-night .stop-time, .bkg-night .stop-name { color: #e2e8f0; }

.stop-icon {
  font-size: 1.6rem;
  width: 2.6rem;
  height: 2.6rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: rgba(255,255,255,0.6);
  border-radius: 50%;
}

.stop-meta { flex: 1; }

.stop-time {
  font-size: 0.72rem;
  font-weight: 700;
  color: #0ea5e9;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.stop-name {
  font-size: 1rem;
  font-weight: 700;
  color: #0c4a6e;
  line-height: 1.2;
}

/* Stop photo */
.stop-photo {
  width: 100%;
  height: 170px;
  object-fit: cover;
  display: block;
}

/* Stop body */
.stop-body {
  padding: 0.9rem 1.1rem 1.1rem;
}

/* ===== TIP BOX ===== */
.tip-box {
  background: #fffbeb;
  border-left: 3px solid #f59e0b;
  border-radius: 0 10px 10px 0;
  padding: 0.6rem 0.9rem;
  font-size: 0.85rem;
  color: #92400e;
  line-height: 1.5;
}

/* ===== CATEGORY LABELS ===== */
.category-label {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin-bottom: 0.5rem;
}

.seafood-label { color: #059669; }
.cafe-label    { color: #b45309; }

/* ===== CHIP HORIZONTAL SCROLL ===== */
.chip-scroll {
  display: flex;
  gap: 0.55rem;
  overflow-x: auto;
  padding-bottom: 0.5rem;
  margin-bottom: 0.75rem;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}

.chip-scroll::-webkit-scrollbar { display: none; }

.chip {
  flex-shrink: 0;
  width: 140px;
  border-radius: 14px;
  padding: 0.65rem 0.8rem;
}

.chip-seafood {
  background: #f0fdf4;
  border: 1.5px solid #86efac;
}

.chip-cafe {
  background: #fefce8;
  border: 1.5px solid #fde68a;
}

.chip-activity {
  background: #f5f3ff;
  border: 1.5px solid #c4b5fd;
  cursor: pointer;
}

.activity-label { color: #7c3aed; }

.chip-name {
  font-size: 0.82rem;
  font-weight: 700;
  color: #0c4a6e;
  margin-bottom: 0.2rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chip-desc {
  font-size: 0.73rem;
  color: #64748b;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* ===== OR CHOICE ===== */
.or-choice {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 0.75rem;
  flex-wrap: wrap;
}

.choice-item {
  flex: 1;
  min-width: 120px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #e0f2fe;
  border: 1px solid #bae6fd;
  border-radius: 12px;
  padding: 0.55rem 0.75rem;
}

.choice-icon { font-size: 1.2rem; }

.choice-text {
  font-size: 0.8rem;
  font-weight: 600;
  color: #0c4a6e;
  line-height: 1.3;
}

.choice-text small { font-weight: 400; color: #64748b; font-size: 0.72rem; }

.or-badge {
  font-size: 0.75rem;
  font-weight: 700;
  color: #94a3b8;
  flex-shrink: 0;
}

/* ===== TAG ROW ===== */
.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 0.5rem;
}

.tag {
  border-radius: 999px;
  padding: 0.3rem 0.8rem;
  font-size: 0.78rem;
  font-weight: 500;
}

.tag-blue   { background: #e0f2fe; color: #0369a1; }
.tag-yellow { background: #fef3c7; color: #92400e; }

/* ===== BONUS BAR ===== */
.bonus-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px dashed #e0f2fe;
}

.bonus-label {
  font-size: 0.75rem;
  font-weight: 700;
  color: #b45309;
}

/* ===== HOTEL CARD ===== */
.hotel-card {
  background: linear-gradient(135deg, #ecfeff, #f0f9ff);
  border: 1.5px solid #a5f3fc;
  border-radius: 14px;
  padding: 0.9rem 1rem;
}

.hotel-card-name {
  font-size: 1rem;
  font-weight: 700;
  color: #0c4a6e;
  margin-bottom: 0.5rem;
}

.hotel-card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 0.6rem;
}

.hotel-card-tags span {
  background: #fff;
  border: 1px solid #bae6fd;
  border-radius: 8px;
  padding: 0.2rem 0.6rem;
  font-size: 0.78rem;
  color: #0369a1;
}

.hotel-perks { display: flex; flex-direction: column; gap: 0.2rem; }

.perk {
  font-size: 0.83rem;
  color: #0ea5e9;
  font-weight: 600;
}

/* ===== SUMMARY ===== */
.summary {
  margin: 2rem 1rem 0;
  background: linear-gradient(135deg, #0284c7, #0ea5e9, #38bdf8);
  border-radius: 24px;
  padding: 1.75rem 1.25rem;
  color: #fff;
}

.summary-title {
  font-size: 1.15rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 1.1rem;
}

.route-card {
  background: rgba(255,255,255,0.15);
  border: 1px solid rgba(255,255,255,0.25);
  border-radius: 14px;
  padding: 0.85rem 1rem;
  margin-bottom: 0.65rem;
}

.route-day-label {
  font-size: 0.72rem;
  font-weight: 800;
  color: #fde68a;
  letter-spacing: 1px;
  margin-bottom: 0.5rem;
}

.route-steps {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem;
}

.rs {
  background: rgba(255,255,255,0.2);
  border-radius: 999px;
  padding: 0.2rem 0.6rem;
  font-size: 0.78rem;
  font-weight: 600;
  white-space: nowrap;
}

.ra {
  font-size: 0.75rem;
  opacity: 0.7;
}

.summary-note {
  text-align: center;
  font-size: 0.8rem;
  color: rgba(255,255,255,0.75);
  margin-top: 0.9rem;
  line-height: 1.6;
}

/* ===== RESPONSIVE desktop ===== */
@media (min-width: 520px) {
  .infographic {
    padding: 2rem 0 4rem;
  }

  .stop-photo { height: 210px; }

  .chip { width: 160px; }
}
</style>
