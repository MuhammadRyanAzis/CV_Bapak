/* ==========================================================================
   CV. VISINDO CITRA WARDHANI — Interactive Virtual Walkthrough Engine (Opsi 1)
   Pan, Zoom (mouse + touch pinch), On-Photo Navigation & Info Hotspots,
   Interactive SVG Workshop Floorplan with FOV Cone, Auto-Pan & Fullscreen.
   ========================================================================== */
(function () {
  const STATIONS = [
    {
      id: "overview",
      code: "ST-01",
      type: "photo",
      src: "assets/images/workshop-overview.jpg",
      mapX: 82, mapY: 222, fovAngle: -32,
      shortId: "Area Workshop 1.000 m²",
      shortEn: "1,000 m² Floor Overview",
      tagId: "ST-01 · PANDANGAN MENYELURUH 1.000 m²",
      tagEn: "ST-01 · 1,000 m² FLOOR OVERVIEW",
      titleId: "Pandangan Menyeluruh Area Produksi Workshop 1.000 m²",
      titleEn: "High-Angle Overview of the 1,000 m² Fabrication Floor",
      descId: "Menampilkan skala penuh area fabrikasi, jalur perakitan ACHE Structure di sisi kanan, sistem gantry hoist di sisi kiri, serta zona jib crane dan machining di ujung area kerja.",
      descEn: "Full overview of our fabrication floor showing the heavy ACHE Structure trial-assembly bay on the right, gantry hoist frame on the left, and jib crane / machining zone at the far bay.",
      hotspots: [
        { type: "nav", target: "steel-assembly", x: 73, y: 56, labelId: "Trial Assembly ACHE", labelEn: "ACHE Trial Assembly" },
        { type: "nav", target: "jib-crane", x: 69, y: 20, labelId: "Zona Jib Crane", labelEn: "Jib Crane Bay" },
        { type: "nav", target: "radial-drilling", x: 56, y: 22, labelId: "Mesin Radial Drilling", labelEn: "Radial Drilling" },
        { type: "nav", target: "gantry-bay", x: 16, y: 44, labelId: "Area Gantry Hoist", labelEn: "Gantry Hoist Bay" }
      ]
    },
    {
      id: "steel-assembly",
      code: "ST-02",
      type: "photo",
      src: "assets/images/workshop-steel-assembly.jpg",
      mapX: 168, mapY: 168, fovAngle: -16,
      shortId: "Trial Assembly ACHE",
      shortEn: "ACHE Trial Assembly",
      tagId: "ST-02 · FABRIKASI & TRIAL ASSEMBLY ACHE STRUCTURE",
      tagEn: "ST-02 · ACHE STRUCTURE FABRICATION & TRIAL ASSEMBLY",
      titleId: "Perakitan ACHE Structure & Pelat Baja Berat",
      titleEn: "Full-Scale ACHE Structure & Heavy Steel Plate Assembly",
      descId: "Perakitan uji coba (trial assembly) penuh ACHE Structure di workshop untuk memastikan akurasi sambungan, kelurusan struktur cross-bracing, dan kesiapan pemasangan sebelum mobilisasi ke lokasi proyek.",
      descEn: "Full-scale workshop trial assembly of ACHE Structure verifying weld fit-up, cross-bracing alignment, and dimensional precision prior to dispatch and on-site erection.",
      hotspots: [
        {
          type: "info", x: 54, y: 38,
          labelId: "Inspeksi Dimensi & Bracing", labelEn: "Dimensional & Bracing QC",
          titleId: "Full-Scale Trial Assembly ACHE Structure",
          titleEn: "In-House Full-Scale ACHE Structure Trial Assembly",
          bodyId: "Setiap ACHE Structure dan pelat baja ditandai (marking kode perakitan) dan dirakit percobaan terlebih dahulu di bengkel 1.000 m² guna meminimalkan koreksi saat erection di pabrik klien.",
          bodyEn: "Every ACHE Structure and heavy steel plate assembly is systematically match-marked and trial-assembled inside our 1,000 m² workshop to eliminate fit-up delays during on-site plant erection."
        },
        { type: "nav", target: "jib-crane", x: 35, y: 46, labelId: "Dekati Jib Crane", labelEn: "Move to Jib Crane" },
        { type: "nav", target: "overview", x: 12, y: 60, labelId: "Kembali ke Overview", labelEn: "Back to Overview" }
      ]
    },
    {
      id: "jib-crane",
      code: "ST-03",
      type: "photo",
      src: "assets/images/workshop-jib-crane.jpg",
      mapX: 190, mapY: 96, fovAngle: 128,
      shortId: "Jib Crane & ACHE",
      shortEn: "Jib Crane & ACHE",
      tagId: "ST-03 · RIGGING INTERNAL & JIB CRANE",
      tagEn: "ST-03 · IN-HOUSE RIGGING & JIB CRANE",
      titleId: "Sistem Jib Crane & Penanganan ACHE",
      titleEn: "Internal Jib Crane & Heavy ACHE Component Handling",
      descId: "Unit jib crane kuning melayani langsung jalur perakitan ACHE & pelat baja berat di sisi workshop sehingga pemosisian komponen berlangsung aman dan presisi.",
      descEn: "Dedicated yellow workshop jib crane directly serving the heavy ACHE & steel plate fabrication bay for safe, precise lifting and alignment of large components.",
      hotspots: [
        {
          type: "info", x: 31, y: 17,
          labelId: "Jib Crane Hoist", labelEn: "Jib Crane Hoist",
          titleId: "Sistem Angkat & Rigging Mandiri",
          titleEn: "Dedicated In-House Lifting Gear",
          bodyId: "Selain jib crane dan gantry hoist di workshop, kami memiliki 47 unit alat angkat & rigging (lier hingga 20 ton, electric winch, dan chain block 2–10 ton) untuk fabrikasi maupun erection lapangan.",
          bodyEn: "Alongside our workshop jib crane and gantry hoists, we own 47 lifting & rigging units (winches up to 20 tons, electric hoists, and 2–10 ton chain blocks) for shop and site erection."
        },
        { type: "nav", target: "steel-assembly", x: 66, y: 55, labelId: "Sisi Depan ACHE Structure", labelEn: "Front of ACHE Structure" },
        { type: "nav", target: "radial-drilling", x: 16, y: 68, labelId: "Mesin Radial Drilling", labelEn: "Radial Drilling Station" },
        { type: "nav", target: "gantry-bay", x: 86, y: 68, labelId: "Area Gantry Hoist", labelEn: "Gantry Hoist Bay" }
      ]
    },
    {
      id: "radial-drilling",
      code: "ST-04",
      type: "photo",
      src: "assets/images/workshop-radial-drilling.jpg",
      mapX: 184, mapY: 54, fovAngle: 168,
      shortId: "Radial Drilling Z3050",
      shortEn: "Radial Drilling Z3050",
      tagId: "ST-04 · HEAVY MACHINING · Z3050×16I",
      tagEn: "ST-04 · HEAVY MACHINING · Z3050×16I",
      titleId: "Stasiun Machining: Mesin Radial Drilling Z3050×16I",
      titleEn: "Heavy Machining Station: Z3050×16I Radial Drilling Machine",
      descId: "Pengerjaan pengeboran presisi komponen baja berat (flange, tube sheet, pelat sambungan, dan header industri) langsung di workshop dengan dukungan jib crane tepat di sisi mesin.",
      descEn: "In-house precision drilling of heavy steel components (flanges, tube sheets, gusset plates, and industrial headers), supported directly by the adjacent jib crane.",
      hotspots: [
        {
          type: "info", x: 40, y: 56,
          labelId: "Spesifikasi Z3050×16I", labelEn: "Z3050×16I Spec",
          titleId: "Mesin Radial Drilling Industri (Z3050×16I)",
          titleEn: "Industrial Radial Drilling Machine (Z3050×16I)",
          bodyId: "Mampu mengerjakan pola lubang presisi pada komponen baja tebal dan flange bertekanan tinggi tanpa perlu sub-kontrak machining ke luar — mempercepat jadwal pengerjaan proyek.",
          bodyEn: "Enables accurate multi-hole patterns on heavy plates and high-pressure flanges entirely in-house — ensuring tighter QC and faster fabrication turnaround."
        },
        { type: "nav", target: "jib-crane", x: 30, y: 15, labelId: "Jib Crane & ACHE", labelEn: "Jib Crane & ACHE" },
        { type: "nav", target: "gantry-bay", x: 78, y: 50, labelId: "Bentang Workshop", labelEn: "Main Gantry Bay" }
      ]
    },
    {
      id: "gantry-bay",
      code: "ST-05",
      type: "photo",
      src: "assets/images/workshop-gantry-bay.jpg",
      mapX: 98, mapY: 112, fovAngle: 52,
      shortId: "Bentang & Gantry Hoist",
      shortEn: "Roof Span & Gantry Bay",
      tagId: "ST-05 · BENTANG ATAP & GANTRY HOIST",
      tagEn: "ST-05 · WIDE-SPAN BAY & GANTRY HOIST",
      titleId: "Bentang Workshop 1.000 m² & Area Gantry Hoist",
      titleEn: "Wide-Span 1,000 m² Workshop & Overhead Gantry Hoist Bay",
      descId: "Area kerja beratap bentang lebar dengan sistem gantry hoist untuk memperlancar fabrikasi pelat besar, pengelasan GTAW/SMAW, dan akses pemuatan armada logistik proyek.",
      descEn: "Wide-span covered workshop floor equipped with overhead gantry hoists for large plate fabrication, GTAW/SMAW welding stations, and heavy logistics truck loading.",
      hotspots: [
        {
          type: "info", x: 73, y: 47,
          labelId: "Area Gantry & Loading", labelEn: "Gantry & Loading Bay",
          titleId: "Akses Fabrikasi & Mobilisasi Armada",
          titleEn: "Fabrication & Heavy Logistics Access",
          bodyId: "Struktur gantry hoist dan akses halaman luas memudahkan pemuatan komponen ke Truk PS 120, Pick Up Gran Max, maupun armada pengangkutan proyek lintas pulau.",
          bodyEn: "Overhead gantry framing and wide yard access streamline loading onto our PS 120 truck, Gran Max utility fleet, and inter-island project transport."
        },
        { type: "nav", target: "steel-assembly", x: 17, y: 63, labelId: "Trial Assembly ACHE", labelEn: "ACHE Trial Assembly" },
        { type: "nav", target: "overview", x: 47, y: 74, labelId: "Pandangan Menyeluruh", labelEn: "Floor Overview" }
      ]
    }
  ];

  function initWalkthrough() {
    const root = document.getElementById("vcw-walkthrough");
    if (!root) return;

    let currentIdx = 0;
    let scale = 1.16;
    let panX = 0;
    let panY = 0;
    let autoPan = false;
    let autoDir = 1;
    let autoRaf = null;
    let isDragging = false;
    let dragMoved = false;
    let startX = 0, startY = 0, basePanX = 0, basePanY = 0;
    let activePointers = new Map();
    let pinchStartDist = 0, pinchStartScale = 1.16;

    // Build persistent DOM skeleton
    root.innerHTML = `
      <div class="wt-shell">
        <div class="wt-stage-card" id="wt-stage-card">
          <div class="wt-hud-top">
            <div class="wt-station-pill">
              <span class="live-dot"></span>
              <span id="wt-hud-tag"></span>
              <span id="wt-zoom-readout" style="color:#94a3b8;">116%</span>
            </div>
            <div class="wt-controls">
              <button type="button" class="wt-btn" id="wt-auto" title="Auto-Pan"></button>
              <button type="button" class="wt-btn" id="wt-zoom-out" aria-label="Zoom out">−</button>
              <button type="button" class="wt-btn" id="wt-zoom-in" aria-label="Zoom in">+</button>
              <button type="button" class="wt-btn" id="wt-reset"></button>
              <button type="button" class="wt-btn" id="wt-full"></button>
            </div>
          </div>

          <div class="wt-viewport" id="wt-viewport">
            <div class="wt-drag-badge" id="wt-drag-hint"></div>
            <div class="wt-canvas" id="wt-canvas">
              <img id="wt-img" src="" alt="" />
              <div id="wt-hotspots"></div>
            </div>
            <div class="wt-callout" id="wt-callout" role="status">
              <div class="wt-callout-top">
                <strong id="wt-callout-title" style="color:var(--amber-400);font-size:0.9rem;"></strong>
                <button type="button" class="wt-callout-close" id="wt-callout-close" aria-label="Close">×</button>
              </div>
              <p id="wt-callout-body" style="margin:0;font-size:0.82rem;color:#e2e8f0;line-height:1.5;"></p>
            </div>
          </div>

          <div class="wt-hud-bottom">
            <div class="wt-caption-block">
              <h3 id="wt-title"></h3>
              <p id="wt-desc"></p>
            </div>
            <div class="wt-controls">
              <button type="button" class="wt-btn" id="wt-prev">‹</button>
              <button type="button" class="wt-btn" id="wt-next">›</button>
            </div>
          </div>
        </div>

        <!-- Interactive SVG Floorplan Blueprint -->
        <aside class="wt-blueprint-panel">
          <div>
            <div class="mono" style="font-size:0.72rem;color:var(--amber-400);letter-spacing:0.08em;text-transform:uppercase;" id="wt-bp-title"></div>
            <div style="font-size:0.78rem;color:#94a3b8;margin-top:2px;" id="wt-bp-hint"></div>
          </div>
          <div class="wt-bp-svg-wrap">
            <svg class="wt-bp-svg" id="wt-bp-svg" viewBox="0 0 260 270" role="img" aria-label="Workshop 1,000 m² Floorplan">
              <!-- Outer Workshop Perimeter (1.000 m²) -->
              <rect x="14" y="14" width="232" height="242" rx="4" fill="#0B1928" stroke="#334155" stroke-width="1.5"/>
              <!-- Blueprint Grid -->
              <g stroke="rgba(148,163,184,0.12)" stroke-width="0.7">
                <line x1="72" y1="14" x2="72" y2="256"/><line x1="130" y1="14" x2="130" y2="256"/><line x1="188" y1="14" x2="188" y2="256"/>
                <line x1="14" y1="74" x2="246" y2="74"/><line x1="14" y1="135" x2="246" y2="135"/><line x1="14" y1="196" x2="246" y2="196"/>
              </g>
              <!-- Right Zone: ACHE Structure Assembly Bay -->
              <rect x="150" y="114" width="84" height="122" fill="rgba(217,119,6,0.10)" stroke="#D97706" stroke-width="1.2" stroke-dasharray="4 3"/>
              <text x="192" y="226" fill="#F59E0B" font-family="JetBrains Mono,monospace" font-size="7" text-anchor="middle">ACHE ASSEMBLY BAY</text>
              <!-- Top-Right Zone: Radial Drilling & Jib Crane -->
              <rect x="150" y="26" width="84" height="82" fill="rgba(56,189,248,0.08)" stroke="#38BDF8" stroke-width="1" stroke-dasharray="3 3"/>
              <text x="192" y="38" fill="#7DD3FC" font-family="JetBrains Mono,monospace" font-size="6.8" text-anchor="middle">MACHINING &amp; JIB</text>
              <!-- Left Zone: Gantry Hoist & Welding Bay -->
              <rect x="26" y="42" width="96" height="134" fill="rgba(148,163,184,0.08)" stroke="#64748B" stroke-width="1" stroke-dasharray="4 3"/>
              <text x="74" y="56" fill="#94A3B8" font-family="JetBrains Mono,monospace" font-size="6.8" text-anchor="middle">GANTRY HOIST BAY</text>
              <!-- Yard / Logistics Entrance -->
              <text x="74" y="246" fill="#64748B" font-family="JetBrains Mono,monospace" font-size="6.8" text-anchor="middle">MAIN BAY / ACCESS</text>
              <!-- Dynamic Camera FOV Cone -->
              <path id="wt-fov-cone" d="" fill="rgba(245,158,11,0.22)" stroke="rgba(245,158,11,0.55)" stroke-width="1"/>
              <!-- Interactive Station Pins -->
              <g id="wt-bp-pins"></g>
            </svg>
          </div>
          <div class="wt-station-list" id="wt-station-list"></div>
        </aside>
      </div>

      <!-- 5-Thumbnail Quick Strip -->
      <div class="wt-filmstrip" id="wt-filmstrip"></div>
    `;

    const stageCard = document.getElementById("wt-stage-card");
    const viewport = document.getElementById("wt-viewport");
    const canvas = document.getElementById("wt-canvas");
    const imgEl = document.getElementById("wt-img");
    const hotspotsHost = document.getElementById("wt-hotspots");
    const callout = document.getElementById("wt-callout");

    function clampPan() {
      const rect = viewport.getBoundingClientRect();
      const maxX = Math.max(0, (rect.width * (scale - 1)) / 2);
      const maxY = Math.max(0, (rect.height * (scale - 1)) / 2);
      panX = Math.max(-maxX, Math.min(maxX, panX));
      panY = Math.max(-maxY, Math.min(maxY, panY));
    }

    function applyTransform() {
      clampPan();
      canvas.style.setProperty("--wt-scale", String(scale));
      canvas.style.transform = `translate3d(${panX.toFixed(1)}px, ${panY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      document.getElementById("wt-zoom-readout").textContent = `${Math.round(scale * 100)}%`;
      // Inverse-scale hotspots so markers stay crisp regardless of zoom
      hotspotsHost.querySelectorAll(".wt-hotspot").forEach(hs => {
        hs.style.transform = `translate(-50%, -50%) scale(${(1 / scale).toFixed(3)})`;
      });
    }

    function stopAutoPan() {
      autoPan = false;
      if (autoRaf) cancelAnimationFrame(autoRaf);
      autoRaf = null;
      updateAutoBtn();
    }

    function updateAutoBtn() {
      const btn = document.getElementById("wt-auto");
      btn.classList.toggle("is-active", autoPan);
      btn.textContent = autoPan ? `⏸ ${VCW.t("facilities.wtAutoStop")}` : `▶ ${VCW.t("facilities.wtAutoPlay")}`;
    }

    function runAutoPan() {
      if (!autoPan) return;
      if (scale < 1.24) scale = 1.24;
      const rect = viewport.getBoundingClientRect();
      const maxX = Math.max(10, (rect.width * (scale - 1)) / 2);
      panX += autoDir * 0.45;
      if (panX >= maxX - 1) autoDir = -1;
      else if (panX <= -maxX + 1) autoDir = 1;
      applyTransform();
      autoRaf = requestAnimationFrame(runAutoPan);
    }

    function updateFovCone(st) {
      const rad = (st.fovAngle * Math.PI) / 180;
      const spread = (32 * Math.PI) / 180;
      const r = 52;
      const x1 = st.mapX + Math.cos(rad - spread) * r;
      const y1 = st.mapY + Math.sin(rad - spread) * r;
      const x2 = st.mapX + Math.cos(rad + spread) * r;
      const y2 = st.mapY + Math.sin(rad + spread) * r;
      document.getElementById("wt-fov-cone").setAttribute(
        "d",
        `M ${st.mapX} ${st.mapY} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`
      );
    }

    function closeCallout() {
      callout.classList.remove("is-open");
    }

    function renderStation(animate) {
      const isEn = VCW.getLang() === "en";
      const st = STATIONS[currentIdx];
      closeCallout();

      // Update HUD text
      document.getElementById("wt-hud-tag").textContent = isEn ? st.tagEn : st.tagId;
      document.getElementById("wt-title").textContent = isEn ? st.titleEn : st.titleId;
      document.getElementById("wt-desc").textContent = isEn ? st.descEn : st.descId;
      document.getElementById("wt-drag-hint").textContent = VCW.t("facilities.wtDragHint");
      document.getElementById("wt-bp-title").textContent = VCW.t("facilities.wtBlueprintTitle");
      document.getElementById("wt-bp-hint").textContent = VCW.t("facilities.wtBlueprintHint");
      document.getElementById("wt-reset").textContent = `↺ ${VCW.t("facilities.wtReset")}`;
      const isFull = document.fullscreenElement === stageCard || stageCard.classList.contains("is-pseudo-full");
      document.getElementById("wt-full").textContent = isFull ? `✕ ${VCW.t("facilities.wtExitFull")}` : `⛶ ${VCW.t("facilities.wtFullscreen")}`;
      document.getElementById("wt-prev").title = VCW.t("facilities.wtPrev");
      document.getElementById("wt-next").title = VCW.t("facilities.wtNext");
      updateAutoBtn();

      if (animate) {
        canvas.classList.add("is-transitioning");
        setTimeout(() => {
          imgEl.src = st.src;
          imgEl.alt = isEn ? st.titleEn : st.titleId;
          scale = 1.16; panX = 0; panY = 0;
          renderHotspots(st, isEn);
          applyTransform();
          canvas.classList.remove("is-transitioning");
        }, 170);
      } else {
        imgEl.src = st.src;
        imgEl.alt = isEn ? st.titleEn : st.titleId;
        renderHotspots(st, isEn);
        applyTransform();
      }

      // Update SVG Floorplan pins & FOV cone
      updateFovCone(st);
      document.getElementById("wt-bp-pins").innerHTML = STATIONS.map((s, idx) => `
        <g class="wt-bp-pin ${idx === currentIdx ? "is-active" : ""}" data-st-idx="${idx}" transform="translate(${s.mapX},${s.mapY})">
          <circle class="pin-ring" r="14"/>
          <circle class="pin-core" r="8.5"/>
          <text y="2.8" fill="#FFFFFF" font-family="JetBrains Mono,monospace" font-size="7.5" font-weight="700" text-anchor="middle">${idx + 1}</text>
        </g>
      `).join("");

      // Update side station list
      document.getElementById("wt-station-list").innerHTML = STATIONS.map((s, idx) => `
        <button type="button" class="wt-station-item ${idx === currentIdx ? "is-active" : ""}" data-st-idx="${idx}">
          <span class="wt-station-num">0${idx + 1}</span>
          <span>${VCW.esc(isEn ? s.shortEn : s.shortId)}</span>
        </button>
      `).join("");

      // Update bottom filmstrip
      document.getElementById("wt-filmstrip").innerHTML = STATIONS.map((s, idx) => `
        <button type="button" class="wt-thumb ${idx === currentIdx ? "is-active" : ""}" data-st-idx="${idx}">
          <img src="${s.src}" alt="${VCW.esc(isEn ? s.shortEn : s.shortId)}" loading="lazy" />
          <div class="wt-thumb-cap">
            <span class="wt-thumb-code">${s.code}</span>
            ${VCW.esc(isEn ? s.shortEn : s.shortId)}
          </div>
        </button>
      `).join("");
    }

    function renderHotspots(st, isEn) {
      hotspotsHost.innerHTML = st.hotspots.map((h, i) => {
        const lbl = isEn ? h.labelEn : h.labelId;
        if (h.type === "nav") {
          return `
            <button type="button" class="wt-hotspot" style="left:${h.x}%;top:${h.y}%;" data-nav="${h.target}" title="${VCW.esc(VCW.t("facilities.wtMoveTo") + " " + lbl)}">
              <span class="wt-hs-dot">➔</span>
              <span class="wt-hs-label">${VCW.esc(lbl)}</span>
            </button>`;
        }
        return `
          <button type="button" class="wt-hotspot wt-hotspot--info" style="left:${h.x}%;top:${h.y}%;" data-info-idx="${i}" title="${VCW.esc(lbl)}">
            <span class="wt-hs-dot">i</span>
            <span class="wt-hs-label">${VCW.esc(lbl)}</span>
          </button>`;
      }).join("");
    }

    function goToId(id) {
      const idx = STATIONS.findIndex(s => s.id === id);
      if (idx >= 0) {
        stopAutoPan();
        currentIdx = idx;
        renderStation(true);
      }
    }

    function goToIndex(idx) {
      stopAutoPan();
      currentIdx = (idx + STATIONS.length) % STATIONS.length;
      renderStation(true);
    }

    // Pointer Events: Smooth Drag Pan + Two-Finger Pinch Zoom
    viewport.addEventListener("pointerdown", e => {
      if (e.target.closest(".wt-hotspot") || e.target.closest(".wt-callout")) return;
      stopAutoPan();
      viewport.setPointerCapture(e.pointerId);
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 1) {
        isDragging = true;
        dragMoved = false;
        viewport.classList.add("is-dragging");
        startX = e.clientX;
        startY = e.clientY;
        basePanX = panX;
        basePanY = panY;
      } else if (activePointers.size === 2) {
        isDragging = false;
        const pts = Array.from(activePointers.values());
        pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
        pinchStartScale = scale;
      }
    });

    viewport.addEventListener("pointermove", e => {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 2) {
        const pts = Array.from(activePointers.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        scale = Math.max(1, Math.min(2.5, pinchStartScale * (dist / pinchStartDist)));
        applyTransform();
      } else if (isDragging) {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragMoved = true;
        panX = basePanX + dx;
        panY = basePanY + dy;
        applyTransform();
      }
    });

    function releasePointer(e) {
      activePointers.delete(e.pointerId);
      if (activePointers.size < 2) {
        isDragging = false;
        viewport.classList.remove("is-dragging");
      }
    }
    viewport.addEventListener("pointerup", releasePointer);
    viewport.addEventListener("pointercancel", releasePointer);

    // Double-click quick zoom toggle
    viewport.addEventListener("dblclick", e => {
      if (e.target.closest(".wt-hotspot") || e.target.closest(".wt-callout")) return;
      stopAutoPan();
      scale = scale > 1.5 ? 1.16 : 1.95;
      if (scale === 1.16) { panX = 0; panY = 0; }
      applyTransform();
    });

    // Click handlers for Hotspots, Blueprint, Station List & Filmstrip
    hotspotsHost.addEventListener("click", e => {
      if (dragMoved) return;
      const navBtn = e.target.closest("[data-nav]");
      if (navBtn) {
        goToId(navBtn.dataset.nav);
        return;
      }
      const infoBtn = e.target.closest("[data-info-idx]");
      if (infoBtn) {
        stopAutoPan();
        const isEn = VCW.getLang() === "en";
        const h = STATIONS[currentIdx].hotspots[Number(infoBtn.dataset.infoIdx)];
        if (!h) return;
        document.getElementById("wt-callout-title").textContent = isEn ? h.titleEn : h.titleId;
        document.getElementById("wt-callout-body").textContent = isEn ? h.bodyEn : h.bodyId;
        callout.classList.add("is-open");
      }
    });

    document.getElementById("wt-callout-close").addEventListener("click", closeCallout);

    root.addEventListener("click", e => {
      const pin = e.target.closest("[data-st-idx]");
      if (pin) goToIndex(Number(pin.dataset.stIdx));
    });

    // HUD Controls
    document.getElementById("wt-zoom-in").addEventListener("click", () => {
      stopAutoPan();
      scale = Math.min(2.5, scale + 0.25);
      applyTransform();
    });
    document.getElementById("wt-zoom-out").addEventListener("click", () => {
      stopAutoPan();
      scale = Math.max(1.0, scale - 0.25);
      applyTransform();
    });
    document.getElementById("wt-reset").addEventListener("click", () => {
      stopAutoPan();
      scale = 1.16; panX = 0; panY = 0;
      closeCallout();
      applyTransform();
    });
    document.getElementById("wt-auto").addEventListener("click", () => {
      if (autoPan) stopAutoPan();
      else {
        autoPan = true;
        updateAutoBtn();
        runAutoPan();
      }
    });
    document.getElementById("wt-prev").addEventListener("click", () => goToIndex(currentIdx - 1));
    document.getElementById("wt-next").addEventListener("click", () => goToIndex(currentIdx + 1));

    document.getElementById("wt-full").addEventListener("click", () => {
      if (document.fullscreenElement === stageCard) {
        document.exitFullscreen();
      } else if (stageCard.classList.contains("is-pseudo-full")) {
        stageCard.classList.remove("is-pseudo-full");
        document.body.style.overflow = "";
        renderStation(false);
      } else if (stageCard.requestFullscreen) {
        stageCard.requestFullscreen().catch(() => {
          stageCard.classList.add("is-pseudo-full");
          document.body.style.overflow = "hidden";
          renderStation(false);
        });
      } else {
        stageCard.classList.add("is-pseudo-full");
        document.body.style.overflow = "hidden";
        renderStation(false);
      }
    });

    document.addEventListener("fullscreenchange", () => {
      setTimeout(() => { renderStation(false); applyTransform(); }, 80);
    });

    window.addEventListener("resize", () => applyTransform(), { passive: true });

    // Initial render & bilingual sync
    renderStation(false);
    VCW.onLangChange(() => renderStation(false));
  }

  document.addEventListener("DOMContentLoaded", initWalkthrough);
})();
