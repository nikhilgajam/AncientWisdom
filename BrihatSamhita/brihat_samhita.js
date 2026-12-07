// Varahamihira's Brihat Samhita — Interactive Controller
(function () {
  "use strict";

  function bi(en, te) {
    return `<span class="lang-en">${en}</span><span class="dual-sep"> • </span><span class="lang-te">${te}</span>`;
  }

  function initHeaderAndLang() {
    document.querySelectorAll(".lang-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".lang-opt").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        document.body.setAttribute("data-lang", btn.dataset.langVal);
      });
    });

    const toggle = document.getElementById("menuToggle");
    const drawer = document.getElementById("navDrawer");
    const overlay = document.getElementById("navOverlay");
    const closeBtn = document.getElementById("closeDrawer");
    const navItems = Array.from(document.querySelectorAll(".drawer-nav-item"));
    const sections = Array.from(document.querySelectorAll("section.study-section[id]"));
    function updateActiveNav() {
      if (!sections.length) return;
      const pos = window.scrollY + 140;
      let id = sections[0].id;
      for (const s of sections) {
        if (s.offsetTop <= pos) id = s.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        id = sections[sections.length - 1].id;
      }
      navItems.forEach(it => it.classList.toggle("active", it.getAttribute("href") === `#${id}`));
    }

    function setDrawer(open) {
      drawer.classList.toggle("open", open);
      overlay.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      overlay.setAttribute("aria-hidden", String(!open));
      toggle.setAttribute("aria-expanded", String(open));
      if (open) updateActiveNav();
    }
    if (toggle) toggle.addEventListener("click", () => setDrawer(!drawer.classList.contains("open")));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    if (overlay) overlay.addEventListener("click", () => setDrawer(false));
    navItems.forEach(a => {
      a.addEventListener("click", () => {
        navItems.forEach(x => x.classList.remove("active"));
        a.classList.add("active");
        setDrawer(false);
      });
    });
    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();
  }

  function initIntro() {
    const el = document.getElementById("secIntroBody");
    if (!el) return;
    el.innerHTML = `
      <div class="cards-grid" style="margin-bottom:1rem;">
        ${BS_CH1_2_INTRO.skandhas.map(s => `
          <div class="info-card">
            <span class="tag gold">${bi(s.nameEn, s.nameTe)}</span>
            <div style="font-size:0.85rem;color:var(--text-muted);margin-top:0.35rem;">${bi(s.descEn, s.descTe)}</div>
          </div>`).join("")}
      </div>
      <div class="info-card" style="margin-bottom:1rem;">
        <span class="tag">${bi("5 Siddhāntas (Ch. II-4)", "5 సిద్ధాంతాలు")}</span> ${BS_CH1_2_INTRO.siddhantas.join(" • ")}<br>
        <div style="font-size:0.85rem;color:var(--text-muted);margin-top:0.35rem;"><strong>${bi("Astrologer Qualifications:", "జ్యోతిష్యుని లక్షణాలు:")}</strong> ${bi(BS_CH1_2_INTRO.astrologerQualitiesEn, BS_CH1_2_INTRO.astrologerQualitiesTe)}</div>
      </div>
      <div class="cards-grid">
        ${BS_PLANET_COURSES.map(c => `
          <div class="info-card">
            <span class="tag purple">${c.ch}</span> <strong>${bi(c.planetEn, c.planetTe)}</strong>
            <div style="font-size:0.83rem;color:var(--text-muted);margin-top:0.3rem;">${bi(c.summaryEn, c.summaryTe)}</div>
          </div>`).join("")}
        ${BS_CH11_13_SKY.map(c => `
          <div class="info-card">
            <span class="tag emerald">${c.ch}</span> <strong>${bi(c.titleEn, c.titleTe)}</strong>
            <div style="font-size:0.83rem;color:var(--text-muted);margin-top:0.3rem;">${bi(c.descEn, c.descTe)}</div>
          </div>`).join("")}
      </div>`;
  }

  function initKurma() {
    const grid = document.getElementById("kurmaGrid");
    const detail = document.getElementById("kurmaDetail");
    const domGrid = document.getElementById("secDomainsGrid");
    if (!grid || !detail) return;

    // 3x3 compass layout indices in BS_KURMA_REGIONS: NW(6), N(7), NE(8), W(5), Center(0), E(1), SW(4), S(3), SE(2)
    const order = [6, 7, 8, 5, 0, 1, 4, 3, 2];
    function showRegion(idx) {
      const r = BS_KURMA_REGIONS[idx];
      grid.querySelectorAll("button").forEach(b => {
        const active = parseInt(b.dataset.idx, 10) === idx;
        b.style.background = active ? "rgba(245,185,66,0.22)" : "rgba(15,23,42,0.85)";
        b.style.borderColor = active ? "var(--gold-primary)" : "rgba(255,255,255,0.12)";
      });
      detail.innerHTML = `
        <span class="tag gold">${bi(r.dir, r.dirTe)}</span>
        <div style="margin-top:0.5rem;font-size:0.88rem;line-height:1.65;">
          <strong>${bi("Nakṣatra Triad (Ch. XIV):", "నక్షత్ర త్రికం:")}</strong> <span style="color:var(--cyan-bright);">${bi(r.starsEn, r.starsTe)}</span><br><br>
          <strong>${bi("Regions, Rivers & Peoples:", "ప్రాంతాలు & నదులు:")}</strong><br>
          <span style="color:var(--text-muted);">${bi(r.placesEn, r.placesTe)}</span>
        </div>`;
    }

    grid.innerHTML = order.map(idx => {
      const r = BS_KURMA_REGIONS[idx];
      return `<button type="button" data-idx="${idx}" style="padding:0.6rem 0.4rem;border-radius:9px;border:1px solid rgba(255,255,255,0.12);background:rgba(15,23,42,0.85);color:#fff;cursor:pointer;text-align:center;font-size:0.78rem;">
        <div style="font-weight:700;color:var(--gold-bright);">${r.dir.split(" ")[0]}</div>
        <div class="lang-te" style="font-size:0.72rem;">${r.dirTe.split(" ")[0]}</div>
      </button>`;
    }).join("");
    grid.querySelectorAll("button").forEach(b => b.addEventListener("click", () => showRegion(parseInt(b.dataset.idx, 10))));
    showRegion(0);

    if (domGrid) {
      domGrid.innerHTML = BS_CH15_20_MUNDANE.map(m => `
        <div class="info-card">
          <span class="tag">${m.ch}</span> <strong>${bi(m.titleEn, m.titleTe)}</strong>
          <div style="font-size:0.83rem;color:var(--text-muted);margin-top:0.3rem;">${bi(m.descEn, m.descTe)}</div>
        </div>`).join("");
    }
  }

  function initWeather() {
    const starSel = document.getElementById("rainStarSel");
    const cDate = document.getElementById("cloudDate");
    const out = document.getElementById("weatherCalcOut");
    const cardsBox = document.getElementById("weatherCardsBox");
    if (!starSel || !out) return;

    BS_CH23_RAINFALL_DRONAS.forEach((d, idx) => {
      starSel.add(new Option(`${d.starsEn} (${d.dronas} Droṇas)`, idx));
    });

    function updateWeather() {
      const dt = new Date(cDate.value || "2025-12-15");
      dt.setDate(dt.getDate() + 195);
      const delivStr = dt.toISOString().slice(0, 10);
      const item = BS_CH23_RAINFALL_DRONAS[parseInt(starSel.value, 10) || 0];
      out.innerHTML = `
        <div class="info-card">
          <span class="tag emerald">${bi("195-Day Delivery Date (Ch. XXI)", "195 రోజుల వర్ష తేదీ")}</span>
          <div class="mono" style="font-size:1.15rem;font-weight:700;color:#fff;margin:0.25rem 0;">${delivStr}</div>
          <span class="tag gold">${bi("Seasonal Rainfall (Ch. XXIII)", "నక్షత్ర వర్ష పరిమాణం")}</span>
          <div style="font-size:0.86rem;margin-top:0.3rem;"><strong>${item.dronas} Droṇas</strong> (${item.dronas * 4} Āḍhakas) — ${bi(item.starsEn, item.starsTe)}</div>
        </div>`;
    }
    cDate.addEventListener("input", updateWeather);
    starSel.addEventListener("change", updateWeather);
    updateWeather();

    if (cardsBox) {
      cardsBox.innerHTML = BS_CH21_31_WEATHER.map(w => `
        <div style="margin-bottom:0.65rem;padding-bottom:0.55rem;border-bottom:1px solid rgba(255,255,255,0.07);font-size:0.83rem;">
          <span class="tag">${w.ch}</span> <strong>${bi(w.titleEn, w.titleTe)}</strong>
          <div style="color:var(--text-muted);margin-top:0.2rem;">${bi(w.descEn, w.descTe)}</div>
        </div>`).join("");
    }
  }

  function initPortents() {
    const el = document.getElementById("secPortentsBody");
    if (!el) return;
    el.innerHTML = `
      <h4 style="color:var(--gold-bright);margin-bottom:0.6rem;">${bi("4 Earthquake Circles (Ch. XXXII)", "4 భూకంప మండలాలు (అధ్యా. 32)")}</h4>
      <div class="cards-grid" style="margin-bottom:1.15rem;">
        ${BS_EARTHQUAKE_CIRCLES.map(e => `
          <div class="info-card">
            <span class="tag rose">${bi(e.nameEn, e.nameTe)}</span>
            <div style="font-size:0.82rem;color:var(--text-muted);margin-top:0.35rem;line-height:1.55;">
              <strong>${bi("Stars:", "నక్షత్రాలు:")}</strong> ${bi(e.starsEn, e.starsTe)}<br>
              <strong>${bi("Range / Timing:", "వ్యాప్తి / కాలం:")}</strong> ${e.range} • ${bi(e.timingEn, e.timingTe)}<br>
              <strong>${bi("Effects:", "ఫలితాలు:")}</strong> ${bi(e.effectEn, e.effectTe)}
            </div>
          </div>`).join("")}
      </div>
      <div class="cards-grid">
        ${BS_CH33_52_PORTENTS.map(p => `
          <div class="info-card">
            <span class="tag gold">${p.ch}</span> <strong>${bi(p.titleEn, p.titleTe)}</strong>
            <div style="font-size:0.83rem;color:var(--text-muted);margin-top:0.3rem;">${bi(p.descEn, p.descTe)}</div>
          </div>`).join("")}
      </div>`;
  }

  function initVastu() {
    const grid = document.getElementById("vastuGrid81");
    const info = document.getElementById("vastuPadaInfo");
    const rankSel = document.getElementById("vastuRankSel");
    const rankOut = document.getElementById("vastuRankOut");
    const plansOut = document.getElementById("vastuPlansOut");
    if (!grid || !rankSel) return;

    function cellStyle(name, r, c) {
      if (name === "Brahmā") return { bg: "rgba(245,185,66,0.28)", bd: "var(--gold-primary)", zone: "Central Brahmā-Sthāna (9 squares) • మధ్య బ్రహ్మస్థానం" };
      if (["Aryaman","Vivasvān","Mitra","Pṛthvīdhara"].includes(name)) return { bg: "rgba(16,185,129,0.22)", bd: "var(--emerald-accent)", zone: "Inner Cardinal Deity (3 squares each) • అంతర దిక్పాలకుడు" };
      if (r === 0 || r === 8 || c === 0 || c === 8) return { bg: "rgba(56,189,248,0.14)", bd: "rgba(56,189,248,0.4)", zone: "Outer Perimeter (32 Deities) • బాహ్య పరిధి దేవత" };
      return { bg: "rgba(168,85,247,0.18)", bd: "rgba(168,85,247,0.45)", zone: "Inner Corner Deity • అంతర కోణ దేవత" };
    }

    let html = "";
    BS_VASTU_81_GRID.forEach((row, r) => {
      row.forEach((name, c) => {
        const st = cellStyle(name, r, c);
        html += `<button type="button" data-r="${r}" data-c="${c}" data-name="${name}" data-zone="${st.zone}" style="padding:0.28rem 0.1rem;border-radius:4px;border:1px solid ${st.bd};background:${st.bg};color:#fff;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:0.58rem;" title="${name}">${name.slice(0,7)}</button>`;
      });
    });
    grid.innerHTML = html;
    const padaBtns = Array.from(grid.querySelectorAll("button"));
    function selectPada(b) {
      padaBtns.forEach(x => {
        x.classList.remove("vastu-pada-selected", "vastu-pada-group");
        if (x.dataset.name === b.dataset.name && x !== b) x.classList.add("vastu-pada-group");
      });
      b.classList.add("vastu-pada-selected");
      info.innerHTML = `<strong>${b.dataset.name}</strong> (Row ${parseInt(b.dataset.r, 10) + 1}, Col ${parseInt(b.dataset.c, 10) + 1}) — <span style="color:var(--gold-bright);">${b.dataset.zone}</span>`;
    }
    padaBtns.forEach(b => b.addEventListener("click", () => selectPada(b)));
    const centerPada = padaBtns.find(b => b.dataset.r === "4" && b.dataset.c === "4");
    if (centerPada) selectPada(centerPada);

    BS_VASTU_RANKS.forEach((rk, i) => rankSel.add(new Option(`${rk.rankEn} • ${rk.rankTe}`, i)));
    function updateRank() {
      const rk = BS_VASTU_RANKS[parseInt(rankSel.value, 10) || 0];
      rankOut.innerHTML = `
        <div class="info-card">
          <div style="font-size:0.84rem;line-height:1.6;">
            <strong>${bi("Allowed Widths (Cubits):", "అనుమతించబడిన వెడల్పులు (మూరల్లో):")}</strong> ${rk.widths.join(", ")}<br>
            <strong>${bi("Length Formula:", "పొడవు సూత్రం:")}</strong> ${rk.lenAdd} → <strong>${rk.widths.map(w => Math.round(w * rk.lenMult * 10) / 10).join(", ")}</strong> cubits
          </div>
        </div>`;
    }
    rankSel.addEventListener("change", updateRank);
    updateRank();

    if (plansOut) {
      plansOut.innerHTML = BS_VASTU_HOUSE_PLANS.map(p => `• <strong>${bi(p.nameEn, p.nameTe)}:</strong> <span style="color:var(--text-muted);">${bi(p.resultEn, p.resultTe)}</span><br>`).join("");
    }
  }

  function initWaterArts() {
    const dGrid = document.getElementById("dakargalaGrid");
    const box = document.getElementById("ch55_67Box");
    if (dGrid) {
      dGrid.innerHTML = BS_DAKARGALA_WELL_DIRS.map(d => `
        <div class="info-card">
          <span class="tag ${d.status}">${d.dir}</span>
          <div style="font-size:0.82rem;color:var(--text-muted);margin-top:0.3rem;">${bi(d.en, d.te)}</div>
        </div>`).join("");
    }
    if (box) {
      box.innerHTML = BS_CH55_67_ARTS_ANIMALS.map(c => `
        <div style="margin-bottom:0.65rem;padding-bottom:0.55rem;border-bottom:1px solid rgba(255,255,255,0.07);font-size:0.83rem;">
          <span class="tag gold">${c.ch}</span> <strong>${bi(c.titleEn, c.titleTe)}</strong>
          <div style="color:var(--text-muted);margin-top:0.2rem;">${bi(c.descEn, c.descTe)}</div>
        </div>`).join("");
    }
  }

  const BS_STREE_CARDS = [
    {
      ch: "Ch. LXIX–LXX",
      titleEn: "Royal Consorts & Queenship Marks (Strī-Lakṣaṇa)",
      titleTe: "మహారాణి యోగ లక్షణాలు (అధ్యా. 69–70)",
      descEn: "At the end of Ch. LXIX & in Ch. LXX.12–13, maidens bearing Svastika, Śrīvatsa, Conch, Lotus, Chariot, Flag, Fish, Umbrella, Elephant-goad, or Pot on left palm/soles become queens or mothers of rulers.",
      descTe: "ఎడమ అరచేయి లేదా అరికాళ్లపై స్వస్తిక్, శ్రీవత్స, శంఖం, పద్మం, రథం, ధ్వజం, మత్స్యం, ఛత్రం చిహ్నాలున్న కన్యలు మహారాణులవుతారు."
    },
    {
      ch: "Ch. LXX.1–22",
      titleEn: "Auspicious Maiden Build, Gait & Forehead",
      titleTe: "శుభ కన్యా శరీర నిర్మాణం, నడక & లలాటం",
      descEn: "Smooth copper-red level soles, touching toes, Rambhā (banana-trunk) thighs, slender waist, deep clockwise navel, 3-line conch neck, full-moon face, unjoined bow eyebrows, sweet Kokila voice, and smooth 3-digit half-moon forehead.",
      descTe: "సమానంగా ఆనే ఎర్రని అరికాళ్లు, అరటిబోదె వంటి తొడలు, దక్షిణావర్త నాభి, 3 రేఖల శంఖ కంఠం, పూర్ణచంద్ర ముఖం, కోకిల స్వరం & 3 అంగుళాల నునుపైన అర్ధచంద్ర నుదురు."
    },
    {
      ch: "Ch. LXX.23–26",
      titleEn: "10 Life-Stage Limb Map & Signs to Avoid",
      titleTe: "10 దశల అంగ ఫలితాలు & వర్జనీయ చిహ్నాలు",
      descEn: "Varāhamihira maps marks from feet upward to 10 successive life stages. Avoid raised little toe, hairy shanks, sunken dry palm, wide finger gaps, and crow/jackal/owl/wolf/snake marks.",
      descTe: "పాదాల నుండి శిరస్సు వరకు ఉన్న అంగములను బట్టి 10 జీవిత దశల ఫలితాలు తెలుస్తాయి. ఎండిన అరచేయి, వేళ్ల మధ్య సందులు & కాకి-నక్క-గుడ్లగూబ చిహ్నాలు వర్జనీయం."
    },
    {
      ch: "Ch. LXXIV",
      titleEn: "Strī-Praśaṁsā (Praise & Dignity of Women)",
      titleTe: "స్త్రీ ప్రశంస — స్త్రీ గౌరవ తత్వం (అధ్యా. 74)",
      descEn: "Varāhamihira forcefully defends women: Dharma, Artha, Kāma, and family prosperity rest on women; every fault blamed on women exists equally in men; homes flourish only where women are honored.",
      descTe: "ధర్మ, అర్థ, కామ మరియు గృహ సౌభాగ్యానికి స్త్రీయే మూలం. పురుషులలోని దోషాలే స్త్రీలపై మోపబడుతున్నాయని, స్త్రీలను గౌరవించే ఇంటనే లక్ష్మి నిలుస్తుందని వరాహమిహిరుడు చాటిచెప్పాడు."
    },
    {
      ch: "Ch. LXXV & LXXVIII",
      titleEn: "Saubhāgya (Affection) & Conception Rules",
      titleTe: "సౌభాగ్యకరణం & పుంస్త్రీ సమాగమం (అధ్యా. 75, 78)",
      descEn: "True affection (Saubhāgya) is won through courtesy, kindness, and sweet speech — not magical potions. Ch. LXXVIII details the 16-night Ṛtu cycle for healthy, noble progeny.",
      descTe: "మంత్రతంత్రాలతో కాదు, మృదుభాషణం మరియు సద్గుణాలతోనే ప్రేమ-సౌభాగ్యం కలుగుతాయి. అధ్యాయం 78లో 16 రాత్రుల ఋతునియమాలు వివరించబడ్డాయి."
    }
  ];

  const BS_CH68_85_TABS = [
    {
      id: "gandhayukti",
      tabEn: "🌸 Gandhayukti: Perfumery (Ch. LXXVII)",
      tabTe: "🌸 గంధయుక్తి — సుగంధ శాస్త్రం (77)",
      items: [
        { kEn: "Gandhārṇava ('Perfume Ocean')", kTe: "గంధార్ణవ గణన", vEn: "Choosing k=4 from n=16 aromatics (C(16,4) = 1,820 combinations) × 96 proportion permutations (1:2:3:4 parts) = 174,720 distinct perfumes.", vTe: "16 సుగంధ ద్రవ్యాలలో 4 ఎంచుకుని (1,820), 1:2:3:4 పాళ్లలో కలిపితే 1,74,720 సుగంధాలు ఏర్పడతాయి." },
        { kEn: "Sarvatobhadra 4×4 Matrix", kTe: "సర్వతోభద్ర 4×4 చక్రం", vEn: "16 aromatics arranged in a 4×4 square: Ghana, Vālaka, Śaileya, Karpūra, Uśīra, Nāgapuṣpa, Vyāghranakha, Spṛkkā, Aguru, Madanaka, Nakha, Tagara, Dhānya, Kuṣṭha, Māṁsī, Candana.", vTe: "కస్తూరి, కర్పూరం, అగరు, చందనం, ఉశీరం, తగరం మొదలైన 16 ద్రవ్యాల 4×4 చక్రం ద్వారా సర్వతోభద్ర ధూపాలు తయారుచేస్తారు." },
        { kEn: "Bakula 9-Cell Grid & Cosmetics", kTe: "బకుళ చక్రం & కేశరాగం", vEn: "9-cell Bakula matrix yields 84 perfumes; chapter also gives natural hair-dyes (Keśa-rāga), Campaka-scented oils, mouth-perfumes (Mukha-vāsa), and bath powders.", vTe: "9 గదుల బకుళ చక్రంతో 84 సుగంధాలు; సహజ కేశరాగాలు, చంపక తైలం, ముఖవాస చూర్ణాలు." }
      ]
    },
    {
      id: "gemology",
      tabEn: "💎 Ratnaparīkṣā: Gemology (Ch. LXXX–LXXXIII)",
      tabTe: "💎 రత్నపరీక్ష (అధ్యా. 80–83)",
      items: [
        { kEn: "22 Classical Gems (Ch. LXXX.4–5)", kTe: "22 ప్రధాన రత్నాలు", vEn: "Vajra (Diamond), Indranīla (Sapphire), Marakata (Emerald), Karketara, Padmarāga (Ruby), Rudhira, Vaidūrya (Cat's-eye), Pulaka, Vimalaka, Rājamaṇi, Sphaṭika (Quartz), Śaśikānta, Saugandhika, Gomedaka, Śaṅkha, Mahānīla, Puṣparāga (Topaz), Brahmamaṇi, Jyotīrasa, Sasyaka, Muktā (Pearl), Pravāla (Coral).", vTe: "వజ్రం, ఇంద్రనీలం, మరకతం, పద్మరాగం, వైడూర్యం, పుష్యరాగం, గోమేధికం, ముత్యం, ప్రవాళం మొదలైన 22 రత్నాలు." },
        { kEn: "Diamonds — 8 Localities & Price (Ch. LXXX)", kTe: "వజ్ర పరీక్ష — 8 ఖనులు & వెల", vEn: "8 sources: Veṇā, Kośala, Surāṣṭra, Śūrpāraka, Himālaya, Mataṅga, Kaliṅga, Pauṇḍra. 6-angled pure diamond floats/resists scratches; weight table: 20 taṇḍula (rice-grains) = 200,000 Kārṣāpaṇas, 18 = 150,000, 16 = 133,333.", vTe: "వేణా, కోసల, సౌరాష్ట్ర, హిమాలయ, కళింగాది 8 ప్రదేశాలు. 20 వడ్లగింజల బరువు వజ్రం వెల 2,00,000 కార్షాపణాలు." },
        { kEn: "Pearls — 8 Sources & 14 Necklaces (Ch. LXXXI)", kTe: "ముత్యాలు — 8 మూలాలు & 14 హారాలు", vEn: "8 sources: Oyster, Elephant, Cloud, Boar, Conch, Fish, Serpent, Bamboo. 14 necklace types: Inducchanda (1,008 strings), Vijayacchanda (504), Hāra (108), Devacchanda (81), Ardhahāra (64), Raśmikalāpa (54), Guccha (32), Māṇavaka (16), Ekāvalī (1).", vTe: "ముత్యపుచిప్ప, ఏనుగు, మేఘం, శంఖం మొదలైన 8 మూలాలు; ఇందుచ్ఛందం (1008 పోగులు) నుండి ఏకావళి (1 పోగు) వరకు 14 హారాలు." },
        { kEn: "Rubies (Ch. LXXXII) & Emeralds (Ch. LXXXIII)", kTe: "పద్మరాగ & మరకత పరీక్ష", vEn: "Padmarāga (Ruby) from Sauptika/Kālāpura/Tumburu ranges; Marakata (Emerald) glossy peacock-neck/parrot-wing green wards off poison and grants prosperity.", vTe: "సౌప్తికాది క్షేత్రాల పద్మరాగాలు; నెమలి కంఠం రంగుగల మరకతం విషదోషాలను హరించి సంపదను ఇస్తుంది." }
      ]
    },
    {
      id: "insignia",
      tabEn: "👑 Cloth, Couch, Lamp & Tooth-Stick (Ch. LXXI–LXXIII, LXXIX, LXXXIV–LXXXV)",
      tabTe: "👑 వస్త్ర-ఛత్ర-శయన-దీప-దంతకాష్ఠ లక్షణాలు",
      items: [
        { kEn: "Cloth Grid & New Garment (Ch. LXXI)", kTe: "వస్త్రచ్ఛేద & 9 భాగాల చక్రం", vEn: "Divides a cloth into 9 squares: 4 corners = Devas (auspicious), 4 sides = Humans (mixed), center = Asuras/Devils (danger/fire if torn or rat-bitten). Lists auspicious Nakṣatras for wearing new clothes.", vTe: "వస్త్రాన్ని 9 భాగాలుగా చేస్తే 4 మూలలు దేవతలు (శుభం), 4 పార్శ్వాలు మనుష్యులు, మధ్యభాగం రాక్షసులు (చిరిగితే నష్టం)." },
        { kEn: "Chowries (Ch. LXXII) & Umbrella (Ch. LXXIII)", kTe: "చామర & రాజఛత్ర కొలతలు", vEn: "Himalayan Yak-tail Cāmara classified by knot counts; royal white Chatra (Umbrella) has a 6-cubit staff, 3-cubit canopy, covered with white silk and pearls.", vTe: "హిమాలయ చామర గంఠుల సంఖ్య, 6 మూరల దండం & 3 మూరల వెడల్పు గల శ్వేత రాజఛత్రం." },
        { kEn: "Couches & Seats (Ch. LXXIX)", kTe: "శయనాసన కలప & కొలతలు", vEn: "12 auspicious timbers (Asana, Syandana, Candana, Śāla, Śiṁśapā, etc.); King's bed = 100 aṅgulas long, width = 3/8 length, leg = 1/3. Never mix 5+ woods or use lightning/elephant-struck wood.", vTe: "అసన, చందన, శాల మొదలైన 12 శుభ వృక్షాల కలప; రాజు శయ్య పొడవు 100 అంగుళాలు, వెడల్పు 3/8 వంతు." },
        { kEn: "Lamps (Ch. LXXXIV) & Tooth-Sticks (Ch. LXXXV)", kTe: "దీప & దంతకాష్ఠ శకునాలు", vEn: "Steady, bright, tall golden flame without crackling = victory/wealth; sputtering/dim/left-leaning = warning. Tooth-stick species confer specific boons, and the direction the discarded twig falls foretells the day's omen.", vTe: "నిశ్చలమైన బంగారు దీపజ్వాల విజయాన్ని ఇస్తుంది. దంతకాష్ఠ వృక్ష భేదాలు మరియు పడే దిక్కును బట్టి దినఫలం." }
      ]
    }
  ];

  function initHumanGems() {
    const mGrid = document.getElementById("mahapurushaGrid");
    const streeSec = document.getElementById("streeLakshanaSection");
    const box = document.getElementById("ch68_85Box");
    const expBox = document.getElementById("ch68_85Explorer");
    const gN = document.getElementById("gandhN");
    const gK = document.getElementById("gandhK");
    const gOut = document.getElementById("gandhOut");

    if (mGrid) {
      mGrid.innerHTML = BS_PANCA_MAHAPURUSHA.map(m => `
        <div class="info-card">
          <span class="tag gold">${bi(m.nameEn, m.nameTe)}</span> <span class="tag purple">${m.planet}</span>
          <div style="font-size:0.82rem;color:var(--text-muted);margin-top:0.35rem;line-height:1.55;">
            <strong>${bi("Height / Weight / Life:", "ఎత్తు / బరువు / ఆయుస్సు:")}</strong> ${m.height} • ${m.weight} • ${m.lifespan}<br>
            ${bi(m.traitsEn, m.traitsTe)}
          </div>
        </div>`).join("");
    }
    if (streeSec) {
      streeSec.innerHTML = `
        <div class="panel-box" style="border-color:rgba(244,63,94,0.32);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.65rem;">
            <h4 style="color:#fda4af;margin:0;">${bi("Strī Lakṣaṇa, Queenship & Dignity of Women (Ch. LXIX, LXX, LXXIV, LXXV, LXXVIII)", "స్త్రీ లక్షణాలు, మహారాణి యోగం & స్త్రీ ప్రశంస (అధ్యా. 69, 70, 74, 75, 78)")}</h4>
            <span class="tag rose">${bi("Complete Female Counterpart", "సంపూర్ణ స్త్రీ లక్షణ విభాగం")}</span>
          </div>
          <div class="cards-grid">
            ${BS_STREE_CARDS.map(c => `
              <div class="info-card" style="padding:0.65rem 0.85rem;border-color:rgba(244,63,94,0.24);">
                <span class="tag rose">${c.ch}</span>
                <div style="font-weight:700;color:#fecdd3;margin:0.3rem 0 0.2rem;font-size:0.88rem;">${bi(c.titleEn, c.titleTe)}</div>
                <div style="font-size:0.81rem;color:var(--text-muted);line-height:1.5;">${bi(c.descEn, c.descTe)}</div>
              </div>`).join("")}
          </div>
        </div>`;
    }
    if (box) {
      box.innerHTML = BS_CH68_85_HUMAN_GEMS.map(c => `
        <div style="margin-bottom:0.65rem;padding-bottom:0.55rem;border-bottom:1px solid rgba(255,255,255,0.07);font-size:0.83rem;">
          <span class="tag">${c.ch}</span> <strong>${bi(c.titleEn, c.titleTe)}</strong>
          <div style="color:var(--text-muted);margin-top:0.2rem;">${bi(c.descEn, c.descTe)}</div>
        </div>`).join("");
    }
    if (expBox) {
      let activeTab = BS_CH68_85_TABS[0].id;
      expBox.className = "panel-box";
      expBox.innerHTML = `
        <h4 style="color:var(--cyan-bright);margin-bottom:0.55rem;">${bi("Detailed Chapters LXXVII–LXXXV Explorer (Perfumery, Gemology & Royal Arts)", "గంధయుక్తి, రత్నపరీక్ష & రాజోపచార విస్తృత విభాగం (అధ్యా. 77–85)")}</h4>
        <div id="ch68_85Tabs" style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-bottom:0.75rem;"></div>
        <div id="ch68_85TabBody" class="cards-grid"></div>
      `;
      const tEl = document.getElementById("ch68_85Tabs");
      const bEl = document.getElementById("ch68_85TabBody");
      function renderCh68Tab() {
        const cur = BS_CH68_85_TABS.find(t => t.id === activeTab) || BS_CH68_85_TABS[0];
        tEl.innerHTML = BS_CH68_85_TABS.map(t => `<button type="button" class="${t.id === cur.id ? "btn-primary" : "btn-secondary"}" data-tid="${t.id}" style="padding:0.35rem 0.72rem;font-size:0.78rem;border-radius:8px;">${bi(t.tabEn, t.tabTe)}</button>`).join("");
        bEl.innerHTML = cur.items.map(it => `
          <div class="info-card" style="padding:0.7rem 0.9rem;">
            <strong style="color:var(--gold-bright);display:block;margin-bottom:0.25rem;font-size:0.88rem;">${bi(it.kEn, it.kTe)}</strong>
            <div style="font-size:0.81rem;color:var(--text-muted);line-height:1.52;">${bi(it.vEn, it.vTe)}</div>
          </div>`).join("");
        tEl.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
          activeTab = b.dataset.tid;
          renderCh68Tab();
        }));
      }
      renderCh68Tab();
    }

    function comb(n, k) {
      if (k > n) return 0;
      let res = 1;
      for (let i = 1; i <= k; i++) res = (res * (n - i + 1)) / i;
      return Math.round(res);
    }
    function fact(x) { let r = 1; for (let i = 2; i <= x; i++) r *= i; return r; }
    function updateGandh() {
      const n = Math.max(1, parseInt(gN.value, 10) || 16);
      const k = Math.min(n, Math.max(1, parseInt(gK.value, 10) || 4));
      const cVal = comb(n, k);
      const perms = fact(k);
      const tot = cVal * perms * (k === 4 ? 4 : 1);
      gOut.innerHTML = `
        <div class="info-card">
          <div class="mono" style="font-size:0.9rem;color:#fff;">C(${n}, ${k}) = ${cVal.toLocaleString()} combinations</div>
          <div style="font-size:0.84rem;color:var(--gold-bright);margin-top:0.2rem;">
            ${k === 4 ? `${cVal.toLocaleString()} × 24 perms × 4 sets = <strong>${tot.toLocaleString()}</strong> total perfumes (Sl. 13–22)` : `${cVal.toLocaleString()} × ${perms.toLocaleString()} permutations = <strong>${(cVal * perms).toLocaleString()}</strong>`}
          </div>
        </div>`;
    }
    if (gN && gK) {
      gN.addEventListener("input", updateGandh);
      gK.addEventListener("input", updateGandh);
      updateGandh();
    }
  }

  const SAKUNA_ANIMALS = [
    {
      id: "dogs",
      ch: "Ch. LXXXIX",
      tabEn: "🐕 Dogs (Śunaka)",
      tabTe: "🐕 కుక్కలు (శునక చక్రం)",
      checkEn: "Observe the dog's posture, bark tone, direction, and whether it approaches water, food, or blocks your path.",
      checkTe: "కుక్క అరుపు స్వరం, తోక ఊపడం, నీటిలో దిగడం లేదా దారికి అడ్డుపడటం గమనించండి.",
      goodEn: "Gentle barking, wagging tail, approaching from the right or behind, carrying food/sweet fruit, or lying peacefully on the right side → safe journey and gain.",
      goodTe: "నెమ్మదిగా మొరగడం, తోక ఊపడం, కుడివైపు లేదా వెనుక నుండి రావడం, ఆహారం/ఫలం నోట కరుచుకొని రావడం శుభప్రదం.",
      badEn: "Plunging into water and barking → rain within 12 days. Howling upward at the sky/sun, scratching the ground, or biting/blocking the traveler's path → travel delay or danger.",
      badTe: "నీటిలో దిగి మొరిగితే 12 రోజుల్లో వర్షం. ఆకాశం/సూర్యుని వైపు చూస్తూ ఊళ వేయడం, నేల తవ్వడం లేదా దారికి అడ్డుపడటం ఆటంకాలను సూచిస్తాయి."
    },
    {
      id: "jackals",
      ch: "Ch. XC",
      tabEn: "🦊 Jackals (Śivā-ruta)",
      tabTe: "🦊 నక్కలు (శివరుతం)",
      checkEn: "Count the number of howls (1 to 7), note the time (dawn/noon/night), and check the watch-quarter state.",
      checkTe: "నక్క ఎన్నిసార్లు కూసిందో (1 నుండి 7 వరకు), ఏ సమయంలో మరియు ఏ దిక్కు నుండి కూసిందో చూడండి.",
      goodEn: "A single clear howl in a Śānta quarter at dawn or when setting out eastward/northward → success and auspicious news.",
      goodTe: "ఉదయం వేళ శాంత దిక్కులో ఒక్కసారి స్పష్టంగా కూయడం కార్యసిద్ధిని, శుభవార్తను సూచిస్తుంది.",
      badEn: "Multiple howls (especially 3, 5, or 7) in a Dīpta quarter, answering cries from opposite directions, or howling right in front of the traveler → strife or peril.",
      badTe: "దీప్త దిక్కులో 3, 5 లేదా 7 సార్లు కూయడం, ఎదురుదిక్కుల నుండి ప్రతిధ్వనించడం కష్టాలను సూచిస్తాయి."
    },
    {
      id: "beasts",
      ch: "Ch. XCI",
      tabEn: "🦌 Wild Beasts (Mṛga)",
      tabTe: "🦌 మృగ చేష్టలు (91)",
      checkEn: "Note which side (left/right) deer, antelope, mongoose, or hare appear and which direction they cross.",
      checkTe: "లేడి, జింక, ముంగిస లేదా కుందేలు ఏ వైపు కనబడి ఏ వైపు దాటుతున్నాయో గమనించండి.",
      goodEn: "Deer, mongoose, or hare crossing peacefully from left to right (clockwise) in a Śānta quarter → successful mission and protection.",
      goodTe: "శాంత దిక్కులో ఎడమ నుండి కుడివైపుకు (ప్రదక్షిణంగా) దాటడం కార్యజయాన్ని ఇస్తుంది.",
      badEn: "Crossing from right to left while crying harshly in a Dīpta quarter → caution and postponement advised.",
      badTe: "దీప్త దిక్కులో కఠినంగా అరుస్తూ కుడి నుండి ఎడమకు దాటడం అశుభం."
    },
    {
      id: "cows",
      ch: "Ch. XCII",
      tabEn: "🐄 Cows (Go-śakuna)",
      tabTe: "🐄 ఆవులు (గో శకునం)",
      checkEn: "Watch cows lowing, licking calves, or moving across your path at departure.",
      checkTe: "ఆవులు అంబారావం చేయడం, దూడను నాకడం లేదా ఎదురుగా రావడం గమనించండి.",
      goodEn: "Cows lowing gently, licking their calves, grazing peacefully on the right, or walking toward the traveler → abundance and family harmony.",
      goodTe: "నెమ్మదిగా అంబారావం చేస్తూ దూడను నాకడం, కుడివైపు మేయడం లేదా ఎదురురావడం శుభం & సంపద.",
      badEn: "Bellowing violently, pawing the earth, or refusing to move forward → warning of conflict.",
      badTe: "ఉగ్రంగా రంకెలు వేయడం లేదా నేలను గిట్టలతో తవ్వడం హెచ్చరిక."
    },
    {
      id: "horses",
      ch: "Ch. XCIII",
      tabEn: "🐎 Horses (Aśva)",
      tabTe: "🐎 గుర్రాలు (అశ్వ చేష్ట)",
      checkEn: "Observe neighing, hoof movement (right vs left foreleg), and head posture.",
      checkTe: "గుర్రం సకిలించడం, ముందు కాలు ఎత్తడం మరియు తల భంగిమను చూడండి.",
      goodEn: "Neighing joyfully, lifting the right foreleg, or tossing the mane in a Śānta quarter → victory and swift travel.",
      goodTe: "శాంత దిక్కులో ఉత్సాహంగా సకిలిస్తూ కుడి ముందుకాలు ఎత్తడం విజయాన్ని సూచిస్తుంది.",
      badEn: "Pawing with the left hoof, drooping head, refusing to step out, or neighing sharply in Dīpta → obstacle.",
      badTe: "ఎడమ కాలితో నేల తవ్వడం, తల వంచడం లేదా దీప్త దిక్కులో సకిలించడం ఆటంకం."
    },
    {
      id: "elephants",
      ch: "Ch. XCIV",
      tabEn: "🐘 Elephants (Gaja)",
      tabTe: "🐘 ఏనుగులు (గజ శకునం)",
      checkEn: "Note trumpeting tone, ear movement, and whether it turns right or throws dust.",
      checkTe: "ఘీంకారం, చెవులు ఊపడం మరియు కుడివైపు తిరగడం గమనించండి.",
      goodEn: "Deep resonant trumpeting while turning right, flapping ears joyfully, or holding a green branch/lotus → royal honor and success.",
      goodTe: "కుడివైపు తిరుగుతూ గంభీరంగా ఘీంకరించడం, పచ్చని కొమ్మ పట్టుకోవడం రాజసౌభాగ్యాన్ని ఇస్తుంది.",
      badEn: "Throwing dust over itself, turning left, or trumpeting sharply in Dīpta → delay or loss.",
      badTe: "పైకి దుమ్ము పోసుకోవడం లేదా ఎడమకు తిరగడం అశుభం."
    },
    {
      id: "crows",
      ch: "Ch. XCV–XCVI",
      tabEn: "🐦‍⬛ Crows & Expiation",
      tabTe: "🐦‍⬛ కాకులు & శాంతి విధి",
      checkEn: "Check tree condition (green/fruited vs dry/thorny), call sound (smooth vs harsh), and nest branch direction.",
      checkTe: "కాకి వాలిన చెట్టు (పచ్చనిదా/ఎండినదా), కూత స్వరం మరియు గూడు కట్టిన దిక్కు చూడండి.",
      goodEn: "Calling smoothly (kā-kā) from a green/fruited tree in a Śānta quarter, carrying food/grass, or nesting on East/North branches → rain and plenty.",
      goodTe: "పచ్చని చెట్టుపై శాంత దిక్కులో మృదువుగా కూయడం, తూర్పు/ఉత్తర కొమ్మపై గూడు కట్టడం వర్షం & సమృద్ధికి సంకేతం.",
      badEn: "Harsh cries (krā-krā) on a dry, burnt, or thorny tree or from a Dīpta quarter → ominous sign. Expiation (Ch. LXXXVIII / XCV): Perform 11 or 16 Prāṇāyāmas, offer charity (Dāna), and wait for a Śānta watch.",
      badTe: "ఎండిన/ముళ్ల చెట్టుపై లేదా దీప్త దిక్కులో కర్కశంగా అరవడం అశుభం. పరిహారం: 11 లేదా 16 ప్రాణాయామాలు చేసి, దానమిచ్చి శాంత జాము వరకు వేచి ఉండాలి."
    }
  ];

  function initSakuna() {
    const wSel = document.getElementById("sakWatch");
    const dSel = document.getElementById("sakDir");
    const compassBox = document.getElementById("sakCompassSvg");
    const out = document.getElementById("sakResult");
    const box = document.getElementById("sakCardsBox");
    const animalBox = document.getElementById("sakAnimalStudio");
    if (!wSel || !dSel || !out) return;

    BS_SAKUNA_WATCHES.forEach((w, i) => wSel.add(new Option(`${w.watchEn} • ${w.watchTe}`, i)));
    BS_DIRECTIONS_8.forEach((d, i) => dSel.add(new Option(`${d.en} (${d.te}) — ${d.lord}`, i)));

    // Direction angles in SVG (0=East at right=0deg, clockwise: SE=45, S=90, SW=135, W=180, NW=225, N=270, NE=315)
    const DIR_SHORT = ["E", "SE", "S", "SW", "W", "NW", "N", "NE"];

    function getDirState(w, d) {
      if (d === w.angara) return { cls: "gold", color: "#f5b942", label: "Aṅgāra", stateEn: "Aṅgāra / Mukta-Sūrya (Charcoal — effect already spent)", stateTe: "అంగార / ముక్తసూర్య (ఫలితం గడిచింది)" };
      if (d === w.dipta) return { cls: "rose", color: "#f43f5e", label: "Dīpta", stateEn: "Dīpta / Prāpta-Sūrya (Burning — same-day intense/caution)", stateTe: "దీప్త / ప్రాప్తసూర్య (అదే రోజు తక్షణ ఫలితం)" };
      if (d === w.dhumini) return { cls: "purple", color: "#a855f7", label: "Dhūminī", stateEn: "Dhūminī / Eṣya-Sūrya (Smoking — impending effect)", stateTe: "ధూమిని / ఏష్యసూర్య (రాబోయే ఫలితం)" };
      const isParamSanta = d === (w.dipta + 4) % 8;
      return isParamSanta
        ? { cls: "emerald", color: "#10b981", label: "5th Śānta", stateEn: "Param-Śānta (5th / Opposite Quarter — Most Auspicious)", stateTe: "పరమ శాంత దిక్కు (5వ దిక్కు — అత్యంత శుభం)" }
        : { cls: "emerald", color: "#10b981", label: "Śānta", stateEn: "Śānta (Tranquil / Auspicious Quarter)", stateTe: "శాంత దిక్కు (శుభప్రదం)" };
    }

    function updateSak() {
      const w = BS_SAKUNA_WATCHES[parseInt(wSel.value, 10) || 0];
      const d = parseInt(dSel.value, 10) || 0;
      const dirObj = BS_DIRECTIONS_8[d];
      const st = getDirState(w, d);

      if (compassBox) {
        const nodes = BS_DIRECTIONS_8.map((dir, idx) => {
          const rad = (idx * 45) * Math.PI / 180;
          const x = 130 + Math.cos(rad) * 88;
          const y = 130 + Math.sin(rad) * 88;
          const dst = getDirState(w, idx);
          const isSel = idx === d;
          return `
            <g class="sak-compass-node" data-idx="${idx}" style="cursor:pointer;">
              <line x1="130" y1="130" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${dst.color}" stroke-opacity="${isSel ? 0.9 : 0.35}" stroke-width="${isSel ? 2.5 : 1.2}"/>
              <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${isSel ? 21 : 17}" fill="${isSel ? dst.color : "rgba(10,14,24,0.9)"}" stroke="${dst.color}" stroke-width="${isSel ? 2.5 : 1.5}"/>
              <text x="${x.toFixed(1)}" y="${(y - 1).toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="${isSel ? "#06080d" : "#e2e8f0"}" font-size="10.5" font-weight="800">${DIR_SHORT[idx]}</text>
              <text x="${x.toFixed(1)}" y="${(y + 9).toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="${isSel ? "#06080d" : dst.color}" font-size="6.8" font-weight="700">${dst.label}</text>
            </g>`;
        }).join("");
        compassBox.innerHTML = `
          <div style="display:flex;flex-wrap:wrap;gap:0.85rem;align-items:center;justify-content:center;background:rgba(6,8,13,0.55);border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:0.65rem;">
            <svg viewBox="0 0 260 260" style="width:225px;height:225px;flex-shrink:0;">
              <circle cx="130" cy="130" r="88" fill="none" stroke="rgba(255,255,255,0.09)" stroke-dasharray="4 3"/>
              <circle cx="130" cy="130" r="30" fill="rgba(245,185,66,0.12)" stroke="rgba(245,185,66,0.4)"/>
              <text x="130" y="127" text-anchor="middle" fill="#ffd97d" font-size="8.5" font-weight="700">SŪRYA</text>
              <text x="130" y="138" text-anchor="middle" fill="#94a3b8" font-size="7">Click Dir</text>
              ${nodes}
            </svg>
            <div style="font-size:0.75rem;display:grid;gap:0.32rem;color:var(--text-muted);min-width:170px;">
              <div><span style="color:#f43f5e;font-weight:700;">● Dīpta:</span> ${bi("Sun occupied (burning)", "సూర్యుడు ఉన్న దిక్కు")}</div>
              <div><span style="color:#f5b942;font-weight:700;">● Aṅgāra:</span> ${bi("Just left (spent)", "సూర్యుడు దాటిన దిక్కు")}</div>
              <div><span style="color:#a855f7;font-weight:700;">● Dhūminī:</span> ${bi("Next ahead (smoking)", "రాబోయే దిక్కు")}</div>
              <div><span style="color:#10b981;font-weight:700;">● Śānta (5):</span> ${bi("Tranquil (5th best)", "శాంత దిక్కులు (5వది ఉత్తమం)")}</div>
            </div>
          </div>`;
        compassBox.querySelectorAll(".sak-compass-node").forEach(nd => nd.addEventListener("click", () => {
          dSel.value = nd.dataset.idx;
          updateSak();
        }));
      }

      const ruleEn = d === w.dipta
        ? "Harsh/unusual cries here signal immediate same-day obstacles; avoid starting major journeys toward this quarter."
        : (d === w.angara
          ? "The solar heat has already passed; any omen here refers to events already behind or spent."
          : (d === w.dhumini
            ? "Impending solar heat; wait carefully or watch if a second Śānta omen confirms safety."
            : "Tranquil quarter: sweet cries, clockwise movement, or calm animals here confirm auspicious success."));
      const ruleTe = d === w.dipta
        ? "ఈ దిక్కులో కర్కశ శకునం అదే రోజు ఆటంకాన్ని సూచిస్తుంది; ఈ దిక్కుగా ప్రయాణం వాయిదా వేయడం శ్రేయస్కరం."
        : (d === w.angara
          ? "ఇది గడిచిన ఫలితాన్ని సూచిస్తుంది."
          : (d === w.dhumini
            ? "రాబోయే పరిణామాన్ని సూచిస్తుంది; శుభ శకునం కోసం వేచి చూడండి."
            : "శాంత దిక్కులో మధుర ధ్వనులు & ప్రదక్షిణ కదలికలు శుభజయాన్ని ఇస్తాయి."));

      out.innerHTML = `
        <div class="info-card">
          <span class="tag ${st.cls}">${bi(st.stateEn, st.stateTe)}</span>
          <div style="font-size:0.84rem;color:var(--text-main);margin-top:0.4rem;">
            <strong>${bi("Quarter Lord & Class (Ch. LXXXVI.22):", "దిక్పాలకుడు:")}</strong> ${bi(dirObj.lord, dirObj.lordTe)}
          </div>
          <div style="font-size:0.81rem;color:var(--text-muted);margin-top:0.28rem;line-height:1.5;">
            ${bi(ruleEn, ruleTe)}
          </div>
        </div>`;
    }
    wSel.addEventListener("change", updateSak);
    dSel.addEventListener("change", updateSak);
    updateSak();

    if (box) {
      box.innerHTML = `
        <h4 style="color:var(--cyan-bright);margin-bottom:0.55rem;">${bi("Core Śākuna Rules (Ch. LXXXVI–LXXXVIII)", "శాకున ప్రధాన నియమాలు (అధ్యా. 86–88)")}</h4>
        <div style="display:grid;gap:0.5rem;font-size:0.82rem;">
          <div class="info-card" style="padding:0.55rem 0.75rem;">
            <strong style="color:#6ee7b7;">✓ ${bi("Śānta (Tranquil) vs ✘ Dīpta (Blasted)", "శాంత vs ప్రదీప్త శకునాలు")}</strong>
            <div style="color:var(--text-muted);margin-top:0.2rem;">${bi("Birds/beasts on blossoming, green, or fruited trees with sweet cries in a Śānta quarter are auspicious; on dry, burnt, leafless, or thorny trees with harsh cries in a Dīpta quarter are blasted.", "పచ్చని, ఫలభరిత వృక్షాలపై శాంత దిక్కులో మధుర ధ్వని శుభం; ఎండిన, కాలిన, ముళ్ల చెట్లపై దీప్త దిక్కులో కర్కశ ధ్వని అశుభం.")}</div>
          </div>
          <div class="info-card" style="padding:0.55rem 0.75rem;">
            <strong style="color:#ffd97d;">${bi("Left vs Right Journey Rule (Vāma / Dakṣiṇa)", "ప్రయాణంలో ఎడమ vs కుడి నియమం")}</strong>
            <div style="color:var(--text-muted);margin-top:0.2rem;">${bi("In Ch. LXXXVI, birds/beasts crying on the <strong>Left (Vāma)</strong> when setting out or on the <strong>Right (Dakṣiṇa)</strong> when returning generally favor the traveler (species-specific rules apply in Ch. LXXXVIII–XCV).", "ప్రయాణానికి బయలుదేరేటప్పుడు <strong>ఎడమ వైపు</strong>, తిరిగి వచ్చేటప్పుడు <strong>కుడి వైపు</strong> శుభ ధ్వనులు సాధారణంగా అనుకూలం.")}</div>
          </div>
          <div class="info-card" style="padding:0.55rem 0.75rem;">
            <strong style="color:#7dd3fc;">${bi("32-Division Inner Wheel (Antara-cakra, Ch. LXXXVII)", "32 భాగాల అంతరచక్రం (అధ్యా. 87)")}</strong>
            <div style="color:var(--text-muted);margin-top:0.2rem;">${bi("The horizon is divided into 32 rim quarters, 8 directional spokes (Indra to Śiva), and the central hub (Nābhi) to pinpoint the exact social class and outcome of a cry.", "దిగ్మండలాన్ని 32 అంచు భాగాలు, 8 ఆకులు (దిక్పాలకులు) మరియు నాభిగా విభజించి శకున ఫలాన్ని నిర్ణయిస్తారు.")}</div>
          </div>
          ${BS_CH86_100_OMENS_MUHURTA.slice(0, 2).map(s => `
            <div style="padding-top:0.35rem;border-top:1px solid rgba(255,255,255,0.07);">
              <span class="tag gold">${s.ch}</span> <strong>${bi(s.titleEn, s.titleTe)}</strong>
              <div style="color:var(--text-muted);margin-top:0.15rem;">${bi(s.descEn, s.descTe)}</div>
            </div>`).join("")}
        </div>`;
    }

    if (animalBox) {
      let activeAnimalId = SAKUNA_ANIMALS[0].id;
      animalBox.className = "panel-box";
      animalBox.innerHTML = `
        <h4 style="color:var(--gold-bright);margin-bottom:0.55rem;">${bi("Interactive Animal & Bird Signs Explorer (Ch. LXXXIX–XCVI)", "జంతు & పక్షి శకున దర్శిని (అధ్యా. 89–96)")}</h4>
        <div id="sakAnimalTabs" style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.75rem;"></div>
        <div id="sakAnimalDetail" class="shloka-box" style="margin:0;"></div>
      `;
      const tabsEl = document.getElementById("sakAnimalTabs");
      const detEl = document.getElementById("sakAnimalDetail");
      function renderAnimal() {
        const cur = SAKUNA_ANIMALS.find(a => a.id === activeAnimalId) || SAKUNA_ANIMALS[0];
        tabsEl.innerHTML = SAKUNA_ANIMALS.map(a => `<button type="button" class="${a.id === cur.id ? "btn-primary" : "btn-secondary"}" data-aid="${a.id}" style="padding:0.34rem 0.68rem;font-size:0.77rem;border-radius:8px;">${bi(a.tabEn, a.tabTe)}</button>`).join("");
        detEl.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.5rem;">
            <strong style="color:var(--gold-bright);">${bi(cur.tabEn, cur.tabTe)}</strong>
            <span class="tag gold">${cur.ch}</span>
          </div>
          <div style="display:grid;gap:0.45rem;font-size:0.82rem;line-height:1.5;">
            <div style="padding:0.4rem 0.55rem;border-radius:8px;background:rgba(56,189,248,0.08);border-left:3px solid #38bdf8;">
              <strong style="color:#7dd3fc;">${bi("What to Observe:", "ఏమి గమనించాలి:")}</strong> ${bi(cur.checkEn, cur.checkTe)}
            </div>
            <div style="padding:0.4rem 0.55rem;border-radius:8px;background:rgba(16,185,129,0.09);border-left:3px solid #10b981;">
              <strong style="color:#6ee7b7;">✓ ${bi("Auspicious Signs:", "శుభ శకునాలు:")}</strong> ${bi(cur.goodEn, cur.goodTe)}
            </div>
            <div style="padding:0.4rem 0.55rem;border-radius:8px;background:rgba(244,63,94,0.09);border-left:3px solid #f43f5e;">
              <strong style="color:#fda4af;">✘ ${bi("Warning / Ominous Signs:", "అశుభ / హెచ్చరిక శకునాలు:")}</strong> ${bi(cur.badEn, cur.badTe)}
            </div>
          </div>
        `;
        tabsEl.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
          activeAnimalId = b.dataset.aid;
          renderAnimal();
        }));
      }
      renderAnimal();
    }
  }

  function initGocara() {
    const mSel = document.getElementById("gocMoon");
    const pSel = document.getElementById("gocPlanet");
    const sSel = document.getElementById("gocSign");
    const out = document.getElementById("gocResult");
    const mGrid = document.getElementById("muhurtaGrid");
    if (!mSel || !pSel || !sSel || !out) return;

    BS_RASI_NAMES.forEach((n, i) => {
      mSel.add(new Option(n, i));
      sSel.add(new Option(n, i));
    });
    Object.keys(BS_GOCARA_BENEFIC).forEach(k => pSel.add(new Option(BS_GOCARA_BENEFIC[k].en, k)));

    function updateGoc() {
      const m = parseInt(mSel.value, 10) || 0;
      const s = parseInt(sSel.value, 10) || 0;
      const pk = pSel.value || "jupiter";
      const house = ((s - m + 12) % 12) + 1;
      const rule = BS_GOCARA_BENEFIC[pk];
      const isGood = rule.houses.includes(house);
      out.innerHTML = `
        <div class="info-card">
          <span class="tag ${isGood ? "emerald" : "rose"}">${isGood ? bi(`Benefic Transit — House ${house} from Moon`, `శుభ గోచారం — చంద్రుని నుండి ${house}వ భావం`) : bi(`Challenging / Non-Benefic Transit — House ${house} from Moon`, `సాధారణ / అశుభ గోచారం — చంద్రుని నుండి ${house}వ భావం`)}</span>
          <div style="font-size:0.85rem;color:var(--text-muted);margin-top:0.35rem;">
            ${rule.sloka} ${bi("Subject to Daśā strength, aspects, and remedies (Ch. CIV, Sl. 46–56).", "దశ, దృష్టి మరియు శాంతి విధులపై ఫలిత తీవ్రత ఆధారపడి ఉంటుంది (అధ్యా. 104).")}
          </div>
        </div>`;
    }
    mSel.addEventListener("change", updateGoc);
    pSel.addEventListener("change", updateGoc);
    sSel.addEventListener("change", updateGoc);
    updateGoc();

    if (mGrid) {
      mGrid.innerHTML = BS_CH86_100_OMENS_MUHURTA.slice(2).map(s => `
        <div class="info-card">
          <span class="tag">${s.ch}</span> <strong>${bi(s.titleEn, s.titleTe)}</strong>
          <div style="font-size:0.83rem;color:var(--text-muted);margin-top:0.3rem;">${bi(s.descEn, s.descTe)}</div>
        </div>`).join("");
    }
  }

  function initIndex107() {
    const search = document.getElementById("idxSearch");
    const tbody = document.getElementById("idxTableBody");
    if (!tbody) return;
    function render(q) {
      const term = (q || "").trim().toLowerCase();
      const rows = BS_ALL_107_CHAPTERS.filter(([num, title, desc]) =>
        !term || String(num) === term || title.toLowerCase().includes(term) || desc.toLowerCase().includes(term)
      );
      tbody.innerHTML = rows.map(([num, title, desc]) => `<tr><td><span class="mono">Ch. ${num}</span></td><td><strong>${title}</strong></td><td style="color:var(--text-muted);">${desc}</td></tr>`).join("");
    }
    if (search) search.addEventListener("input", () => render(search.value));
    render("");
  }

  function initQuiz() {
    const box = document.getElementById("quizBox");
    if (!box) return;
    let score = 0;
    const answered = new Set();
    box.innerHTML = `<div id="bsQuizScore" style="margin-bottom:0.85rem;font-weight:700;color:var(--gold-bright);">Score: 0 / ${BS_QUIZ.length}</div>` +
      BS_QUIZ.map((q, qi) => `
        <div class="info-card" style="margin-bottom:0.85rem;">
          <div style="font-weight:700;margin-bottom:0.5rem;">${bi(q.qEn, q.qTe)}</div>
          ${q.opts.map((o, oi) => `<button type="button" class="quiz-opt" data-qi="${qi}" data-oi="${oi}">${o}</button>`).join("")}
        </div>`).join("");
    box.querySelectorAll(".quiz-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        const qi = parseInt(btn.dataset.qi, 10);
        const oi = parseInt(btn.dataset.oi, 10);
        if (answered.has(qi)) return;
        answered.add(qi);
        const correct = BS_QUIZ[qi].ans;
        const sibs = box.querySelectorAll(`.quiz-opt[data-qi="${qi}"]`);
        sibs[correct].classList.add("correct");
        if (oi === correct) score++;
        else btn.classList.add("wrong");
        document.getElementById("bsQuizScore").textContent = `Score: ${score} / ${BS_QUIZ.length}`;
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeaderAndLang();
    initIntro();
    initKurma();
    initWeather();
    initPortents();
    initVastu();
    initWaterArts();
    initHumanGems();
    initSakuna();
    initGocara();
    initIndex107();
    initQuiz();
  });
})();
