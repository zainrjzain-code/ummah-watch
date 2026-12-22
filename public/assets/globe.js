/**
 * UMMAH WATCH — 3D Obsidian, Gold, Crimson & Emerald Global Observatory Engine (v3)
 * Features:
 * - Real 177-country Natural Earth GeoJSON on 60fps HiDPI 3D orthographic globe
 * - Full 57 Muslim Majority + 13 Major Minority intelligence registry (70 nations)
 * - 6 Condition & Community Filters: All Ummah, Critical, Severe, Elevated, Stable / Progress, Muslim Minority
 * - Smooth Mouse-Wheel + Button Zoom (0.85x to 2.8x) + Reset View
 * - Hover-persistent interactive tooltip translated in EN, Roman Urdu, Urdu RTL, and Arabic RTL
 */

const MAJORITY_ISO3 = new Set([
  'AFG','ALB','DZA','AZE','BHR','BGD','BEN','BRN','BFA','CMR','TCD','COM','CIV','DJI',
  'EGY','GAB','GMB','GIN','GNB','GUY','IDN','IRN','IRQ','JOR','KAZ','KWT','KGZ','LBN',
  'LBY','MYS','MDV','MLI','MRT','MAR','MOZ','NER','NGA','OMN','PAK','PSE','QAT','SAU',
  'SEN','SLE','SOM','SDN','SUR','SYR','TJK','TGO','TUN','TUR','TKM','UGA','ARE','UZB','YEM'
]);

const MINORITY_ISO3 = new Set([
  'IND','CHN','RUS','GBR','FRA','DEU','USA','CAN','AUS','MMR','ETH','TZA','KEN','ZAF',
  'BIH','MKD','MNE','BGR','GRC','ESP','ITA','NLD','BEL','SWE','NOR','AUT','CHE','THA',
  'PHL','LKA','NPL','SGP','GEO','CYP','MWI','GHA','LBR','ERI','ISR','ARG','BRA','DNK',
  'FIN','IRL','PRT','ROU','SRB','UKR','BLR','NZL'
]);

const INTEL_ARCS = [
  { from: [28.97, 41.01], to: [73.04, 33.68] },
  { from: [73.04, 33.68], to: [106.84, -6.20] },
  { from: [31.23, 30.04], to: [46.67, 24.71] },
  { from: [46.67, 24.71], to: [101.68, 3.13] },
  { from: [28.97, 41.01], to: [-0.12, 51.50] },
  { from: [77.20, 28.61], to: [51.53, 25.28] },
  { from: [3.37, 6.52], to: [31.23, 30.04] }
];

const STABLE_HUB_ISOS = new Set([
  'IDN','TUR','SAU','ARE','MYS','QAT','KAZ','MAR','UZB','KWT','OMN','JOR','BHR','ALB','SEN','BRN','MDV'
]);

class UmmahObservatoryGlobe {
  constructor(canvas, tooltipEl, callbacks = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.tooltipEl = tooltipEl;
    this.onSelectCountry = callbacks.onSelectCountry || null;
    this.onHoverCountry = callbacks.onHoverCountry || null;
    this.onZoomChange = callbacks.onZoomChange || null;

    this.crisesByIso = new Map();
    for (const c of (window.UMMAH_CRISES || [])) {
      this.crisesByIso.set(c.iso3, c);
    }

    this.countriesByIso = new Map();
    for (const c of (window.UMMAH_COUNTRIES || [])) {
      this.countriesByIso.set(c.iso3, c);
    }

    this.features = [];
    this.stars = Array.from({ length: 75 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.4 + Math.random() * 0.9,
      a: 0.08 + Math.random() * 0.25
    }));

    this.filterMode = 'all'; // 'all' | 'CRITICAL' | 'SEVERE' | 'ELEVATED' | 'STABLE' | 'minority'
    this.rotLon = 46;
    this.rotLat = 19;
    this.velLon = 0.08;
    this.velLat = 0;

    this.scaleFactor = 1.05;
    this.targetScale = 1.05;
    this.targetRot = null;

    this.isDragging = false;
    this.lastX = 0;
    this.lastY = 0;
    this.dragDist = 0;
    this.hoveredFeature = null;
    this.tooltipFeature = null;
    this.isTooltipHovered = false;
    this.hideTimer = null;
    this.selectedIso = null;
    this.isPointerInside = false;
    this.pulsePhase = 0;

    this.bindEvents();
    this.resize();
    if (typeof ResizeObserver !== 'undefined' && this.canvas.parentElement) {
      this.ro = new ResizeObserver(() => {
        if (this._resizeRaf) cancelAnimationFrame(this._resizeRaf);
        this._resizeRaf = requestAnimationFrame(() => this.resize());
      });
      this.ro.observe(this.canvas.parentElement);
    }
    this.loadGeoData();
    this.animate();
  }

  getI18n() {
    const loc = window.CURRENT_LOCALE || 'en';
    return (window.UMMAH_I18N && window.UMMAH_I18N[loc]) || (window.UMMAH_I18N && window.UMMAH_I18N.en) || {};
  }

  async loadGeoData() {
    try {
      const res = await fetch('./assets/world.geojson');
      const data = await res.json();
      const seenIso = new Set();
      this.features = data.features
        .filter(f => f.id !== 'ATA')
        .map(f => {
          const iso = String(f.id || '').toUpperCase();
          seenIso.add(iso);
          const reg = this.countriesByIso.get(iso) || null;
          const name = reg ? reg.name : (f.properties?.name || iso);
          const isMajority = MAJORITY_ISO3.has(iso) || (reg && reg.type === 'Muslim Majority');
          const isMinority = !isMajority && (MINORITY_ISO3.has(iso) || (reg && reg.type === 'Muslim Minority'));
          const crisis = this.crisesByIso.get(iso) || null;
          const condition = crisis ? crisis.severity : (reg ? reg.condition : (isMajority ? 'STABLE' : null));
          const rings = this.extractRings(f.geometry);
          const centroid = reg ? [reg.lon, reg.lat] : this.computeCentroid(rings);
          return { iso, name, isMajority, isMinority, crisis, reg, condition, rings, centroid };
        });

      // Add synthetic point-backed entries for small sovereign states absent from low-res Natural Earth GeoJSON (e.g. BHR, MDV, COM, BRN)
      for (const reg of (window.UMMAH_COUNTRIES || [])) {
        if (!seenIso.has(reg.iso3)) {
          this.features.push({
            iso: reg.iso3,
            name: reg.name,
            isMajority: reg.type === 'Muslim Majority',
            isMinority: reg.type === 'Muslim Minority',
            crisis: this.crisesByIso.get(reg.iso3) || null,
            reg,
            condition: reg.condition,
            rings: [],
            centroid: [reg.lon, reg.lat]
          });
        }
      }
    } catch (err) {
      console.error('Globe GeoJSON load error:', err);
    }
  }

  syncConditions() {
    for (const f of this.features) {
      const reg = this.countriesByIso.get(f.iso);
      const crisis = this.crisesByIso.get(f.iso);
      f.condition = reg ? reg.condition : (crisis ? crisis.severity : (f.isMajority ? 'STABLE' : null));
    }
  }

  extractRings(geom) {
    const rings = [];
    if (!geom) return rings;
    if (geom.type === 'Polygon' && geom.coordinates[0]) rings.push(geom.coordinates[0]);
    else if (geom.type === 'MultiPolygon') {
      for (const poly of geom.coordinates) if (poly[0]) rings.push(poly[0]);
    }
    return rings;
  }

  computeCentroid(rings) {
    let best = rings[0] || [];
    for (const r of rings) if (r.length > best.length) best = r;
    if (!best.length) return [0, 0];
    let sx = 0, sy = 0;
    for (const pt of best) { sx += pt[0]; sy += pt[1]; }
    return [sx / best.length, sy / best.length];
  }

  resize() {
    if (!this.canvas.parentElement) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(300, rect.width);
    this.height = Math.max(320, rect.height);
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.cx = this.width / 2;
    this.cy = this.height / 2;
    this.baseRadius = Math.min(this.width, this.height) * 0.425;
  }

  get radius() {
    return this.baseRadius * this.scaleFactor;
  }

  project(lonDeg, latDeg) {
    const d2r = Math.PI / 180;
    const lam = (lonDeg - this.rotLon) * d2r;
    const phi = latDeg * d2r;
    const phi0 = this.rotLat * d2r;
    const cP = Math.cos(phi), sP = Math.sin(phi);
    const cP0 = Math.cos(phi0), sP0 = Math.sin(phi0);
    const cL = Math.cos(lam), sL = Math.sin(lam);
    const z = sP0 * sP + cP0 * cP * cL;
    const x = this.cx + this.radius * cP * sL;
    const y = this.cy - this.radius * (cP0 * sP - sP0 * cP * cL);
    return { x, y, z };
  }

  inverseProject(px, py) {
    const x = (px - this.cx) / this.radius;
    const y = (this.cy - py) / this.radius;
    const rho = Math.sqrt(x * x + y * y);
    if (rho > 1) return null;
    const c = Math.asin(rho);
    const sC = Math.sin(c), cC = Math.cos(c);
    const d2r = Math.PI / 180;
    const phi0 = this.rotLat * d2r;
    const sP0 = Math.sin(phi0), cP0 = Math.cos(phi0);
    const lat = rho === 0 ? this.rotLat : Math.asin(cC * sP0 + (y * sC * cP0) / rho) / d2r;
    const lon = this.rotLon + Math.atan2(x * sC, rho * cP0 * cC - y * sP0 * sC) / d2r;
    return [((lon + 180) % 360 + 360) % 360 - 180, lat];
  }

  pointInRing(lon, lat, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const xi = ring[i][0], yi = ring[i][1];
      const xj = ring[j][0], yj = ring[j][1];
      if (Math.abs(xi - xj) > 180) continue;
      if (((yi > lat) !== (yj > lat)) && (lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi)) {
        inside = !inside;
      }
    }
    return inside;
  }

  hitTest(px, py) {
    // 1. Prioritize active crisis beacons when visible under current filter
    const crises = window.UMMAH_CRISES || [];
    for (const c of crises) {
      if (this.filterMode === 'STABLE') continue;
      if (['CRITICAL', 'SEVERE', 'ELEVATED'].includes(this.filterMode) && c.severity !== this.filterMode) continue;
      if (this.filterMode === 'minority' && c.communityType !== 'Muslim Minority') continue;
      const p = this.project(c.lon, c.lat);
      if (p.z > 0.1 && Math.hypot(px - p.x, py - p.y) < 15) {
        const match = this.features.find(f => f.iso === c.iso3);
        if (match) return match;
      }
    }

    // 2. Prioritize small island/city-state markers (Qatar, Bahrain, Maldives, Brunei, Comoros, Palestine)
    for (const f of this.features) {
      if (!f.reg) continue;
      if (f.rings.length === 0 || ['QAT', 'BHR', 'LBN', 'PSE', 'KWT', 'DJI', 'GMB', 'ARE', 'MDV', 'COM', 'BRN'].includes(f.iso)) {
        const p = this.project(f.centroid[0], f.centroid[1]);
        if (p.z > 0.12 && Math.hypot(px - p.x, py - p.y) < 12) return f;
      }
    }

    // 3. Exact country polygon hit-test
    const ll = this.inverseProject(px, py);
    if (!ll) return null;
    const [lon, lat] = ll;
    for (const f of this.features) {
      for (const ring of f.rings) {
        if (this.pointInRing(lon, lat, ring)) return f;
      }
    }
    return null;
  }

  setFilter(mode) {
    this.filterMode = mode;
  }

  setZoom(newScale) {
    this.targetScale = Math.max(0.85, Math.min(2.8, newScale));
    if (this.onZoomChange) this.onZoomChange(this.targetScale);
  }

  zoomBy(delta) {
    this.setZoom(this.targetScale + delta);
  }

  resetView() {
    this.selectedIso = null;
    this.targetRot = { lon: 46, lat: 19 };
    this.setZoom(1.05);
  }

  flyTo(lon, lat, iso = null, zoomLevel = 1.65) {
    this.targetRot = { lon, lat: Math.max(-55, Math.min(60, lat)) };
    this.selectedIso = iso;
    this.velLon = 0;
    if (zoomLevel) this.setZoom(zoomLevel);
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());

    const getPos = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const sx = rect.width ? this.width / rect.width : 1;
      const sy = rect.height ? this.height / rect.height : 1;
      return {
        x: (e.clientX - rect.left) * sx,
        y: (e.clientY - rect.top) * sy
      };
    };

    this.canvas.style.touchAction = 'none';
    this.activePointers = new Map();
    this.pinchStartDist = 0;
    this.pinchStartScale = this.targetScale;
    this.wasPinching = false;

    const getPinchDist = () => {
      const pts = Array.from(this.activePointers.values());
      if (pts.length < 2) return 0;
      return Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    };

    // Prevent iOS Safari / Android Chrome page zoom when pinching on the 3D globe
    this.canvas.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches.length >= 2) e.preventDefault();
    }, { passive: false });

    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.16 : -0.16;
      this.zoomBy(delta);
    }, { passive: false });

    this.canvas.addEventListener('pointerdown', (e) => {
      const p = getPos(e);
      this.activePointers.set(e.pointerId, p);
      try { this.canvas.setPointerCapture(e.pointerId); } catch {}
      this.targetRot = null;

      if (this.activePointers.size === 2) {
        this.isDragging = false;
        this.wasPinching = true;
        this.pinchStartDist = getPinchDist();
        this.pinchStartScale = this.targetScale;
        this.hideTooltip();
        return;
      }

      if (this.activePointers.size === 1) {
        this.isDragging = true;
        this.wasPinching = false;
        this.dragDist = 0;
        this.lastX = p.x;
        this.lastY = p.y;
        this.canvas.style.cursor = 'grabbing';
      }
    });

    this.canvas.addEventListener('pointermove', (e) => {
      const p = getPos(e);
      this.isPointerInside = true;
      if (this.activePointers.has(e.pointerId)) {
        this.activePointers.set(e.pointerId, p);
      }

      // 2-Finger Pinch-to-Zoom on Mobile / Touchscreens
      if (this.activePointers.size >= 2) {
        const dist = getPinchDist();
        if (this.pinchStartDist > 10 && dist > 0) {
          const ratio = dist / this.pinchStartDist;
          this.setZoom(this.pinchStartScale * ratio);
        }
        this.hideTooltip();
        return;
      }

      if (this.isDragging) {
        const dx = p.x - this.lastX;
        const dy = p.y - this.lastY;
        this.dragDist += Math.hypot(dx, dy);
        const sens = 0.28 / this.scaleFactor;
        this.rotLon -= dx * sens;
        this.rotLat = Math.max(-62, Math.min(62, this.rotLat + dy * sens));
        this.velLon = -dx * sens * 0.38;
        this.velLat = dy * sens * 0.22;
        this.lastX = p.x;
        this.lastY = p.y;
        this.hideTooltip();
      } else {
        const hit = this.hitTest(p.x, p.y);
        const prevIso = this.hoveredFeature ? this.hoveredFeature.iso : null;
        this.hoveredFeature = hit;
        this.canvas.style.cursor = hit ? 'pointer' : 'grab';
        if (hit) {
          this.showMicroLabel(hit, p.x, p.y);
          if (hit.iso !== prevIso && this.onHoverCountry) {
            this.onHoverCountry(hit, hit.crisis, hit.reg);
          }
        } else {
          this.hideTooltip();
        }
      }
    });

    const endPointer = (e) => {
      const wasSingleTap = this.isDragging && !this.wasPinching && this.dragDist < 6 && this.activePointers.size <= 1;
      this.activePointers.delete(e.pointerId);
      if (this.activePointers.size === 1) {
        // Transition smoothly from 2-finger pinch back to 1-finger drag
        const rem = Array.from(this.activePointers.values())[0];
        this.isDragging = true;
        this.lastX = rem.x;
        this.lastY = rem.y;
        this.pinchStartDist = 0;
        return;
      }
      if (this.activePointers.size === 0) {
        if (wasSingleTap) {
          const p = getPos(e);
          const hit = this.hitTest(p.x, p.y);
          if (hit) {
            this.flyTo(hit.centroid[0], hit.centroid[1], hit.iso, Math.max(this.targetScale, 1.55));
            if (this.onHoverCountry) this.onHoverCountry(hit, hit.crisis, hit.reg);
            if (this.onSelectCountry) {
              this.onSelectCountry(hit, hit.crisis, hit.reg);
            }
          }
        }
        this.isDragging = false;
        this.wasPinching = false;
        this.pinchStartDist = 0;
        this.canvas.style.cursor = this.hoveredFeature ? 'pointer' : 'grab';
      }
    };

    this.canvas.addEventListener('pointerup', endPointer);
    this.canvas.addEventListener('pointercancel', endPointer);

    this.canvas.addEventListener('pointerleave', () => {
      if (this.activePointers.size === 0) {
        this.isPointerInside = false;
        this.hoveredFeature = null;
        this.hideTooltip();
      }
    });
  }

  showMicroLabel(feature, x, y) {
    if (!this.tooltipEl) return;
    const t = this.getI18n();
    const loc = window.CURRENT_LOCALE || 'en';
    const cond = feature.condition;
    const criRaw = feature.crisis;
    const cri = (criRaw && typeof window.localizeCrisis === 'function') ? window.localizeCrisis(criRaw, loc) : criRaw;
    const reg = feature.reg;
    const prof = (typeof window.getCountryProfile === 'function' && feature.iso)
      ? window.getCountryProfile(feature.iso)
      : null;
    const dispName = (typeof window.localizeCountryName === 'function')
      ? window.localizeCountryName(feature.name, feature.iso, loc)
      : feature.name;
    const dispRegion = (reg && typeof window.localizeRegion === 'function')
      ? window.localizeRegion(reg.region, loc)
      : (reg ? reg.region : '');

    const dotCol = cond === 'CRITICAL' ? '#C44956'
      : cond === 'SEVERE' ? '#B88450'
      : cond === 'ELEVATED' ? '#DFC48C'
      : feature.isMajority ? '#C8A86B' : '#EAE7E0';
    const condTxt = cond ? (t[`cond${cond}`]?.split(' · ')[0] || cond) : (feature.isMinority ? (t.tipMinority || 'MINORITY') : (t.tipTerritory || 'GLOBAL'));

    let detailHtml = '';
    if (cri) {
      const score = prof ? prof.intensityScore : (cond === 'CRITICAL' ? 92 : 74);
      const barCol = cond === 'CRITICAL' ? '#C44956' : cond === 'SEVERE' ? '#B88450' : '#DFC48C';
      detailHtml = `
        <div style="margin-top:5px;font-size:11.5px;color:#E4E1DA;line-height:${loc === 'ur' ? '1.9' : '1.4'};display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${cri.title}</div>
        <div style="margin-top:6px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-family:'IBM Plex Mono',monospace;font-size:9.5px;color:#ABA79E;">
          <span>${t.inNeedShort || 'In Need'}: <strong class="ltr" style="color:#F7F6F2;">${cri.peopleInNeedLabel}</strong></span>
          <span class="ltr" style="color:${dotCol};font-weight:600;">${score}/100</span>
        </div>
        <div style="margin-top:4px;height:3px;width:100%;background:rgba(255,255,255,0.09);border-radius:1px;overflow:hidden;">
          <div style="height:100%;width:${score}%;background:${barCol};"></div>
        </div>`;
    } else if (reg) {
      const comm = reg.type === 'Muslim Majority' ? (t.tipMajority || 'MUSLIM MAJORITY') : (t.tipMinority || 'MUSLIM MINORITY');
      const popStr = reg.muslimPopM >= 1 ? `${reg.muslimPopM.toFixed(1)}M` : `${Math.round(reg.muslimPopM * 1000)}K`;
      const gdpStr = reg.gdpB >= 1000 ? `$${(reg.gdpB / 1000).toFixed(2)}T` : (reg.gdpB > 0 ? `$${reg.gdpB}B` : '-');
      const litStr = reg.literacy != null ? `${reg.literacy}%` : (t.unavailableLabel || 'N/A');
      detailHtml = `
        <div style="margin-top:4px;font-size:9px;color:#C8A86B;line-height:1.5;">${comm} &middot; ${dispRegion}</div>
        <div style="margin-top:5px;display:flex;flex-wrap:wrap;gap:8px;font-size:9.5px;color:#ABA79E;">
          <span>${t.tipPop ? t.tipPop.split(' ')[0] : 'Pop'} <strong class="ltr" style="color:#F7F6F2;">${popStr}</strong></span>
          <span>${t.gdpShort || 'GDP'} <strong class="ltr" style="color:#DFC48C;">${gdpStr}</strong></span>
          <span>${t.litShort || 'Lit'} <strong class="ltr" style="color:#E4E1DA;">${litStr}</strong></span>
        </div>`;
    }

    this.tooltipEl.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <span style="display:inline-flex;align-items:center;gap:6px;min-width:0;">
          <span style="width:6px;height:6px;border-radius:50%;background:${dotCol};flex-shrink:0;"></span>
          <strong style="font-size:12.5px;color:#F7F6F2;font-weight:600;line-height:1.5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${dispName}</strong>
        </span>
        ${condTxt ? `<span style="font-size:8.5px;color:${dotCol};flex-shrink:0;">${condTxt}</span>` : ''}
      </div>
      ${detailHtml}
    `;

    const boxW = (cri || reg) ? 248 : 192;
    const boxH = cri ? (loc === 'ur' ? 120 : 98) : (reg ? 74 : 36);
    const left = (x + 16 + boxW > this.width - 8)
      ? Math.max(8, x - boxW - 14)
      : Math.max(8, x + 16);
    const top = (y - boxH - 10 < 8)
      ? Math.min(this.height - boxH - 8, y + 16)
      : Math.max(8, y - boxH - 10);

    this.tooltipEl.style.left = `${left}px`;
    this.tooltipEl.style.top = `${top}px`;
    this.tooltipEl.style.width = `${boxW}px`;
    this.tooltipEl.style.borderColor = cond === 'CRITICAL' ? 'rgba(196, 73, 86, 0.50)' : 'rgba(200, 168, 107, 0.36)';
    this.tooltipEl.style.opacity = '1';
    this.tooltipEl.style.pointerEvents = 'none';
  }

  hideTooltip() {
    if (this.tooltipEl) {
      this.tooltipEl.style.opacity = '0';
      this.tooltipEl.style.pointerEvents = 'none';
    }
    this.tooltipFeature = null;
  }

  drawGraticule(ctx) {
    ctx.save();
    ctx.strokeStyle = 'rgba(200, 168, 107, 0.085)';
    ctx.lineWidth = 0.65;
    for (let lon = -180; lon < 180; lon += 20) {
      ctx.beginPath();
      let started = false;
      for (let lat = -80; lat <= 80; lat += 6) {
        const p = this.project(lon, lat);
        if (p.z > 0) { if (!started) { ctx.moveTo(p.x, p.y); started = true; } else ctx.lineTo(p.x, p.y); }
        else started = false;
      }
      ctx.stroke();
    }
    for (let lat = -60; lat <= 60; lat += 20) {
      ctx.beginPath();
      let started = false;
      for (let lon = -180; lon <= 180; lon += 6) {
        const p = this.project(lon, lat);
        if (p.z > 0) { if (!started) { ctx.moveTo(p.x, p.y); started = true; } else ctx.lineTo(p.x, p.y); }
        else started = false;
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  drawArcs(ctx) {
    ctx.save();
    const t = (this.pulsePhase * 0.42) % 1;
    for (let aIdx = 0; aIdx < INTEL_ARCS.length; aIdx++) {
      const arc = INTEL_ARCS[aIdx];
      const steps = 32;
      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const f = i / steps;
        const lon = arc.from[0] + (arc.to[0] - arc.from[0]) * f;
        const lat = arc.from[1] + (arc.to[1] - arc.from[1]) * f;
        const lift = 1 + Math.sin(f * Math.PI) * 0.085;
        const p = this.project(lon, lat);
        if (p.z > -0.04) pts.push({ x: this.cx + (p.x - this.cx) * lift, y: this.cy + (p.y - this.cy) * lift, z: p.z });
      }
      if (pts.length > 2) {
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.strokeStyle = 'rgba(200, 168, 107, 0.24)';
        ctx.lineWidth = 0.85;
        ctx.setLineDash([3, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
        const packet = pts[Math.floor(((t + aIdx * 0.14) % 1) * (pts.length - 1))];
        if (packet && packet.z > 0.08) {
          ctx.beginPath();
          ctx.arc(packet.x, packet.y, 2.3, 0, Math.PI * 2);
          ctx.fillStyle = '#F7E3B5';
          ctx.fill();
        }
      }
    }
    ctx.restore();
  }

  drawBeacons(ctx) {
    ctx.save();
    // 1. Crisis Beacons (when filter is all, matching severity, or minority)
    const placedLabels = [];
    if (this.filterMode !== 'STABLE') {
      const crises = window.UMMAH_CRISES || [];
      for (let i = 0; i < crises.length; i++) {
        const c = crises[i];
        if (['CRITICAL', 'SEVERE', 'ELEVATED'].includes(this.filterMode) && c.severity !== this.filterMode) continue;
        if (this.filterMode === 'minority' && c.communityType !== 'Muslim Minority') continue;

        const p = this.project(c.lon, c.lat);
        if (p.z <= 0.1) continue;

        const isCritical = c.severity === 'CRITICAL';
        const isSevere = c.severity === 'SEVERE';
        const rgb = isCritical ? '230, 57, 70' : isSevere ? '217, 130, 43' : '200, 168, 107';
        const coreR = isCritical ? 5.6 : isSevere ? 4.6 : 4.0;

        const wave1 = (this.pulsePhase + i * 0.13) % 1;
        const maxR = isCritical ? 24 : 18;
        ctx.beginPath();
        ctx.arc(p.x, p.y, coreR + wave1 * maxR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${rgb}, ${((1 - wave1) * 0.78).toFixed(3)})`;
        ctx.lineWidth = isCritical ? 1.6 : 1.25;
        ctx.stroke();

        const glow = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, coreR * 2.5);
        glow.addColorStop(0, `rgba(${rgb}, 0.55)`);
        glow.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, coreR * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, coreR, 0, Math.PI * 2);
        ctx.fillStyle = c.severityColor;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.85)';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        if (c.rank <= 6 && p.z > 0.42 && this.scaleFactor >= 1.0) {
          const lbl = `#${c.rank} ${c.iso2}`;
          const lw = 38, lh = 13;
          const candidates = [
            { x: p.x + coreR + 6, y: p.y + 3 },
            { x: p.x - lw - coreR - 4, y: p.y + 3 },
            { x: p.x - lw / 2, y: p.y - coreR - 8 },
            { x: p.x - lw / 2, y: p.y + coreR + 14 }
          ];
          const chosen = candidates.find(pt =>
            !placedLabels.some(b => Math.abs(pt.x - b.x) < lw + 4 && Math.abs(pt.y - b.y) < lh + 3)
          );
          if (chosen) {
            placedLabels.push(chosen);
            ctx.save();
            ctx.direction = 'ltr';
            ctx.textAlign = 'left';
            ctx.font = '500 9.5px "IBM Plex Mono", monospace';
            ctx.fillStyle = 'rgba(255,255,255,0.92)';
            ctx.fillText(lbl, chosen.x, chosen.y);
            ctx.restore();
          }
        }
      }
    }

    // 2. Refined Champagne-Gold Beacons for Stable / Outside Danger Zone hubs (prominent in STABLE mode, jewel-like pinpoints in ALL)
    const showStablePins = this.filterMode === 'STABLE' || this.filterMode === 'all';
    if (showStablePins) {
      const countries = window.UMMAH_COUNTRIES || [];
      let idx = 0;
      for (const c of countries) {
        if (c.condition !== 'STABLE' || c.type !== 'Muslim Majority') continue;
        if (this.filterMode === 'all' && !STABLE_HUB_ISOS.has(c.iso3)) continue;
        const p = this.project(c.lon, c.lat);
        if (p.z <= 0.14) continue;
        idx++;

        const isFocusedMode = this.filterMode === 'STABLE';
        const rDot = isFocusedMode ? 4.2 : 2.5;

        if (isFocusedMode) {
          const wave = (this.pulsePhase * 0.7 + idx * 0.11) % 1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, rDot + wave * 13, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(228, 201, 144, ${((1 - wave) * 0.65).toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, rDot, 0, Math.PI * 2);
        ctx.fillStyle = '#E4C990';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.85)';
        ctx.lineWidth = 0.85;
        ctx.stroke();

        if (isFocusedMode && STABLE_HUB_ISOS.has(c.iso3) && p.z > 0.48) {
          ctx.font = '500 9px "IBM Plex Mono", monospace';
          ctx.fillStyle = 'rgba(248, 232, 196, 0.94)';
          ctx.fillText(c.iso2, p.x + rDot + 4, p.y + 3);
        }
      }
    }

    ctx.restore();
  }

  getPolygonStyle(f) {
    // Luxury Obsidian · Champagne Gold · Frosted Ivory · Burnt Amber · Surgical Crimson
    let fill = 'rgba(24, 25, 34, 0.72)';
    let stroke = 'rgba(72, 74, 92, 0.34)';
    let lw = 0.5;

    const cond = f.condition;
    const mode = this.filterMode;

    if (mode === 'all') {
      if (cond === 'CRITICAL') {
        fill = 'rgba(182, 46, 60, 0.56)';
        stroke = 'rgba(224, 94, 108, 0.92)';
        lw = 1.05;
      } else if (cond === 'SEVERE') {
        fill = 'rgba(184, 114, 58, 0.42)';
        stroke = 'rgba(216, 152, 92, 0.86)';
        lw = 0.9;
      } else if (cond === 'ELEVATED' && f.isMajority) {
        fill = 'rgba(188, 152, 92, 0.38)';
        stroke = 'rgba(222, 190, 134, 0.84)';
        lw = 0.85;
      } else if (f.isMajority) {
        // Stable Muslim Majority: Iconic Luminous Burnished Champagne Gold
        fill = 'rgba(200, 168, 107, 0.32)';
        stroke = 'rgba(232, 208, 158, 0.84)';
        lw = 0.8;
      } else if (f.isMinority) {
        // Muslim Minority: Frosted Platinum-Ivory
        fill = 'rgba(232, 230, 224, 0.14)';
        stroke = 'rgba(240, 238, 232, 0.48)';
        lw = 0.68;
      }
    } else if (mode === 'CRITICAL') {
      if (cond === 'CRITICAL') {
        fill = 'rgba(188, 48, 62, 0.62)';
        stroke = '#E06C78';
        lw = 1.25;
      } else if (f.isMajority) {
        fill = 'rgba(200, 168, 107, 0.08)';
        stroke = 'rgba(200, 168, 107, 0.18)';
      }
    } else if (mode === 'SEVERE') {
      if (cond === 'SEVERE') {
        fill = 'rgba(188, 118, 60, 0.54)';
        stroke = '#DDA168';
        lw = 1.15;
      } else if (f.isMajority) {
        fill = 'rgba(200, 168, 107, 0.08)';
        stroke = 'rgba(200, 168, 107, 0.18)';
      }
    } else if (mode === 'ELEVATED') {
      if (cond === 'ELEVATED') {
        fill = 'rgba(204, 152, 76, 0.52)';
        stroke = '#F0CF94';
        lw = 1.15;
      } else if (f.isMajority) {
        fill = 'rgba(200, 168, 107, 0.07)';
        stroke = 'rgba(200, 168, 107, 0.16)';
      }
    } else if (mode === 'STABLE') {
      if (cond === 'STABLE' && f.isMajority) {
        // Luminous Champagne-Ivory Gold spotlight for safe/progressing Muslim nations
        fill = 'rgba(228, 201, 144, 0.48)';
        stroke = '#FFF2D6';
        lw = 1.18;
      } else if (f.isMajority) {
        fill = 'rgba(218, 40, 56, 0.09)';
        stroke = 'rgba(218, 40, 56, 0.22)';
      }
    } else if (mode === 'minority') {
      if (f.isMinority) {
        fill = cond === 'CRITICAL' ? 'rgba(224, 42, 58, 0.48)' : (cond === 'SEVERE' ? 'rgba(218, 114, 40, 0.40)' : 'rgba(244, 242, 236, 0.28)');
        stroke = cond === 'CRITICAL' ? '#FF6B76' : 'rgba(255, 255, 255, 0.84)';
        lw = 0.95;
      }
    }

    return { fill, stroke, lw };
  }

  render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    for (const s of this.stars) {
      ctx.fillStyle = `rgba(228, 201, 144, ${s.a})`;
      ctx.fillRect(s.x * this.width, s.y * this.height, s.r, s.r);
    }

    const r = this.radius;

    // Warm Champagne & Velvet Obsidian Atmospheric Rim Halo
    const halo = ctx.createRadialGradient(this.cx, this.cy, r * 0.87, this.cx, this.cy, r * 1.19);
    halo.addColorStop(0, 'rgba(200, 168, 107, 0.19)');
    halo.addColorStop(0.5, 'rgba(200, 168, 107, 0.05)');
    halo.addColorStop(1, 'rgba(6, 6, 8, 0)');
    ctx.beginPath();
    ctx.arc(this.cx, this.cy, r * 1.19, 0, Math.PI * 2);
    ctx.fillStyle = halo;
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(this.cx, this.cy, r, 0, Math.PI * 2);
    ctx.clip();

    const sphereGrad = ctx.createRadialGradient(
      this.cx - r * 0.34, this.cy - r * 0.3, r * 0.06,
      this.cx, this.cy, r * 1.06
    );
    sphereGrad.addColorStop(0, '#161720');
    sphereGrad.addColorStop(0.55, '#0B0B11');
    sphereGrad.addColorStop(1, '#030305');
    ctx.fillStyle = sphereGrad;
    ctx.fillRect(this.cx - r, this.cy - r, r * 2, r * 2);

    this.drawGraticule(ctx);

    for (const f of this.features) {
      if (!f.rings.length) continue;
      const isHovered = this.hoveredFeature && this.hoveredFeature.iso === f.iso;
      const isSelected = this.selectedIso === f.iso;

      let { fill, stroke, lw } = this.getPolygonStyle(f);

      if (isSelected) {
        fill = f.crisis ? 'rgba(230, 57, 70, 0.68)' : 'rgba(235, 210, 158, 0.68)';
        stroke = '#FFFFFF';
        lw = 1.5;
      }
      if (isHovered) {
        fill = f.crisis
          ? 'rgba(230, 57, 70, 0.76)'
          : f.isMajority
            ? 'rgba(240, 216, 166, 0.78)'
            : 'rgba(255, 255, 255, 0.46)';
        stroke = '#FFFFFF';
        lw = 1.65;
      }

      ctx.fillStyle = fill;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw;

      for (const ring of f.rings) {
        ctx.beginPath();
        let vis = 0, first = true;
        for (let i = 0; i < ring.length; i++) {
          const p = this.project(ring[i][0], ring[i][1]);
          if (p.z > -0.02) {
            vis++;
            if (first) { ctx.moveTo(p.x, p.y); first = false; } else ctx.lineTo(p.x, p.y);
          } else first = true;
        }
        if (vis > 2) { ctx.closePath(); ctx.fill(); ctx.stroke(); }
      }
    }

    this.drawArcs(ctx);
    this.drawBeacons(ctx);

    const rim = ctx.createRadialGradient(this.cx, this.cy, r * 0.74, this.cx, this.cy, r);
    rim.addColorStop(0, 'rgba(0,0,0,0)');
    rim.addColorStop(0.84, 'rgba(0,0,0,0.40)');
    rim.addColorStop(1, 'rgba(200, 168, 107, 0.34)');
    ctx.fillStyle = rim;
    ctx.fillRect(this.cx - r, this.cy - r, r * 2, r * 2);
    ctx.restore();

    ctx.beginPath();
    ctx.arc(this.cx, this.cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(200, 168, 107, 0.46)';
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.save();
    ctx.strokeStyle = 'rgba(200, 168, 107, 0.22)';
    ctx.lineWidth = 1;
    for (let a = 0; a < 360; a += 15) {
      const rad = (a * Math.PI) / 180;
      const len = a % 45 === 0 ? 9 : 4;
      ctx.beginPath();
      ctx.moveTo(this.cx + Math.cos(rad) * (r + 5), this.cy + Math.sin(rad) * (r + 5));
      ctx.lineTo(this.cx + Math.cos(rad) * (r + 5 + len), this.cy + Math.sin(rad) * (r + 5 + len));
      ctx.stroke();
    }
    ctx.restore();
  }

  animate() {
    this.pulsePhase += 0.0085;
    this.scaleFactor += (this.targetScale - this.scaleFactor) * 0.14;

    if (this.targetRot) {
      const dLon = this.targetRot.lon - this.rotLon;
      const dLat = this.targetRot.lat - this.rotLat;
      this.rotLon += dLon * 0.095;
      this.rotLat += dLat * 0.095;
      if (Math.abs(dLon) < 0.15 && Math.abs(dLat) < 0.15) this.targetRot = null;
    } else if (!this.isDragging) {
      if (!this.isPointerInside && !this.hoveredFeature && !this.isTooltipHovered) {
        this.rotLon += 0.1;
      } else {
        this.rotLon += this.velLon;
        this.rotLat = Math.max(-62, Math.min(62, this.rotLat + this.velLat));
        this.velLon *= 0.91;
        this.velLat *= 0.91;
      }
    }

    if (this.rotLon > 180) this.rotLon -= 360;
    if (this.rotLon < -180) this.rotLon += 360;

    this.render();
    requestAnimationFrame(() => this.animate());
  }
}

window.UmmahObservatoryGlobe = UmmahObservatoryGlobe;
