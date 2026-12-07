// Brihat Samhita — Chapters LXVIII & LXX: Canonical Palmistry (Hastasamudrika) & Samudrika Laksanas
// Strictly grounded in Varahamihira's Brihat Samhita (M. Ramakrishna Bhat / V. Subrahmanya Sastri)
(function () {
  "use strict";

  function bi(en, te) {
    return `<span class="lang-en">${en}</span><span class="dual-sep"> • </span><span class="lang-te">${te}</span>`;
  }

  const SACRED_MARKS_DETAIL = [
    { nameEn: "1. Padma (Lotus)", nameTe: "1. పద్మం", descEn: "Pure wisdom, spiritual honor & royal prosperity", descTe: "వివేకం, పవిత్ర కీర్తి & రాజసంపద" },
    { nameEn: "2. Śaṅkha (Conch)", nameTe: "2. శంఖం", descEn: "Command, victory & wide public renown", descTe: "అధికారం, విజయం & విస్తృత కీర్తి" },
    { nameEn: "3. Cakra (Discus)", nameTe: "3. చక్రం", descEn: "Sovereignty, protection & supreme authority", descTe: "సార్వభౌమత్వం & రక్షణ శక్తి" },
    { nameEn: "4. Matsya (Fish)", nameTe: "4. మత్స్యం", descEn: "Steady abundance, charity & auspiciousness", descTe: "నిరంతర ధనప్రాప్తి & శుభఫలాలు" },
    { nameEn: "5. Svastika", nameTe: "5. స్వస్తిక్", descEn: "Unbroken good fortune & household harmony", descTe: "అఖండ సౌభాగ్యం & గృహశాంతి" },
    { nameEn: "6. Chatra (Umbrella)", nameTe: "6. ఛత్రం", descEn: "Rulership, high rank & sheltering leadership", descTe: "ఉన్నత పదవి & నాయకత్వం" },
    { nameEn: "7. Dhvaja (Flag)", nameTe: "7. ధ్వజం", descEn: "Triumph in endeavors & lasting fame", descTe: "కార్యసిద్ధి & శాశ్వత కీర్తి" },
    { nameEn: "8. Kalaśa (Sacred Pot)", nameTe: "8. కలశం", descEn: "Full treasury, grain & material plenty", descTe: "ధన-ధాన్య సమృద్ధి & పూర్ణత్వం" },
    { nameEn: "9. Aṅkuśa (Elephant-Goad)", nameTe: "9. అంకుశం", descEn: "Self-mastery & command over enterprises", descTe: "నిగ్రహం & కార్యనిర్వహణ శక్తి" }
  ];

  const PALM_ZONES = {
    purusa: [
      {
        id: "surface",
        verse: "Ch. LXVIII.43–44",
        labelEn: "Palm Surface & Finger Fit",
        labelTe: "అరచేతి ఆకారం & వేళ్ల అమరిక",
        checkEn: "Hold your right hand upright in natural light and press the four fingers gently together.",
        checkTe: "కుడి చేయిని నిటారుగా ఉంచి నాలుగు వేళ్లను దగ్గరగా నొక్కి చూడండి.",
        goodEn: "Soft, fleshy, warm copper-red palm (tāmra-tala) with no hollow pit in the center (animna), and fingers touching tightly with zero gaps (acchidra) → steady wealth, generosity, and leadership.",
        goodTe: "మృదువుగా, మాంసలంగా, రాగి-ఎరుపు వర్ణంలో ఉండి మధ్యలో గుంట లేకుండా, వేళ్ల మధ్య సందులు లేకపోతే స్థిరమైన ధనం, దాతృత్వం & నాయకత్వం కలుగుతాయి.",
        badEn: "Dry, pale, scaly, or sunken hollow palm (nimna), or wide gaps between closed fingers → inherited or earned wealth slips away; hard toil.",
        badTe: "పొడిగా, పాలిపోయి, మధ్యలో లోతైన గుంట ఉండి లేదా వేళ్ల మధ్య సందులుంటే ధనం నిలవదు, శ్రమ అధికం."
      },
      {
        id: "lines_main",
        verse: "Ch. LXVIII.49",
        labelEn: "Main Palm Lines (Karatale Rekhāḥ)",
        labelTe: "అరచేతి ప్రధాన రేఖలు",
        checkEn: "Trace the 3 major curves sweeping from the wrist/thumb side across the right palm toward the fingers.",
        checkTe: "కుడి అరచేతి మణికట్టు లేదా బొటనవేలి వైపు నుండి వేళ్ల వైపు సాగే 3 ప్రధాన రేఖలను గమనించండి.",
        goodEn: "3 deep, smooth, glossy, unbroken lines without cuts, islands, or cross-chains, plus clean lines rising from the wrist (maṇibandha) → up to 100 years lifespan, authority, and royal favor.",
        goodTe: "తెగిపోకుండా లోతుగా, నునుపుగా ఉన్న 3 ప్రధాన రేఖలు మరియు మణికట్టు నుండి పైకి వెళ్లే స్పష్టమైన రేఖలు ఉంటే 100 ఏళ్ల ఆయుస్సు & ఉన్నత అధికారం.",
        badEn: "Faint, broken, jagged, chained, or heavily crossed lines → interrupted career, health setbacks, or scattered energy.",
        badTe: "మధ్యలో తెగిపోయిన, మసకబారిన లేదా అడ్డగీతలు ఎక్కువగా ఉన్న రేఖలు ఆటంకాలను, ఆరోగ్య-వృత్తి ఒడిదుడుకులను సూచిస్తాయి."
      },
      {
        id: "thumb_yava",
        verse: "Ch. LXVIII.50–51",
        labelEn: "Thumb, Yava (Barley) & Base",
        labelTe: "బొటనవేలు & యవ చిహ్నం",
        checkEn: "Inspect the middle joint crease of the right thumb and the fleshy mount directly below it.",
        checkTe: "కుడి బొటనవేలి మధ్య కణుపుపై మరియు దాని అడుగుభాగంలోని మాంసల ప్రదేశాన్ని చూడండి.",
        goodEn: "A clear oval barley-grain (Yava) loop on the thumb joint → scriptural learning and lasting prosperity. Straight, well-fleshed thumb with upward lines from its base → progeny, land, and abundance.",
        goodTe: "బొటనవేలి కణుపుపై బార్లీ గింజ (యవ) ఆకారపు వలయం ఉంటే విద్యా-ధన ప్రాప్తి; మూలం నుండి పైకి వెళ్లే రేఖలు సంతాన-భూమి-సంపదలను ఇస్తాయి.",
        badEn: "Flat, crooked, overly short, or stiff thumb lacking a clear joint mark → fluctuating resources and stubborn obstacles.",
        badTe: "చదునుగా, వంకరగా లేదా కణుపుపై స్పష్టమైన గుర్తు లేని బొటనవేలు కష్టాలను సూచిస్తుంది."
      },
      {
        id: "finger_roots",
        verse: "Ch. LXVIII.52–53",
        labelEn: "Finger-Root Lines & Jāla",
        labelTe: "వేళ్ల మూల రేఖలు & జాలం",
        checkEn: "Examine the upper palm mounts right beneath the index, middle, and ring fingers.",
        checkTe: "చూపుడు, మధ్య, ఉంగరపు వేళ్ల అడుగున ఉన్న పై అరచేతిని నిశితంగా చూడండి.",
        goodEn: "Clean, unbroken vertical lines rising straight into the finger roots → ministerial/executive office, sharp intellect, and public respect.",
        goodTe: "వేళ్ల మూలాల్లోకి నిటారుగా పైకి వెళ్లే స్పష్టమైన రేఖలు ఉన్నత పదవిని, బుద్ధిబలాన్ని, గౌరవాన్ని ఇస్తాయి.",
        badEn: "Tangled cross-hatched net lines (Jāla) covering the mounts → chronic worry, heavy labor, and delayed rewards.",
        badTe: "వల (జాలం) వలె అడ్డదిడ్డంగా అల్లుకున్న రేఖలు మానసిక ఆందోళనను, కఠిన శ్రమను సూచిస్తాయి."
      },
      {
        id: "nails",
        verse: "Ch. LXVIII.54–57",
        labelEn: "Nails & Tapering Fingers",
        labelTe: "గోళ్లు & వేళ్ల ఆకారం",
        checkEn: "Look at the color, curvature, luster, and white base of your fingernails, plus finger taper.",
        checkTe: "గోళ్ల రంగు, వంపు, మెరుపు, తెల్లని మూలం మరియు వేళ్ల సన్నగిల్లుడును చూడండి.",
        goodEn: "Copper-pink, glossy, gently convex nails with clear white half-moon bases (Ardha-candra) and long, straight, tapering fingers → good fortune, refinement, and skill.",
        goodTe: "రాగి-గులాబీ వర్ణంలో నునుపుగా, ఉబ్బెత్తుగా ఉండి అర్ధచంద్రుని వంటి తెల్లని మూలం, పొడవైన సన్నగిల్లే వేళ్లు అదృష్టం & కళా నైపుణ్యాన్ని ఇస్తాయి.",
        badEn: "Flat, dry, split, brittle, pale, or white-spotted nails (śveta-bindu) → strife, weak vitality, or financial struggle.",
        badTe: "చదునుగా, పొడిగా, పగిలిన లేదా తెల్లమచ్చలున్న గోళ్లు పోరాటాన్ని, బలహీనతను సూచిస్తాయి."
      },
      {
        id: "marks",
        verse: "Ch. LXVIII.45–48",
        labelEn: "Auspicious Sacred Marks",
        labelTe: "అరచేతి శుభ చిహ్నాలు",
        checkEn: "Look closely for miniature geometric/symbolic formations in the center or mounts of the right palm.",
        checkTe: "కుడి అరచేతి మధ్యలో లేదా వేళ్ల అడుగున సహజంగా ఏర్పడే సూక్ష్మ చిహ్నాలను చూడండి.",
        goodEn: "Any clear formation of the 9 royal marks (Padma, Śaṅkha, Cakra, Matsya, Svastika, Chatra, Dhvaja, Kalaśa, Aṅkuśa) → signifies sovereignty, renown, charitable wealth, and authority.",
        goodTe: "పద్మం, శంఖం, చక్రం, మత్స్యం, స్వస్తిక్, ఛత్రం, ధ్వజం, కలశం, అంకుశం చిహ్నాలు రాజయోగాన్ని, కీర్తిని, సంపదను ఇస్తాయి.",
        badEn: "Distorted, broken, or cross-cut symbols lose their full potency; avoid confusing random crease intersections (Jāla) with true marks.",
        badTe: "తెగిపోయిన లేదా అడ్డగీతలతో కత్తిరించబడిన చిహ్నాలు పూర్తి శుభఫలాన్ని ఇవ్వవు."
      },
      {
        id: "inauspicious",
        verse: "Ch. LXVIII.48",
        labelEn: "Inauspicious Marks to Avoid",
        labelTe: "అశుభ చిహ్నాలు (హెచ్చరిక)",
        checkEn: "Check for dark/dry patches, jagged broken lines, tangled webs, or harsh animal/weapon shapes.",
        checkTe: "ఎండిన చర్మం, వలలాంటి అడ్డగీతలు, తెగిన ఆయుధాలు లేదా కఠిన జంతు ఆకారాలు ఉన్నాయో గమనించండి.",
        goodEn: "Absence of dark spots, tangled Jāla webs, and broken weapon marks keeps the palm clear for auspicious signs to flourish.",
        goodTe: "నల్లమచ్చలు, జాలం మరియు అశుభ చిహ్నాలు లేకపోవడం శుభలక్షణాలకు బలం ఇస్తుంది.",
        badEn: "Shapes resembling a crow, jackal, owl, or broken weapon, plus parched skin and deep cross-nets → warn of wandering, losses, or obstacles.",
        badTe: "కాకి, నక్క, గుడ్లగూబ, విరిగిన ఆయుధం వంటి ఆకారాలు మరియు ఎండిన చర్మం ప్రయాసలను, ధననష్టాన్ని సూచిస్తాయి."
      }
    ],
    kanya: [
      {
        id: "surface",
        verse: "Ch. LXX.11",
        labelEn: "Left Palm Surface & Fit",
        labelTe: "కన్య ఎడమ అరచేతి ఆకారం",
        checkEn: "Hold the left hand upright in natural light with fingers resting gently together.",
        checkTe: "ఎడమ చేయిని నిటారుగా ఉంచి వేళ్లను దగ్గరగా ఉంచి చూడండి.",
        goodEn: "Soft, warm, lotus-red palm with no central hollow pit (animna) and closed fingers showing zero gaps → lifelong household harmony, grace, and prosperity.",
        goodTe: "తామరవలె ఎర్రగా, మృదువుగా, గుంట లేకుండా, వేళ్ల మధ్య సందులు లేకపోతే సకల సౌభాగ్యాలు & కుటుంబ సుఖం.",
        badEn: "Rough, dry, sunken palm or wide gaps between closed fingers → financial leakage and restless toil.",
        badTe: "పొడిగా, గుంటపడి లేదా వేళ్ల మధ్య వెడల్పైన సందులు ఉండటం అశుభప్రదం."
      },
      {
        id: "lines_main",
        verse: "Ch. LXX.14",
        labelEn: "Maiden's Main Palm Lines",
        labelTe: "కన్య అరచేతి ప్రధాన రేఖలు",
        checkEn: "Look at the primary lines curving from the left wrist/thumb side upward toward the fingers.",
        checkTe: "ఎడమ మణికట్టు నుండి వేళ్ల వైపు పైకి వంగి సాగే ప్రధాన రేఖలను చూడండి.",
        goodEn: "Few, deep, smooth, rosy lines curving gracefully upward without breaks → long-lived partner, peaceful home, and noble children.",
        goodTe: "తక్కువగా, లోతుగా, నునుపుగా, ఎర్రగా పైకి వంగి తెగిపోకుండా ఉంటే దీర్ఘసుమంగళీత్వం & ఉత్తమ సంతానం.",
        badEn: "Excessive faint, broken, or downward-drooping crossed lines → domestic stress and obstacles.",
        badTe: "ఎక్కువగా అడ్డుతిరిగిన, తెగిపోయిన లేదా కిందికి వంగిన రేఖలు కష్టాలను సూచిస్తాయి."
      },
      {
        id: "thumb_yava",
        verse: "Ch. LXX.13–14",
        labelEn: "Left Thumb & Wrist Lines",
        labelTe: "ఎడమ బొటనవేలు & మణికట్టు",
        checkEn: "Check the left thumb's middle joint crease and the bracelet lines across the wrist.",
        checkTe: "ఎడమ బొటనవేలి కణుపు & మణికట్టు కంకణ రేఖలను చూడండి.",
        goodEn: "Clear barley-grain (Yava) on the thumb and unbroken wrist bracelet lines → steady wealth, wise household management, and honor.",
        goodTe: "స్పష్టమైన యవ చిహ్నం మరియు తెగిపోని కంకణ రేఖలు స్థిరమైన గృహ సౌభాగ్యాన్ని, గౌరవాన్ని ఇస్తాయి.",
        badEn: "Broken wrist lines or flattened, scarred thumb joint → fluctuating fortune.",
        badTe: "తెగిన మణికట్టు రేఖలు లేదా చదునైన బొటనవేలు అస్థిరతను సూచిస్తాయి."
      },
      {
        id: "finger_roots",
        verse: "Ch. LXX.14",
        labelEn: "Upward Finger-Root Lines",
        labelTe: "వేళ్ల మూల శుభ రేఖలు",
        checkEn: "Inspect the mounts directly beneath the left index, middle, and ring fingers.",
        checkTe: "ఎడమ చూపుడు, మధ్య, ఉంగరపు వేళ్ల అడుగున చూడండి.",
        goodEn: "Few, clear, upward-pointing lines free of dry cross-nets → calm intellect, virtue, and respected standing.",
        goodTe: "తక్కువగా, స్పష్టంగా పైకి చూపే రేఖలు శాంత స్వభావాన్ని, సుగుణాలను, గౌరవాన్ని సూచిస్తాయి.",
        badEn: "Dry, tangled Jāla mesh across the finger mounts → anxious workload.",
        badTe: "పొడిగా అల్లుకున్న జాల రేఖలు అధిక శ్రమను సూచిస్తాయి."
      },
      {
        id: "nails",
        verse: "Ch. LXX.12",
        labelEn: "Copper Nails & Delicate Fingers",
        labelTe: "రాగి గోళ్లు & సుకుమార వేళ్లు",
        checkEn: "Observe the fingernails and finger taper on the left hand.",
        checkTe: "ఎడమ చేతి గోళ్ల రంగు & వేళ్ల ఆకారాన్ని చూడండి.",
        goodEn: "Glossy copper-pink convex nails with clear half-moon bases and straight, delicately tapering fingers → queenly grace and good fortune.",
        goodTe: "రాగి-గులాబీ వర్ణపు నునుపైన గోళ్లు, సన్నగా సన్నగిల్లే వేళ్లు మహారాణి లక్షణాలు.",
        badEn: "Flat, brittle, pale, or white-spotted nails → weakened vitality and discord.",
        badTe: "చదునైన, పాలిపోయిన లేదా తెల్లమచ్చలున్న గోళ్లు అశుభం."
      },
      {
        id: "marks",
        verse: "Ch. LXX.12–13",
        labelEn: "Queenly Palm Marks",
        labelTe: "మహారాణి శుభ చిహ్నాలు",
        checkEn: "Look for fine auspicious symbols on the left palm.",
        checkTe: "ఎడమ అరచేతిలో శుభ చిహ్నాలను చూడండి.",
        goodEn: "Svastika, Śrīvatsa, Conch, Lotus, Chariot (Ratha), Flag, Fish, Umbrella, Elephant-goad, and Pot → Varāhamihira states such a maiden becomes a queen or mother of rulers.",
        goodTe: "స్వస్తిక్, శ్రీవత్స, శంఖం, పద్మం, రథం, ధ్వజం, మత్స్యం, ఛత్రం, అంకుశం, కలశం చిహ్నాలు మహారాణి యోగాన్ని ఇస్తాయి.",
        badEn: "Broken or obscured marks diminish the full royal indication.",
        badTe: "తెగిపోయిన లేదా అస్పష్టమైన చిహ్నాలు పూర్తి ఫలాన్ని ఇవ్వవు."
      },
      {
        id: "inauspicious",
        verse: "Ch. LXX.25–26",
        labelEn: "Marks to Avoid (Kanyā)",
        labelTe: "వర్జనీయ లక్షణాలు",
        checkEn: "Check for carnivorous-animal shapes, deep hollow palm, or wide finger gaps.",
        checkTe: "క్రూర మృగ ఆకారాలు, గుంటపడిన అరచేయి లేదా వేళ్ల మధ్య సందులు ఉన్నాయో చూడండి.",
        goodEn: "Clean, unblemished, warm lotus-red palm free of harsh marks.",
        goodTe: "మచ్చలు లేని స్వచ్ఛమైన ఎర్రని అరచేయి శుభప్రదం.",
        badEn: "Marks resembling a jackal, crow, owl, wolf, or snake, sunken dry palm, or wide gaps between closed fingers.",
        badTe: "నక్క, కాకి, గుడ్లగూబ, తోడేలు, పాము వంటి చిహ్నాలు, ఎండిన అరచేయి లేదా వేళ్ల మధ్య వెడల్పైన సందులు అశుభప్రదాలు."
      }
    ]
  };

  const BODY_ZONES = {
    purusa: [
      {
        id: "head_forehead",
        verse: "Ch. LXVIII.70–82",
        labelEn: "Head Shape & Forehead Lines",
        labelTe: "శిరస్సు ఆకారం & లలాట రేఖలు",
        checkEn: "Observe head contour in profile and gently raise the eyebrows to count unbroken horizontal forehead lines.",
        checkTe: "శిరస్సు ఆకారాన్ని మరియు నుదుటిపై తెగిపోని అడ్డురేఖల సంఖ్యను గమనించండి.",
        goodEn: "Umbrella-shaped head (Chatrākāra) = king; spherical (Parimaṇḍala) = wealth. Half-moon forehead: 3 unbroken lines = 100 yrs lifespan; 2 lines = 70 yrs; 1 line = 40 yrs; upright Trident (Śūla) or Svastika = fame & wealth.",
        goodTe: "ఛత్రాకార శిరస్సు = రాజయోగం; గుండ్రని శిరస్సు = ధనం. అర్ధచంద్ర నుదుటిపై 3 అఖండ రేఖలు = 100 ఏళ్లు; 2 = 70 ఏళ్లు; 1 = 40 ఏళ్లు; త్రిశూల చిహ్నం = కీర్తి-ధనం.",
        badEn: "Pot-shaped (Ghaṭākāra = wandering), flat-topped (Cipiṭa = grief), overly long head, or 0/broken forehead lines → short vitality or hardship.",
        badTe: "కుండ ఆకారపు శిరస్సు, చదును తల లేదా నుదుటిపై రేఖలు లేకపోవడం కష్టాలను సూచిస్తాయి."
      },
      {
        id: "face_eyes_voice",
        verse: "Ch. LXVIII.58–69",
        labelEn: "Eyes, Ears, Teeth & Voice",
        labelTe: "కళ్లు, చెవులు, దంతాలు & స్వరం",
        checkEn: "Note eye clarity and corner tint, ear fullness, teeth count, and natural speaking tone.",
        checkTe: "కంటి చివరల ఎరుపు, చెవుల మందం, దంత సంఖ్య & కంఠస్వరం గమనించండి.",
        goodEn: "Lotus-petal reddish eye-corners, broad jaws, straight nose, thick fleshy ears, 32 even glossy teeth (royal; 31 = enjoyment), and deep resonant voice like a thundercloud, drum, or swan → sovereignty.",
        goodTe: "ఎర్రని కంటి చివరలు, విశాల దవడలు, నిటారైన ముక్కు, మాంసలమైన చెవులు, 32 సమాన దంతాలు మరియు మేఘం/హంస వంటి గంభీర స్వరం రాజలక్షణాలు.",
        badEn: "Yellowish/cat-like eyes, harsh/cracked voice, 29 or fewer uneven teeth, or thin flat ears → strife and instability.",
        badTe: "పిల్లి కళ్లు, కర్కశ స్వరం లేదా 29 లోపు అసమాన దంతాలు కష్టాలను సూచిస్తాయి."
      },
      {
        id: "neck_shoulders",
        verse: "Ch. LXVIII.30–42",
        labelEn: "Conch Neck, Shoulders & Arms",
        labelTe: "శంఖ కంఠం, భుజాలు & ఆజానుబాహులు",
        checkEn: "Check neck proportions/creases, shoulder breadth, and standing arm reach.",
        checkTe: "మెడ పొడవు-రేఖలు, భుజాల వెడల్పు మరియు నిలబడినప్పుడు చేతుల పొడవు చూడండి.",
        goodEn: "Short, rounded 3-lined conch-like neck (Kambu-grīvā), high bull-like shoulders, and long rounded arms reaching down to the knees (Ājānu-bāhu) → sovereign commander.",
        goodTe: "మూడు రేఖలున్న పొట్టి శంఖ కంఠం, ఎద్దు వంటి ఎత్తైన భుజాలు, మోకాళ్ల వరకు పొడవైన చేతులు (ఆజానుబాహుత్వం) సార్వభౌమ లక్షణాలు.",
        badEn: "Thin, overly long crane-like neck, drooping narrow shoulders, or short arms → servitude or lack of support.",
        badTe: "సన్నని పొడవైన మెడ, వాలిన భుజాలు లేదా పొట్టి చేతులు అశుభం."
      },
      {
        id: "chest_navel",
        verse: "Ch. LXVIII.20–29",
        labelEn: "Broad Chest & Clockwise Navel",
        labelTe: "విశాల వక్షస్సు & దక్షిణావర్త నాభి",
        checkEn: "Assess chest symmetry/elevation and the spiral direction and depth of the navel.",
        checkTe: "వక్షస్సు విశాలతను మరియు నాభి లోతు, తిరిగే దిశను గమనించండి.",
        goodEn: "Broad, raised, fleshy symmetrical chest (Pīna-uras) and a deep clockwise-whorled navel (Dakṣiṇāvarta Nābhi) → wisdom, long life, leadership, and steady prosperity.",
        goodTe: "విశాలమైన, ఎత్తైన వక్షస్సు మరియు కుడివైపుకు (దక్షిణావర్తంగా) లోతుగా తిరిగిన నాభి వివేకాన్ని, దీర్ఘాయుస్సును, సంపదను ఇస్తాయి.",
        badEn: "Sunken/narrow chest, visible protruding ribs, or counter-clockwise (Vāmāvarta) / shallow navel → anxiety and struggle.",
        badTe: "గుంటపడిన వక్షస్సు లేదా వామావర్త (ఎడమవైపుకు తిరిగిన) నాభి కష్టాలను సూచిస్తాయి."
      },
      {
        id: "thighs_shanks",
        verse: "Ch. LXVIII.6–19",
        labelEn: "Thighs, Knees & Shanks",
        labelTe: "తొడలు, మోకాళ్లు & పిక్కలు",
        checkEn: "Observe lower-limb taper, knee fullness, and hair distribution per pore.",
        checkTe: "తొడల ఆకారం, మోకాళ్ల నిర్మాణం మరియు పిక్కలపై రోమాల సంఖ్యను గమనించండి.",
        goodEn: "Elephant-trunk rounded thighs, fleshy well-knit knees, and deer-like smooth shanks with 1 soft hair per pore (1 = king; 2 = scholar) → wealth and royal birth.",
        goodTe: "ఏనుగు తొండం వంటి గుండ్రని తొడలు, మాంసలమైన మోకాళ్లు మరియు ఒక రోమకూపంలో 1 రోమం ఉన్న లేడి వంటి పిక్కలు రాజ్య-ధన లక్షణాలు.",
        badEn: "Thin/knobby knees, flat thighs, or 3+ coarse hairs per pore → poverty and heavy labor.",
        badTe: "ఎముకలు తేలిన మోకాళ్లు లేదా ఒక కూపంలో 3+ కఠిన రోమాలు దారిద్ర్యాన్ని సూచిస్తాయి."
      },
      {
        id: "feet_soles",
        verse: "Ch. LXVIII.2–5",
        labelEn: "Feet, Copper Soles & Gait",
        labelTe: "పాదాలు, అరికాళ్లు & నడక",
        checkEn: "Check sole warmth, moisture, color, arch, and natural walking rhythm.",
        checkTe: "అరికాళ్ల రంగు, చెమట, వంపు మరియు సహజ నడక తీరును గమనించండి.",
        goodEn: "Soft, warm, un-sweating, copper-red soles with Lotus, Conch, Discus, Fish, Flag, or Chariot marks, and majestic elephant or bull-like gait → kingship and authority.",
        goodTe: "చెమట పట్టని, మృదువైన, ఎర్రని అరికాళ్లపై పద్మ-శంఖ-చక్ర-మత్స్య-ధ్వజ చిహ్నాలు మరియు ఏనుగు/వృషభం వంటి నడక రాజయోగాన్ని సూచిస్తాయి.",
        badEn: "Flat, cold, excessively sweating, or rough cracked soles, and hurried/jerky gait → wandering and misfortune.",
        badTe: "చదునైన, అతిగా చెమట పట్టే అరికాళ్లు మరియు తడబాటు నడక అశుభం."
      }
    ],
    kanya: [
      {
        id: "head_forehead",
        verse: "Ch. LXX.18–22",
        labelEn: "Hair & Half-Moon Forehead",
        labelTe: "కేశాలు & అర్ధచంద్ర లలాటం",
        checkEn: "Observe forehead smoothness/breadth (~3 digits) and hair texture/sheen.",
        checkTe: "నుదుటి వెడల్పు (సుమారు 3 అంగుళాలు), నునుపు మరియు కేశాల మెరుపు చూడండి.",
        goodEn: "Smooth, hairless half-moon forehead (~3 digits broad, free of deep wrinkles) and glossy, dark, soft wavy hair → lifelong fortune and serenity.",
        goodTe: "మూడు అంగుళాల వెడల్పుతో నునుపుగా, ముడతలు లేని అర్ధచంద్రాకార నుదురు మరియు నల్లని నునుపైన కురులు శుభప్రదాలు.",
        badEn: "Deeply furrowed/overly protruding forehead or coarse, dry, reddish/brittle hair → hardship.",
        badTe: "ముడతలు పడిన నుదురు లేదా పొడిబారిన ఎర్రని జుట్టు కష్టాలను సూచిస్తాయి."
      },
      {
        id: "face_eyes_voice",
        verse: "Ch. LXX.15–20",
        labelEn: "Full-Moon Face, Eyes & Voice",
        labelTe: "పూర్ణచంద్ర ముఖం, కళ్లు & స్వరం",
        checkEn: "Observe facial symmetry, brow separation, eye brightness, and voice sweetness.",
        checkTe: "ముఖ సౌష్ఠవం, కనుబొమలు, కంటి కాంతి మరియు కంఠస్వర మాధుర్యం గమనించండి.",
        goodEn: "Full-moon face, dark-lashed lotus eyes, bow-shaped unjoined eyebrows, rosy lips, even white teeth, and sweet cuckoo/swan-like voice → blessed fortune.",
        goodTe: "పూర్ణచంద్రుని వంటి ముఖం, తామర వంటి కళ్లు, కలవని ధనురాకార కనుబొమలు, కోకిల/హంస వంటి మధుర స్వరం ఉత్తమ కన్యా లక్షణాలు.",
        badEn: "Joined thick eyebrows, harsh/loud voice, or yellow/squinting eyes → discord.",
        badTe: "కలిసిన కనుబొమలు లేదా కర్కశ స్వరం అశుభం."
      },
      {
        id: "neck_shoulders",
        verse: "Ch. LXX.9–11",
        labelEn: "Conch Neck & Graceful Arms",
        labelTe: "శంఖ కంఠం & మృదువైన బాహువులు",
        checkEn: "Check neck creases, shoulder slope, and arm smoothness.",
        checkTe: "మెడ రేఖలు, భుజాల ఆకారం మరియు చేతుల మృదుత్వాన్ని చూడండి.",
        goodEn: "Three-lined conch-like neck (Kambu-grīvā), sloping un-hunched shoulders, and smooth boneless-looking arms without prominent veins → nobility and grace.",
        goodTe: "మూడు రేఖలున్న శంఖ కంఠం, వంగని భుజాలు, నరాలు పైకి కనబడని మృదువైన బాహువులు ఉన్నత స్థానాన్ని సూచిస్తాయి.",
        badEn: "Thick/short bull-like neck or prominent knotted veins on arms → heavy toil.",
        badTe: "లావు మెడ లేదా నరాలు ఉబ్బిన చేతులు శ్రమను సూచిస్తాయి."
      },
      {
        id: "chest_navel",
        verse: "Ch. LXX.7–9",
        labelEn: "Symmetrical Chest, Waist & Navel",
        labelTe: "వక్షస్సు, నడుము & నాభి",
        checkEn: "Note waist proportion and clockwise depth of the navel.",
        checkTe: "నడుము నిష్పత్తిని మరియు నాభి లోతు, దిశను గమనించండి.",
        goodEn: "Firm symmetrical chest, slender waist, and deep clockwise-turning navel (Dakṣiṇāvarta Nābhi) → happiness, harmony, and illustrious children.",
        goodTe: "సౌష్ఠవమైన వక్షస్సు, సన్నని నడుము మరియు దక్షిణావర్తంగా లోతుగా ఉన్న నాభి సుఖసంతోషాలను, ఉత్తమ సంతానాన్ని ఇస్తాయి.",
        badEn: "Counter-clockwise or shallow/protruding navel → struggle.",
        badTe: "వామావర్త లేదా లోతులేని నాభి కష్టాలను సూచిస్తుంది."
      },
      {
        id: "thighs_shanks",
        verse: "Ch. LXX.5–6",
        labelEn: "Hips, Thighs & Shanks",
        labelTe: "కటిప్రదేశం, తొడలు & పిక్కలు",
        checkEn: "Observe hip balance, banana-trunk thigh taper, and smooth shanks.",
        checkTe: "కటి విశాలత, తొడల ఆకారం మరియు పిక్కల నునుపుదనం చూడండి.",
        goodEn: "Broad, well-balanced hips, banana-trunk (Rambhā) rounded thighs, and smooth hairless shanks free of thick veins → lasting prosperity.",
        goodTe: "విశాలమైన కటిప్రదేశం, అరటిబోదె వంటి తొడలు మరియు రోమాలు లేని నునుపైన పిక్కలు సౌభాగ్యాన్ని సూచిస్తాయి.",
        badEn: "Hairy shanks or overly prominent varicose veins → hardship.",
        badTe: "రోమాలు లేదా ఉబ్బిన నరాలు ఉన్న పిక్కలు అశుభం."
      },
      {
        id: "feet_soles",
        verse: "Ch. LXX.1–4",
        labelEn: "Soles & Swan/Elephant Gait",
        labelTe: "అరికాళ్లు & హంస/గజ నడక",
        checkEn: "Check foot contact on flat ground, toe alignment, sole color, and walking grace.",
        checkTe: "పాదం భూమిపై ఆనే తీరు, వేళ్ల అమరిక, అరికాళ్ల రంగు & నడకను చూడండి.",
        goodEn: "Smooth, level, copper-red soles with high arches, touching toes, auspicious marks (Lotus, Fish, Svastika), and graceful swan (Haṁsa) or elephant gait → queenly status.",
        goodTe: "భూమిపై సమానంగా ఆనే ఎర్రని మృదువైన అరికాళ్లు, కలిసిన వేళ్లు, పద్మ-మత్స్య చిహ్నాలు మరియు హంస/గజ నడక మహారాణి లక్షణాలు.",
        badEn: "Raised little toe not touching ground, cold sweaty soles, or hurried uneven gait → instability.",
        badTe: "చిటికెన వేలు నేలకు ఆనకపోవడం లేదా చెమట పట్టే అరికాళ్లు అశుభం."
      }
    ]
  };

  const PROPORTIONS_7 = [
    ["3 Broad (Tri-vistīrṇa)", "మూడు విశాలమైనవి", "Chest (Uras), Forehead (Lalāṭa), Face (Vadana)"],
    ["3 Deep (Tri-gambhīra)", "మూడు గంభీరమైనవి", "Voice (Svara), Navel (Nābhi), Courage/Mind (Sattva)"],
    ["6 Raised (Ṣaḍ-unnata)", "ఆరు ఎత్తైనవి", "Chest, Armpits, Nails, Nose, Neck, Back/Spine"],
    ["4 Short (Catur-hrasva)", "నాలుగు పొట్టివి", "Neck, Shanks, Organ, Back"],
    ["7 Red (Sapta-rakta)", "ఏడు ఎర్రనివి", "Eye-corners, Feet, Palms, Palate, Lips, Tongue, Nails"],
    ["5 Thin (Pañca-sūkṣma)", "ఐదు సూక్ష్మమైనవి", "Teeth, Hair, Skin, Finger-joints, Nails"],
    ["5 Long (Pañca-dīrgha)", "ఐదు పొడవైనవి", "Jaw, Eyes, Arms, Nose, Space between nipples"]
  ];

  const EXTRA_SAMUDRIKA = [
    {
      titleEn: "Teeth Count & Tongue (LXVIII.60–65)",
      titleTe: "దంత సంఖ్య & నాలుక లక్షణం",
      en: "32 even, glossy, close-set teeth = royalty; 31 = enjoyment; 30 = mixed fortune; ≤29 = struggle. A thin, long, lotus-red tongue signifies wisdom and nobility.",
      te: "32 సమానమైన మెరిసే దంతాలు = రాజయోగం; 31 = భోగభాగ్యాలు; 30 = మిశ్రమం; 29 లోపు = కష్టం. సన్నని ఎర్రని నాలుక విద్వత్తును సూచిస్తుంది."
    },
    {
      titleEn: "Body Hair per Pore (Roma, LXVIII.88)",
      titleTe: "రోమకూప లక్షణం (68.88)",
      en: "1 soft hair per pore = Emperor/King; 2 hairs per pore = Learned scholar; 3 or more hairs per pore = Poverty and toil.",
      te: "ఒక రోమకూపంలో 1 మృదు రోమం = రాజు; 2 రోమాలు = పండితుడు; 3 లేదా అంతకంటే ఎక్కువ రోమాలు = దారిద్ర్యం."
    },
    {
      titleEn: "5 Element Lustres — Chāyā (LXVIII.89–95)",
      titleTe: "పంచభూత ఛాయలు (68.89–95)",
      en: "Earth (glossy/firm = wealth), Water (clear/cool = happiness), Fire (bright/fierce = valor), Air (dry/dusky = wandering), Ether (crystal-pure = fame & wisdom).",
      te: "పృథ్వీ ఛాయ (ధనం), జల ఛాయ (సుఖం), అగ్ని ఛాయ (శౌర్యం), వాయు ఛాయ (సంచారం), ఆకాశ ఛాయ (కీర్తి-జ్ఞానం)."
    },
    {
      titleEn: "Body Fragrance & Women's Dignity (LXVIII.96 & LXXIV)",
      titleTe: "శరీర గంధం & స్త్రీ గౌరవం",
      en: "Natural scent of lotus, sandalwood, or fresh rain-earth = royal fortune. In Ch. LXXIV (Strī-praśaṁsā), Varāhamihira emphasizes honoring women above all outward omens.",
      te: "పద్మ, చందన లేదా తొలకరి మట్టి సుగంధం రాజలక్షణం. అధ్యాయం 74లో వరాహమిహిరుడు స్త్రీ గౌరవాన్ని సర్వోన్నతంగా కీర్తించాడు."
    }
  ];

  const SELF_CHECK_TRAITS = [
    {
      id: "palmColor",
      labelEn: "1. Palm Color & Flesh",
      labelTe: "1. అరచేతి రంగు & మృదుత్వం",
      opts: [
        { val: "good", en: "Soft, warm, copper/lotus-red, no hollow pit", te: "మృదువుగా, ఎర్రగా, మధ్యలో గుంట లేకుండా", noteEn: "Steady wealth, generosity & leadership (LXVIII.43 / LXX.11)", noteTe: "స్థిరమైన ధనం & సౌభాగ్యం" },
        { val: "warn", en: "Dry, pale, rough, or sunken central pit", te: "పొడిగా, పాలిపోయి లేదా మధ్యలో గుంటపడి", noteEn: "Wealth slips away; needs disciplined saving (LXVIII.43)", noteTe: "ధననష్టం / కఠిన శ్రమ" }
      ]
    },
    {
      id: "fingerFit",
      labelEn: "2. Closed Finger Gaps",
      labelTe: "2. వేళ్లు కలిపినప్పుడు సందులు",
      opts: [
        { val: "good", en: "Fingers touch tightly with zero gaps (Acchidra)", te: "వేళ్ల మధ్య సందులు లేకుండా కలిసినవి", noteEn: "Retains wealth & builds lasting security (LXVIII.44)", noteTe: "ధన నిలుపుదల & స్థిరత్వం" },
        { val: "warn", en: "Noticeable gaps between closed fingers", te: "వేళ్ల మధ్య వెడల్పైన సందులు", noteEn: "Tendency for resources to leak away (LXVIII.44)", noteTe: "ధన వ్యయం అధికం" }
      ]
    },
    {
      id: "palmLines",
      labelEn: "3. Main Palm Lines",
      labelTe: "3. అరచేతి ప్రధాన రేఖలు",
      opts: [
        { val: "good", en: "3 deep, smooth, unbroken lines + wrist lines", te: "3 లోతైన తెగిపోని రేఖలు + మణికట్టు రేఖలు", noteEn: "Up to 100-yr vitality, authority & family peace (LXVIII.49 / LXX.14)", noteTe: "శతాయుస్సు & ఉన్నత స్థానం" },
        { val: "warn", en: "Faint, broken, or heavily cross-cut lines", te: "తెగిపోయిన లేదా అడ్డగీతలున్న రేఖలు", noteEn: "Career or health interruptions; requires steady effort", noteTe: "జీవితంలో ఒడిదుడుకులు" }
      ]
    },
    {
      id: "thumbRoots",
      labelEn: "4. Thumb Yava & Finger Roots",
      labelTe: "4. బొటనవేలు యవ & వేళ్ల మూలం",
      opts: [
        { val: "good", en: "Clear barley (Yava) on thumb + straight upward root lines", te: "యవ చిహ్నం + వేళ్ల మూలాన నిటారు రేఖలు", noteEn: "Learning, high office & abundance (LXVIII.50–52)", noteTe: "విద్య, పదవి & సమృద్ధి" },
        { val: "warn", en: "No clear Yava or tangled Jāla cross-net", te: "యవ లేకపోవడం లేదా జాల (వల) రేఖలు", noteEn: "Heavy toil & delayed recognition (LXVIII.53)", noteTe: "అధిక శ్రమ & ఆలస్యం" }
      ]
    },
    {
      id: "nails",
      labelEn: "5. Fingernails & Taper",
      labelTe: "5. గోళ్లు & వేళ్ల ఆకారం",
      opts: [
        { val: "good", en: "Copper-pink, glossy, convex + half-moon base", te: "రాగి-గులాబీ వర్ణం, మెరుపు, అర్ధచంద్ర మూలం", noteEn: "Good fortune, refinement & skill (LXVIII.54–57)", noteTe: "అదృష్టం & కళా నైపుణ్యం" },
        { val: "warn", en: "Flat, brittle, pale, or white-spotted", te: "చదునుగా, పొడిగా లేదా తెల్లమచ్చలు", noteEn: "Strife or weakened vitality (LXVIII.55)", noteTe: "పోరాటం & ఆరోగ్య శ్రద్ధ అవసరం" }
      ]
    },
    {
      id: "forehead",
      labelEn: "6. Forehead Lines (Lifespan)",
      labelTe: "6. నుదుటి రేఖలు (ఆయుస్సు)",
      opts: [
        { val: "good", en: "3 unbroken half-moon lines (or smooth 3-digit maiden brow)", te: "3 అఖండ రేఖలు (లేదా నునుపైన 3 అంగుళాల నుదురు)", noteEn: "100-year lifespan / lifelong serenity (LXVIII.71–73 / LXX.19)", noteTe: "100 ఏళ్ల ఆయుస్సు / సౌభాగ్యం" },
        { val: "mid", en: "2 unbroken lines (~70 yrs) or 1 line (~40 yrs)", te: "2 అఖండ రేఖలు (~70 ఏళ్లు) / 1 రేఖ (~40 ఏళ్లు)", noteEn: "Moderate lifespan measure per Ch. LXVIII.72", noteTe: "మధ్యమ ఆయుఃప్రమాణం" },
        { val: "warn", en: "Broken, furrowed, or irregular lines", te: "ముడతలు పడిన లేదా తెగిన రేఖలు", noteEn: "Worry or fluctuating vitality (LXVIII.74)", noteTe: "మానసిక ఒత్తిడి సూచన" }
      ]
    },
    {
      id: "torsoNavel",
      labelEn: "7. Chest, Neck & Navel",
      labelTe: "7. వక్షస్సు, కంఠం & నాభి",
      opts: [
        { val: "good", en: "3-line conch neck, balanced chest & deep clockwise navel", te: "3 రేఖల శంఖ కంఠం, విశాల వక్షస్సు, దక్షిణావర్త నాభి", noteEn: "Wisdom, longevity & noble progeny (LXVIII.20–31 / LXX.7–9)", noteTe: "వివేకం, సంపద & ఉత్తమ సంతానం" },
        { val: "warn", en: "Narrow/sunken chest or counter-clockwise/shallow navel", te: "గుంట వక్షస్సు లేదా వామావర్త/లోతులేని నాభి", noteEn: "Requires perseverance against obstacles (LXVIII.22)", noteTe: "పట్టుదలతో అధిగమించాల్సిన ఆటంకాలు" }
      ]
    },
    {
      id: "solesGait",
      labelEn: "8. Soles, Voice & Gait",
      labelTe: "8. అరికాళ్లు, స్వరం & నడక",
      opts: [
        { val: "good", en: "Warm un-sweating copper soles, resonant/sweet voice, steady gait", te: "చెమట పట్టని ఎర్రని అరికాళ్లు, గంభీర/మధుర స్వరం, హంస/గజ నడక", noteEn: "Royal dignity & natural command (LXVIII.2–5, 68 / LXX.1–4)", noteTe: "రాజస నడక & శుభ వైభవం" },
        { val: "warn", en: "Cold/sweaty flat soles, harsh voice, or hurried gait", te: "చెమట పట్టే చదును అరికాళ్లు, కర్కశ స్వరం", noteEn: "Restless wandering & scattered focus (LXVIII.3)", noteTe: "సంచార స్వభావం & అస్థిరత" }
      ]
    }
  ];

  function getPalmDepictionSvg(id, mode) {
    const m = mode === "kanya" ? "kanya" : "purusa";
    const isLeft = m === "kanya";
    const handTag = isLeft
      ? bi("Left Hand (Vāma Hasta)", "ఎడమ చేయి (వామ హస్తం)")
      : bi("Right Hand (Dakṣiṇa Hasta)", "కుడి చేయి (దక్షిణ హస్తం)");
    let src = `images/dep_palm_${m}_${id}.jpg`;
    let flip = "";
    if (id === "marks") src = "images/dep_palm_marks.jpg";
    if (id === "inauspicious") {
      src = "images/dep_palm_inauspicious.jpg";
      if (!isLeft) flip = "transform:scaleX(-1);";
    }

    let overlay = "";
    if (id === "lines_main") {
      overlay = isLeft
        ? `<svg viewBox="0 0 200 180" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"><path d="M176 54 Q115 40 62 22" fill="none" stroke="#ffd97d" stroke-width="2.8" stroke-dasharray="5 3"/><path d="M50 30 Q108 52 176 82" fill="none" stroke="#ffd97d" stroke-width="2.8" stroke-dasharray="5 3"/><path d="M50 30 Q104 86 108 146" fill="none" stroke="#6ee7b7" stroke-width="2.8" stroke-dasharray="5 3"/></svg>`
        : `<svg viewBox="0 0 200 180" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"><path d="M24 54 Q85 40 138 22" fill="none" stroke="#ffd97d" stroke-width="2.8" stroke-dasharray="5 3"/><path d="M150 30 Q92 52 24 82" fill="none" stroke="#ffd97d" stroke-width="2.8" stroke-dasharray="5 3"/><path d="M150 30 Q96 86 92 146" fill="none" stroke="#6ee7b7" stroke-width="2.8" stroke-dasharray="5 3"/></svg>`;
    } else if (id === "thumb_yava") {
      overlay = isLeft
        ? `<svg viewBox="0 0 200 220" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"><ellipse cx="78" cy="56" rx="17" ry="8" transform="rotate(-24 78 56)" fill="rgba(16,185,129,0.28)" stroke="#6ee7b7" stroke-width="2.2"/><line x1="122" y1="170" x2="96" y2="128" stroke="#ffd97d" stroke-width="2.4"/><line x1="140" y1="184" x2="114" y2="142" stroke="#ffd97d" stroke-width="2.4"/></svg>`
        : `<svg viewBox="0 0 200 220" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"><ellipse cx="132" cy="64" rx="18" ry="8" transform="rotate(24 132 64)" fill="rgba(16,185,129,0.28)" stroke="#6ee7b7" stroke-width="2.2"/><line x1="82" y1="170" x2="108" y2="128" stroke="#ffd97d" stroke-width="2.4"/><line x1="64" y1="184" x2="90" y2="142" stroke="#ffd97d" stroke-width="2.4"/></svg>`;
    } else if (id === "finger_roots") {
      overlay = isLeft
        ? `<svg viewBox="0 0 240 160" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"><line x1="76" y1="62" x2="76" y2="104" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/><line x1="118" y1="56" x2="118" y2="98" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/><line x1="160" y1="62" x2="160" y2="104" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/></svg>`
        : `<svg viewBox="0 0 240 160" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"><line x1="72" y1="62" x2="72" y2="104" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/><line x1="115" y1="56" x2="115" y2="98" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/><line x1="162" y1="62" x2="162" y2="104" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/></svg>`;
    } else if (id === "nails") {
      overlay = isLeft
        ? `<svg viewBox="0 0 240 160" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"><path d="M58 48 Q70 35 82 48" fill="none" stroke="#fda4af" stroke-width="2.4"/><path d="M109 26 Q121 13 133 26" fill="none" stroke="#fda4af" stroke-width="2.4"/><path d="M150 51 Q162 38 174 51" fill="none" stroke="#fda4af" stroke-width="2.4"/></svg>`
        : `<svg viewBox="0 0 240 160" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"><path d="M50 48 Q62 35 74 48" fill="none" stroke="#fda4af" stroke-width="2.4"/><path d="M102 20 Q114 7 126 20" fill="none" stroke="#fda4af" stroke-width="2.4"/><path d="M158 46 Q170 33 182 46" fill="none" stroke="#fda4af" stroke-width="2.4"/></svg>`;
    } else if (id === "marks") {
      overlay = `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:0.45rem;background:rgba(6,8,13,0.92);border-top:1px solid rgba(245,185,66,0.28);font-size:0.7rem;text-align:left;color:#e2e8f0;">
        ${SACRED_MARKS_DETAIL.map(mk => `<div style="padding:0.25rem 0.35rem;border-radius:6px;background:rgba(245,185,66,0.06);border:1px solid rgba(245,185,66,0.16);"><strong style="color:#ffd97d;display:block;">${bi(mk.nameEn, mk.nameTe)}</strong><span style="color:#94a3b8;font-size:0.66rem;line-height:1.25;display:block;">${bi(mk.descEn, mk.descTe)}</span></div>`).join("")}
      </div>`;
    }

    return `
      <div style="margin:0.55rem 0;border-radius:10px;overflow:hidden;border:1px solid rgba(245,185,66,0.35);background:#0a0e18;">
        <div style="position:relative;max-width:260px;margin:0 auto;">
          <img src="${src}" alt="${id} (${m})" style="width:100%;max-height:220px;object-fit:contain;display:block;margin:0 auto;${flip}">
          ${id !== "marks" ? overlay : ""}
        </div>
        ${id === "marks" ? overlay : ""}
        <div style="text-align:center;font-size:0.72rem;color:#ffd97d;padding:0.2rem 0.4rem;background:rgba(6,8,13,0.75);border-top:1px solid rgba(245,185,66,0.2);">${handTag}</div>
      </div>`;
  }

  function getBodyDepictionSvg(id, mode) {
    const m = mode === "kanya" ? "kanya" : "purusa";
    const isKanya = m === "kanya";
    const src = `images/dep_body_${m}_${id}.jpg`;
    let overlay = "";
    if (id === "head_forehead") {
      overlay = isKanya
        ? `<svg viewBox="0 0 240 150" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"><path d="M96 76 Q120 62 144 76" fill="none" stroke="#ffd97d" stroke-width="2" stroke-dasharray="4 2"/></svg>`
        : `<svg viewBox="0 0 240 150" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"><path d="M96 45 Q120 40 144 45 M95 51 Q120 46 145 51 M96 57 Q120 52 144 57" fill="none" stroke="#ffd97d" stroke-width="1.8" stroke-dasharray="4 2"/></svg>`;
    } else if (id === "neck_shoulders") {
      overlay = isKanya
        ? `<svg viewBox="0 0 240 150" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"><path d="M107 28 Q120 32 133 28 M106 34 Q120 38 134 34 M105 40 Q120 44 135 40" fill="none" stroke="#38bdf8" stroke-width="1.8"/></svg>`
        : `<svg viewBox="0 0 240 150" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"><path d="M104 20 Q120 24 136 20 M103 26 Q120 30 137 26 M102 32 Q120 36 138 32" fill="none" stroke="#38bdf8" stroke-width="1.8"/></svg>`;
    } else if (id === "chest_navel") {
      overlay = isKanya
        ? `<svg viewBox="0 0 240 180" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"><circle cx="120" cy="115" r="13" fill="none" stroke="#6ee7b7" stroke-width="2" stroke-dasharray="4 3"/><path d="M120 110 A5 5 0 1 1 116 117" fill="none" stroke="#ffd97d" stroke-width="2"/></svg>`
        : `<svg viewBox="0 0 240 180" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"><circle cx="120" cy="96" r="13" fill="none" stroke="#6ee7b7" stroke-width="2" stroke-dasharray="4 3"/><path d="M120 91 A5 5 0 1 1 116 98" fill="none" stroke="#ffd97d" stroke-width="2"/></svg>`;
    }
    return `
      <div style="margin:0.55rem 0;border-radius:10px;overflow:hidden;border:1px solid rgba(56,189,248,0.35);background:#0a0e18;">
        <div style="position:relative;max-width:250px;margin:0 auto;">
          <img src="${src}" alt="${id}" style="width:100%;max-height:200px;object-fit:contain;display:block;margin:0 auto;">
          ${overlay}
        </div>
      </div>`;
  }

  function renderStructuredDetail(cur) {
    return `
      <div style="display:grid;gap:0.45rem;margin-top:0.45rem;font-size:0.81rem;line-height:1.5;">
        <div style="padding:0.4rem 0.55rem;border-radius:8px;background:rgba(56,189,248,0.08);border-left:3px solid #38bdf8;">
          <strong style="color:#7dd3fc;">${bi("How to Check", "ఎలా చూడాలి")} (${cur.verse}):</strong> ${bi(cur.checkEn, cur.checkTe)}
        </div>
        <div style="padding:0.4rem 0.55rem;border-radius:8px;background:rgba(16,185,129,0.09);border-left:3px solid #10b981;">
          <strong style="color:#6ee7b7;">✓ ${bi("Auspicious / Good Signs", "శుభ లక్షణాలు")}:</strong> ${bi(cur.goodEn, cur.goodTe)}
        </div>
        <div style="padding:0.4rem 0.55rem;border-radius:8px;background:rgba(244,63,94,0.09);border-left:3px solid #f43f5e;">
          <strong style="color:#fda4af;">✘ ${bi("Signs to Avoid", "అశుభ లక్షణాలు")}:</strong> ${bi(cur.badEn, cur.badTe)}
        </div>
      </div>`;
  }

  function initSamudrika() {
    const root = document.getElementById("samudrikaStudio");
    if (!root) return;

    root.innerHTML = `
      <div class="split-2" style="margin-bottom:1.15rem;">
        <div class="panel-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem;">
            <h4 style="color:var(--gold-bright);margin:0;">${bi("Palmistry Visualizer (Hastasāmudrika — Ch. LXVIII & LXX)", "హస్తసాముద్రిక దృశ్య దర్శిని (అధ్యా. 68 & 70)")}</h4>
            <div style="display:flex;gap:0.4rem;">
              <button type="button" class="btn-primary palm-mode-btn" data-mode="purusa" style="padding:0.32rem 0.72rem;font-size:0.78rem;">${bi("Puruṣa (Men — Right)", "పురుషులు (కుడి)")}</button>
              <button type="button" class="btn-secondary palm-mode-btn" data-mode="kanya" style="padding:0.32rem 0.72rem;font-size:0.78rem;">${bi("Kanyā (Maidens — Left)", "కన్యలు (ఎడమ)")}</button>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:minmax(240px,295px) 1fr;gap:1rem;align-items:start;">
            <div style="position:relative;width:100%;max-width:295px;margin:0 auto;border-radius:14px;overflow:hidden;border:1px solid rgba(245,185,66,0.4);box-shadow:0 10px 28px rgba(0,0,0,0.55);background:#0a0e18;">
              <img id="palmImg" src="images/palm_purusa.jpg" alt="Hastasamudrika Palm" style="width:100%;display:block;object-fit:cover;transform:scaleX(-1);">
              <div id="palmHotspots" style="position:absolute;inset:0;">
                <button type="button" class="palm-pin" data-zid="nails" title="Nails &amp; Fingers" style="position:absolute;left:50%;top:15%;transform:translate(-50%,-50%);width:22px;height:22px;border-radius:50%;border:2px solid #ffd97d;background:rgba(10,14,24,0.72);color:#ffd97d;font-size:10px;font-weight:800;cursor:pointer;">1</button>
                <button type="button" class="palm-pin" data-zid="finger_roots" title="Finger-Root Lines" style="position:absolute;left:48%;top:42%;transform:translate(-50%,-50%);width:22px;height:22px;border-radius:50%;border:2px solid #38bdf8;background:rgba(10,14,24,0.72);color:#38bdf8;font-size:10px;font-weight:800;cursor:pointer;">2</button>
                <button type="button" class="palm-pin" data-zid="lines_main" title="Karatale Rekhah" style="position:absolute;left:46%;top:57%;transform:translate(-50%,-50%);width:22px;height:22px;border-radius:50%;border:2px solid #ffd97d;background:rgba(10,14,24,0.72);color:#ffd97d;font-size:10px;font-weight:800;cursor:pointer;">3</button>
                <button type="button" id="palmThumbPin" class="palm-pin" data-zid="thumb_yava" title="Thumb &amp; Yava" style="position:absolute;left:78%;top:56%;transform:translate(-50%,-50%);width:22px;height:22px;border-radius:50%;border:2px solid #10b981;background:rgba(10,14,24,0.72);color:#6ee7b7;font-size:10px;font-weight:800;cursor:pointer;">4</button>
                <button type="button" class="palm-pin" data-zid="marks" title="Sacred Marks" style="position:absolute;left:45%;top:72%;transform:translate(-50%,-50%);width:22px;height:22px;border-radius:50%;border:2px solid #c084fc;background:rgba(10,14,24,0.72);color:#e9d5ff;font-size:10px;font-weight:800;cursor:pointer;">5</button>
                <button type="button" class="palm-pin" data-zid="surface" title="Palm Surface" style="position:absolute;left:62%;top:82%;transform:translate(-50%,-50%);width:22px;height:22px;border-radius:50%;border:2px solid #fda4af;background:rgba(10,14,24,0.72);color:#fda4af;font-size:10px;font-weight:800;cursor:pointer;">6</button>
              </div>
              <div id="palmHandLabel" style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);background:rgba(6,8,13,0.85);border:1px solid rgba(245,185,66,0.45);padding:0.2rem 0.65rem;border-radius:999px;font-size:0.74rem;color:#ffd97d;white-space:nowrap;"></div>
            </div>
            <div>
              <div id="palmBtns" style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.7rem;"></div>
              <div id="palmDetail" class="shloka-box" style="margin:0;"></div>
            </div>
          </div>
        </div>

        <div class="panel-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem;">
            <h4 style="color:var(--cyan-bright);margin:0;">${bi("Sāmudrika Lakṣaṇas: Body Build & Forehead (Ch. LXVIII & LXX)", "సాముద్రిక శరీర నిర్మాణం & లలాట లక్షణాలు")}</h4>
            <div style="display:flex;gap:0.4rem;">
              <button type="button" class="btn-primary body-mode-btn" data-mode="purusa" style="padding:0.32rem 0.72rem;font-size:0.78rem;">${bi("Puruṣa (Men)", "పురుషులు")}</button>
              <button type="button" class="btn-secondary body-mode-btn" data-mode="kanya" style="padding:0.32rem 0.72rem;font-size:0.78rem;">${bi("Kanyā (Maidens)", "కన్యలు")}</button>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:minmax(200px,245px) 1fr;gap:1rem;align-items:start;">
            <div style="position:relative;width:100%;max-width:245px;margin:0 auto;border-radius:14px;overflow:hidden;border:1px solid rgba(56,189,248,0.4);box-shadow:0 10px 28px rgba(0,0,0,0.55);background:#0a0e18;">
              <img id="bodyImg" src="images/body_purusa.jpg" alt="Samudrika Laksana Figure" style="width:100%;display:block;object-fit:cover;">
              <div id="bodyHotspots" style="position:absolute;inset:0;">
                <button type="button" class="body-pin" data-zid="head_forehead" title="Head &amp; Forehead" style="position:absolute;left:50%;top:11%;transform:translate(-50%,-50%);width:22px;height:22px;border-radius:50%;border:2px solid #ffd97d;background:rgba(10,14,24,0.74);color:#ffd97d;font-size:10px;font-weight:800;cursor:pointer;">1</button>
                <button type="button" class="body-pin" data-zid="face_eyes_voice" title="Eyes &amp; Face" style="position:absolute;left:50%;top:17%;transform:translate(-50%,-50%);width:22px;height:22px;border-radius:50%;border:2px solid #38bdf8;background:rgba(10,14,24,0.74);color:#38bdf8;font-size:10px;font-weight:800;cursor:pointer;">2</button>
                <button type="button" class="body-pin" data-zid="neck_shoulders" title="Neck &amp; Arms" style="position:absolute;left:34%;top:27%;transform:translate(-50%,-50%);width:22px;height:22px;border-radius:50%;border:2px solid #38bdf8;background:rgba(10,14,24,0.74);color:#38bdf8;font-size:10px;font-weight:800;cursor:pointer;">3</button>
                <button type="button" class="body-pin" data-zid="chest_navel" title="Chest &amp; Navel" style="position:absolute;left:50%;top:39%;transform:translate(-50%,-50%);width:22px;height:22px;border-radius:50%;border:2px solid #10b981;background:rgba(10,14,24,0.74);color:#6ee7b7;font-size:10px;font-weight:800;cursor:pointer;">4</button>
                <button type="button" class="body-pin" data-zid="thighs_shanks" title="Thighs &amp; Shanks" style="position:absolute;left:50%;top:66%;transform:translate(-50%,-50%);width:22px;height:22px;border-radius:50%;border:2px solid #c084fc;background:rgba(10,14,24,0.74);color:#e9d5ff;font-size:10px;font-weight:800;cursor:pointer;">5</button>
                <button type="button" class="body-pin" data-zid="feet_soles" title="Feet &amp; Soles" style="position:absolute;left:50%;top:90%;transform:translate(-50%,-50%);width:22px;height:22px;border-radius:50%;border:2px solid #fda4af;background:rgba(10,14,24,0.74);color:#fda4af;font-size:10px;font-weight:800;cursor:pointer;">6</button>
              </div>
            </div>
            <div>
              <div id="bodyBtns" style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.7rem;"></div>
              <div id="bodyDetail" class="shloka-box" style="margin:0;"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="panel-box" style="margin-bottom:1.15rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.5rem;">
          <h4 style="color:var(--gold-bright);margin:0;">${bi("Interactive Hand & Body-Build Self-Reader (Ch. LXVIII & LXX)", "స్వీయ హస్త-శరీర లక్షణ పరీక్ష (అధ్యా. 68 & 70)")}</h4>
          <span class="ch-badge">${bi("Puruṣa: Right Hand • Kanyā: Left Hand", "పురుషులు: కుడి • కన్యలు: ఎడమ")}</span>
        </div>
        <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:0.75rem;">${bi("Select what you observe on the hand and body build below to see Varāhamihira's exact book interpretation.", "మీరు గమనించిన హస్త మరియు శరీర లక్షణాలను ఎంచుకొని గ్రంథ ఫలితాన్ని చూడండి.")}</p>
        <div class="control-grid" id="samudrikaCheckGrid">
          ${SELF_CHECK_TRAITS.map(tr => `
            <div class="field-group">
              <label>${bi(tr.labelEn, tr.labelTe)}</label>
              <select class="samudrika-check-sel" data-tid="${tr.id}">
                ${tr.opts.map((o, oi) => `<option value="${oi}">${o.en}</option>`).join("")}
              </select>
            </div>
          `).join("")}
        </div>
        <div id="samudrikaCheckResult" class="shloka-box" style="margin:0.5rem 0 0;"></div>
      </div>

      <div class="panel-box" style="margin-bottom:1.15rem;">
        <h4 style="color:var(--gold-bright);margin-bottom:0.5rem;">${bi("7 Classical Proportional Groups & Height Triad (Ch. LXVIII.1–7, 83–88)", "సప్త విధ శరీర నిష్పత్తులు & ఎత్తు ప్రమాణాలు (అధ్యా. 68)")}</h4>
        <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:0.65rem;">${bi("Canonical Heights: 108 aṅgulas (Best / Royal), 96 aṅgulas (Medium), 84 aṅgulas (Lowest standard). Three unbroken forehead lines signify a 100-year lifespan.", "ప్రమాణిక ఎత్తులు: 108 అంగుళాలు (ఉత్తమం), 96 అంగుళాలు (మధ్యమం), 84 అంగుళాలు (అధమం). నుదుటిపై 3 అఖండ రేఖలు = 100 ఏళ్ల ఆయుస్సు.")}</p>
        <div class="cards-grid">
          ${PROPORTIONS_7.map(p => `<div class="info-card" style="padding:0.6rem 0.85rem;"><strong style="color:var(--gold-bright);">${bi(p[0], p[1])}</strong><div style="font-size:0.81rem;color:var(--text-muted);margin-top:0.2rem;">${p[2]}</div></div>`).join("")}
        </div>
      </div>

      <div class="panel-box">
        <h4 style="color:var(--cyan-bright);margin-bottom:0.5rem;">${bi("Additional Canonical Sāmudrika Details (Teeth, Hair, Lustre & Fragrance — Ch. LXVIII & LXXIV)", "అదనపు సాముద్రిక లక్షణాలు (దంతాలు, రోమాలు, ఛాయలు, గంధం)")}</h4>
        <div class="cards-grid">
          ${EXTRA_SAMUDRIKA.map(e => `<div class="info-card" style="padding:0.65rem 0.85rem;"><strong style="color:var(--gold-bright);">${bi(e.titleEn, e.titleTe)}</strong><div style="font-size:0.81rem;color:var(--text-muted);margin-top:0.25rem;line-height:1.5;">${bi(e.en, e.te)}</div></div>`).join("")}
        </div>
      </div>
    `;

    let palmMode = "purusa";
    let palmZoneId = "surface";
    const pImg = document.getElementById("palmImg");
    const pThumb = document.getElementById("palmThumbPin");
    const pLbl = document.getElementById("palmHandLabel");
    const pBtnsBox = document.getElementById("palmBtns");
    const pDet = document.getElementById("palmDetail");
    const PALM_PIN_POS = {
      purusa: {
        nails: ["48%", "10%"],
        finger_roots: ["48%", "38%"],
        lines_main: ["47%", "51%"],
        thumb_yava: ["82%", "50%"],
        marks: ["45%", "55%"],
        surface: ["50%", "68%"]
      },
      kanya: {
        nails: ["51%", "11%"],
        finger_roots: ["52%", "41%"],
        lines_main: ["52%", "53%"],
        thumb_yava: ["20%", "47%"],
        marks: ["51%", "56%"],
        surface: ["49%", "69%"]
      }
    };
    function renderPalm() {
      const list = PALM_ZONES[palmMode];
      const cur = list.find(x => x.id === palmZoneId) || list[0];
      pImg.src = palmMode === "kanya" ? "images/palm_kanya.jpg" : "images/palm_purusa.jpg";
      const posMap = PALM_PIN_POS[palmMode];
      if (pLbl) pLbl.innerHTML = palmMode === "kanya"
        ? bi("Left Hand (Vāma Hasta)", "ఎడమ చేయి (వామ హస్తం)")
        : bi("Right Hand (Dakṣiṇa Hasta)", "కుడి చేయి (దక్షిణ హస్తం)");
      root.querySelectorAll(".palm-pin").forEach(pin => {
        const xy = posMap[pin.dataset.zid];
        if (xy) { pin.style.left = xy[0]; pin.style.top = xy[1]; }
        pin.style.boxShadow = pin.dataset.zid === cur.id ? "0 0 0 4px rgba(245,185,66,0.45)" : "none";
      });
      pBtnsBox.innerHTML = list.map(z => `<button type="button" class="${z.id === cur.id ? "btn-primary" : "btn-secondary"}" data-zid="${z.id}" style="padding:0.32rem 0.62rem;font-size:0.75rem;border-radius:8px;">${bi(z.labelEn, z.labelTe)}</button>`).join("");
      pDet.innerHTML = `<strong style="color:var(--gold-bright);">${bi(cur.labelEn, cur.labelTe)}</strong>${getPalmDepictionSvg(cur.id, palmMode)}${renderStructuredDetail(cur)}`;
      pBtnsBox.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { palmZoneId = b.dataset.zid; renderPalm(); }));
    }
    root.querySelectorAll(".palm-mode-btn").forEach(b => b.addEventListener("click", () => {
      root.querySelectorAll(".palm-mode-btn").forEach(x => { x.classList.remove("btn-primary"); x.classList.add("btn-secondary"); });
      b.classList.remove("btn-secondary"); b.classList.add("btn-primary");
      palmMode = b.dataset.mode;
      renderPalm();
    }));
    root.querySelectorAll(".palm-pin").forEach(el => el.addEventListener("click", () => {
      palmZoneId = el.dataset.zid;
      renderPalm();
    }));
    renderPalm();

    let bodyMode = "purusa";
    let bodyZoneId = "head_forehead";
    const bImg = document.getElementById("bodyImg");
    const bBtnsBox = document.getElementById("bodyBtns");
    const bDet = document.getElementById("bodyDetail");
    const BODY_PIN_POS = {
      purusa: {
        head_forehead: ["50%", "9%"],
        face_eyes_voice: ["50%", "13.5%"],
        neck_shoulders: ["41%", "23%"],
        chest_navel: ["50%", "39%"],
        thighs_shanks: ["50%", "65%"],
        feet_soles: ["50%", "92%"]
      },
      kanya: {
        head_forehead: ["50%", "12%"],
        face_eyes_voice: ["50%", "16%"],
        neck_shoulders: ["43%", "23%"],
        chest_navel: ["50%", "41%"],
        thighs_shanks: ["50%", "68%"],
        feet_soles: ["50%", "91%"]
      }
    };
    function renderBody() {
      const list = BODY_ZONES[bodyMode];
      const cur = list.find(x => x.id === bodyZoneId) || list[0];
      bImg.src = bodyMode === "kanya" ? "images/body_kanya.jpg" : "images/body_purusa.jpg";
      const posMap = BODY_PIN_POS[bodyMode];
      root.querySelectorAll(".body-pin").forEach(pin => {
        const xy = posMap[pin.dataset.zid];
        if (xy) { pin.style.left = xy[0]; pin.style.top = xy[1]; }
        pin.style.boxShadow = pin.dataset.zid === cur.id ? "0 0 0 4px rgba(56,189,248,0.45)" : "none";
      });
      bBtnsBox.innerHTML = list.map(z => `<button type="button" class="${z.id === cur.id ? "btn-primary" : "btn-secondary"}" data-zid="${z.id}" style="padding:0.32rem 0.62rem;font-size:0.75rem;border-radius:8px;">${bi(z.labelEn, z.labelTe)}</button>`).join("");
      bDet.innerHTML = `<strong style="color:var(--cyan-bright);">${bi(cur.labelEn, cur.labelTe)}</strong>${getBodyDepictionSvg(cur.id, bodyMode)}${renderStructuredDetail(cur)}`;
      bBtnsBox.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { bodyZoneId = b.dataset.zid; renderBody(); }));
    }
    root.querySelectorAll(".body-mode-btn").forEach(b => b.addEventListener("click", () => {
      root.querySelectorAll(".body-mode-btn").forEach(x => { x.classList.remove("btn-primary"); x.classList.add("btn-secondary"); });
      b.classList.remove("btn-secondary"); b.classList.add("btn-primary");
      bodyMode = b.dataset.mode;
      renderBody();
    }));
    root.querySelectorAll(".body-pin").forEach(el => el.addEventListener("click", () => {
      bodyZoneId = el.dataset.zid;
      renderBody();
    }));
    renderBody();

    const checkSels = root.querySelectorAll(".samudrika-check-sel");
    const checkOut = document.getElementById("samudrikaCheckResult");
    function renderSelfCheck() {
      let goodCount = 0;
      const items = [];
      checkSels.forEach(sel => {
        const tr = SELF_CHECK_TRAITS.find(t => t.id === sel.dataset.tid);
        const opt = tr.opts[Number(sel.value)] || tr.opts[0];
        if (opt.val === "good") goodCount++;
        const badge = opt.val === "good"
          ? `<span style="color:#6ee7b7;font-weight:700;">✓</span>`
          : (opt.val === "mid" ? `<span style="color:#ffd97d;font-weight:700;">•</span>` : `<span style="color:#fda4af;font-weight:700;">✘</span>`);
        items.push(`<div style="font-size:0.8rem;padding:0.22rem 0;">${badge} <strong>${bi(tr.labelEn, tr.labelTe)}:</strong> ${bi(opt.noteEn, opt.noteTe)}</div>`);
      });
      const summaryEn = goodCount >= 6
        ? "Strong Śubha-Lakṣaṇa Profile: Majority of hand and body-build signs align with Varāhamihira's auspicious standards of vitality, character, and steady fortune."
        : (goodCount >= 3
          ? "Mixed Sāmudrika Profile: Auspicious strengths paired with specific traits where steady discipline and effort balance the outcome."
          : "Challenging Lakṣaṇa Profile: Several signs point to struggle or resource leakage — Varāhamihira notes in Ch. LXXIV that righteous conduct and honoring women elevate fortune above outward marks.");
      const summaryTe = goodCount >= 6
        ? "ఉత్తమ శుభలక్షణ యోగం: హస్త మరియు శరీర నిర్మాణంలో అధిక భాగం వరాహమిహిరుడు చెప్పిన శుభ ప్రమాణాలకు అనుగుణంగా ఉన్నాయి."
        : (goodCount >= 3
          ? "మిశ్రమ సాముద్రిక ఫలితం: శుభ బలాలు ఉన్నప్పటికీ కొన్ని అంశాల్లో క్రమశిక్షణ మరియు కృషి అవసరం."
          : "ప్రయాస సూచక ఫలితం: సదాచారం మరియు స్త్రీ గౌరవం బాహ్య చిహ్నాల కంటే మిన్న అని వరాహమిహిరుడు అధ్యాయం 74లో బోధించాడు.");
      checkOut.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.45rem;">
          <strong style="color:var(--gold-bright);">${bi("Book-Based Sāmudrika Reading", "గ్రంథ ఆధారిత సాముద్రిక ఫలితం")}</strong>
          <span class="tag-badge">${goodCount} / ${SELF_CHECK_TRAITS.length} ${bi("Auspicious Signs", "శుభ లక్షణాలు")}</span>
        </div>
        <p style="font-size:0.83rem;color:var(--text-main);margin-bottom:0.5rem;">${bi(summaryEn, summaryTe)}</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:0.25rem 0.9rem;">${items.join("")}</div>
      `;
    }
    checkSels.forEach(s => s.addEventListener("change", renderSelfCheck));
    renderSelfCheck();
  }

  document.addEventListener("DOMContentLoaded", initSamudrika);
})();
