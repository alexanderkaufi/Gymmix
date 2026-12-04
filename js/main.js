(() => {
  const root = document.documentElement;
  root.classList.add("has-js");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const compactHero = window.matchMedia("(max-width: 767px)");

  const STORE_URLS = {
    de: "https://apps.apple.com/de/app/gymmix-workoutplan-gym-log/id6746069110",
    en: "https://apps.apple.com/app/gymmix-workoutplan-gym-log/id6746069110"
  };

  const libraryContent = {
    de: {
      machines: {
        kicker: "Kategorie 1 von 4",
        title: "Geräteübungen",
        copy: "Geführte Bewegungen für Studio-Training – sauber geordnet nach Muskelgruppe mit klaren Schrittweiten am Gewicht.",
        tags: ["Beinpresse & Hackenschmidt", "Latzug & Rudern", "Brust- & Schulterpresse"]
      },
      weights: {
        kicker: "Kategorie 2 von 4",
        title: "Freie Gewichte",
        copy: "Übungen mit Kurz- und Langhantel – vom Aufbau einzelner Muskelgruppen bis zu Grundübungen.",
        tags: ["Langhantel-Curls", "Trizeps-Kickback", "Bankdrücken & Kniebeugen"]
      },
      bodyweight: {
        kicker: "Kategorie 3 von 4",
        title: "Körpergewicht",
        copy: "Übungen ohne Geräte für zu Hause, unterwegs oder als Ergänzung zu deinem Studio-Plan.",
        tags: ["Liegestütze & Dips", "Klimmzüge", "Ausfallschritte & Planks"]
      },
      warmup: {
        kicker: "Kategorie 4 von 4",
        title: "Aufwärmübungen",
        copy: "Eigener Ablauf zum Einstieg in die Einheit – damit dein Körper vorbereitet ist, bevor die Arbeitssätze starten.",
        tags: ["Stationäres Fahrrad", "Mobilität", "Leichte Aktivierung"]
      }
    },
    en: {
      machines: {
        kicker: "Category 1 of 4",
        title: "Machine exercises",
        copy: "Guided movements for gym sessions – organized by muscle group with clean weight increments.",
        tags: ["Leg press & hack squat", "Lat pulldown & rows", "Chest & shoulder press"]
      },
      weights: {
        kicker: "Category 2 of 4",
        title: "Free weights",
        copy: "Dumbbell and barbell exercises – from targeted isolation work to compound lifts.",
        tags: ["Barbell curls", "Triceps kickbacks", "Bench press & squats"]
      },
      bodyweight: {
        kicker: "Category 3 of 4",
        title: "Bodyweight",
        copy: "Equipment-free movements for home workouts, travel, or as part of your gym routine.",
        tags: ["Push-ups & dips", "Pull-ups", "Lunges & planks"]
      },
      warmup: {
        kicker: "Category 4 of 4",
        title: "Warm-up exercises",
        copy: "Dedicated warm-up flow to start your workout – get ready before your working sets begin.",
        tags: ["Stationary bike", "Mobility", "Light activation"]
      }
    }
  };

  const slideCaptions = {
    de: [
      { title: "Fokus. Beständigkeit. Erfolg.", sub: "Krafttraining im Studio & zu Hause" },
      { title: "01 · Planen", sub: "Workouts nach Zielmuskel zusammenstellen" },
      { title: "02 · Auswählen", sub: "Geräte, Freihanteln, Körpergewicht & Eigene" },
      { title: "03 · Erfassen", sub: "Gewicht, Wdh. & 1–5 Sterne Ausführungsqualität" },
      { title: "04 · Auswerten", sub: "Dauer, Volumen, Maximallasten & Maße" }
    ],
    en: [
      { title: "Focus. Consistency. Progress.", sub: "Strength training at the gym or at home" },
      { title: "01 · Plan", sub: "Build workouts by target muscle" },
      { title: "02 · Choose", sub: "Machines, free weights, bodyweight & custom" },
      { title: "03 · Log", sub: "Weight, reps & 1–5 star set quality" },
      { title: "04 · Analyze", sub: "Duration, volume, max loads & body metrics" }
    ]
  };

  const lightboxTitles = {
    de: {
      c1: "01 · Trainingsplan zusammenstellen",
      c2: "02 · Übungsdatenbank & eigene Übungen",
      c3: "03 · Satz-Erfassung mit Qualitätsbewertung",
      c4: "04 · Trainingsstatistik & Körperdaten"
    },
    en: {
      c1: "01 · Build your workout plan",
      c2: "02 · Exercise library & custom moves",
      c3: "03 · Set logging with execution quality",
      c4: "04 · Training statistics & body metrics"
    }
  };

  const translations = {
    de: {
      title: "GymMix – Krafttraining mit Plan. Jede Steigerung im Blick.",
      description: "Krafttraining mit Plan: Wähle Übungen nach Zielmuskel, halte Gewicht, Wiederholungen und Satzqualität fest und behalte Volumen, Maximallasten und Körpermaße im Blick.",
      skip: "Zum Inhalt springen",
      "brand.aria": "GymMix Startseite",
      "nav.label": "Hauptnavigation",
      "nav.features": "Funktionen",
      "nav.progress": "Fortschritt",
      "nav.faq": "FAQ",
      "nav.manual": "Handbuch",
      "lang.label": "Sprache",
      "nav.storePrefix": "Im ",
      "nav.storeLabel": "App Store",
      "nav.drawerCta": "Im App Store ↗",
      "nav.open": "Menü öffnen",
      "nav.close": "Menü schließen",

      "hero.eyebrow": "iPhone & Apple Watch · Krafttraining & Muskelaufbau",
      "hero.mobileEyebrow": "Für iPhone und Apple Watch",
      "hero.focus": "Fokus.",
      "hero.consistency": "Beständigkeit.",
      "hero.success": "Erfolg.",
      "hero.title1": "Krafttraining mit Plan.",
      "hero.title2": "Jede Steigerung im Blick.",
      "hero.lead": "Wähle Übungen nach Körperteil und Zielmuskel, halte Gewicht, Wiederholungen und Satzqualität fest und verfolge dein Gesamtvolumen – im Studio oder zu Hause.",
      "hero.mobileLead": "Plane deine Übungen, halte Gewichte und Wiederholungen fest und sieh, wie du stärker wirst.",
      "hero.previewLabel": "So sieht GymMix aus",
      "hero.previewText": "Wähle die Übungen für deinen nächsten Trainingstag aus.",
      "hero.cta": "GymMix im App Store",
      "hero.secondary": "Funktionen entdecken",
      "hero.meta1": "iPhone & Apple Watch",
      "hero.meta2": "Offline-First · Ohne Account",
      "hero.meta3": "37 Sprachen",

      "slideshow.aria": "GymMix App-Vorschau",
      "slideshow.prev": "Vorherige Ansicht",
      "slideshow.next": "Nächste Ansicht",
      "slideshow.dotsAria": "Ansicht wählen",
      "slideshow.studio": "Studio-Ansicht",
      "slideshow.plan": "Trainingsplan",
      "slideshow.library": "Übungsdatenbank",
      "slideshow.set": "Satz-Erfassung",
      "slideshow.stats": "Statistik",
      "slideshow.pause": "Diashow pausieren",
      "slideshow.play": "Diashow abspielen",

      "alt.studio": "Ein Sportler schaut im Fitnessstudio auf GymMix auf seinem iPhone",
      "alt.studioUse": "Ein Sportler nutzt GymMix auf dem iPhone im Fitnessstudio",
      "alt.plan": "Trainingsplan mit zusammengestellten Übungen und der Schaltfläche Übung hinzufügen in GymMix",
      "alt.exercise": "Übung Langhantel-Curls in der GymMix-Übungsdatenbank",
      "alt.set": "Satzansicht mit Gewicht, Wiederholungen und Qualitätsbewertung",
      "alt.stats": "Diagramm aus der GymMix-Trainingsstatistik mit Trainingsverlauf, Gewichtskennzahlen und Körperdaten",
      "alt.qr": "QR-Code zum GymMix App-Store-Eintrag",

      "features.eyebrow": "So trainierst du mit GymMix",
      "features.title": "Von der Planung bis zum letzten Satz.",
      "features.subtitle": "Für Einsteiger und Fortgeschrittene: Plane deine Einheiten, protokolliere jeden Satz und prüfe deine Ausführung.",

      "c1.cat": "Planen",
      "c1.badge": "Schritt 1",
      "c1.title": "Einheit zusammenstellen",
      "c1.desc": "Erstelle eigene Trainings, wähle Körperteil und Zielmuskel und stelle genau die Übungen für deinen Plan zusammen.",
      "c1.f1t": "Körperteil & Muskel",
      "c1.f1d": "Gezielt auswählen",
      "c1.f2t": "Eigene Pläne",
      "c1.f2d": "Studio & zu Hause",
      "c1.zoomAria": "Trainingsplan-Screenshot vergrößern",

      "c2.cat": "Auswählen",
      "c2.badge": "Schritt 2",
      "c2.title": "Passende Übung finden",
      "c2.desc": "Wähle aus Geräteübungen, freien Gewichten, Körpergewicht und Aufwärmübungen – oder lege eigene Übungen an.",
      "c2.f1t": "4 Kategorien",
      "c2.f1d": "Inklusive Aufwärmen",
      "c2.f2t": "Eigene Übungen",
      "c2.f2d": "Frei benennen & nutzen",
      "c2.zoomAria": "Übungsdatenbank-Screenshot vergrößern",

      "c3.cat": "Erfassen",
      "c3.badge": "Schritt 3",
      "c3.title": "Satz für Satz festhalten",
      "c3.desc": "Lege Wiederholungen fest, passe Gewichte direkt oder per Schrittweite an und bewerte deine Ausführung mit 1 bis 5 Sternen.",
      "c3.f1t": "Schnelle Eingabe",
      "c3.f1d": "Direkt oder per Schrittweite",
      "c3.f2t": "1–5 Sterne",
      "c3.f2d": "Ausführungsqualität",
      "c3.zoomAria": "Satzansicht-Screenshot vergrößern",

      "lib.cat": "Übungsbibliothek",
      "lib.badge": "4 Bereiche + Eigene",
      "lib.title": "Strukturiert nach Körperteil und Zielmuskel",
      "lib.desc": "Ob am Gerät, mit freien Gewichten oder ohne Equipment – wähle erst Körperteil (z. B. Arme, Rücken, Beine) und Zielmuskel oder ergänze eigene Übungen.",
      "lib.tabsAria": "Übungskategorien",
      "lib.t1": "Geräte",
      "lib.t2": "Freie Gewichte",
      "lib.t3": "Körpergewicht",
      "lib.t4": "Aufwärmen",

      "c4.cat": "Auswertung",
      "c4.badge": "Verlauf",
      "c4.title": "Dein Fortschritt in klaren Zahlen.",
      "c4.desc": "GymMix speichert deine Trainingshistorie und zeigt Trainingsdauer, Gesamtvolumen und Maximallasten – ergänzt durch Körpergewicht, Umfangsmessungen und BMI.",
      "c4.f1t": "Trainingsarchiv",
      "c4.f1d": "Dauer & Einheiten",
      "c4.f2t": "Gesamtvolumen",
      "c4.f2d": "Bewegte Last",
      "c4.f3t": "Maximallasten",
      "c4.f3d": "Persönliche Bestwerte",
      "c4.f4t": "Körpermaße & BMI",
      "c4.f4d": "Umfänge & Gewicht",
      "c4.zoomAria": "Statistik-Screenshot vergrößern",
      "c4.caption": "Trainingsverläufe und Kennzahlen in GymMix",

      "c5.cat": "iPhone & Watch · Fitness",
      "c5.badge": "App Store",
      "c5.title": "Ruhig trainieren. Ohne Ablenkung.",
      "c5.desc": "Schlanke Bedienung für den Satz zwischendurch: Ob am Gerät im Studio oder mit Kurzhanteln daheim – komplett offline und ohne Account-Zwang.",
      "c5.f1t": "iPhone & Watch",
      "c5.f1d": "Am Handgelenk loggen",
      "c5.f2t": "Offline-First",
      "c5.f2d": "Ohne Account im Studio",
      "c5.f3t": "37 Sprachen",
      "c5.f3d": "Weltweit lokalisiert",
      "c5.link": "Handbuch öffnen",

      "hl.eyebrow": "Auf einen Blick",
      "hl.title": "Gemacht für fokussiertes Training.",
      "hl.s1t": "Apple Watch am Handgelenk",
      "hl.s1d": "Plane am iPhone und logge deine Sätze direkt am Handgelenk – so bleibt das Handy zwischen den Übungen in der Tasche.",
      "hl.s2t": "Saubere Ausführung",
      "hl.s2d": "Bewerte jeden Satz subjektiv mit 1 bis 5 Sternen. So siehst du nicht nur höhere Gewichte, sondern auch, wann die Technik wirklich sitzt.",
      "hl.s3t": "Offline-First & ohne Account",
      "hl.s3d": "Keine Registrierung, kein Empfangsproblem im Keller-Studio – deine Trainingsdaten stehen sofort lokal bereit, in 37 Sprachen.",
      "hl.s4t": "Ausführliches Handbuch",
      "hl.s4d": "Alle Funktionen, Schrittweiten und Auswertungen sind im Online-Handbuch Schritt für Schritt erklärt.",
      "hl.s4cta": "Zum Handbuch",

      "faq.eyebrow": "Gut zu wissen",
      "faq.title": "Häufige Fragen",
      "faq.subtitle": "Das Wichtigste zu GymMix, Geräten, Preisen und Datenschutz.",
      "faq.q1": "Was kostet GymMix?",
      "faq.a1": "Der Download von GymMix ist kostenlos. Für erweiterte Funktionen gibt es optionale In-App-Angebote beziehungsweise ein Abonnement. Da sich Preise je nach Land, Währung und Zeitraum unterscheiden können, wird dir der aktuell gültige Preis immer direkt vor dem Kauf im App Store angezeigt.",
      "faq.a1Link": "Preise im App Store ansehen",
      "faq.q2": "Auf welchen Geräten läuft GymMix?",
      "faq.a2": "GymMix ist für iPhone und Apple Watch verfügbar. Auf der Apple Watch kannst du Sätze und Einheiten direkt am Handgelenk loggen. Die jeweils erforderliche Betriebssystemversion findest du im App Store.",
      "faq.q3": "Brauche ich einen Account oder Internet im Studio?",
      "faq.a3": "Nein. GymMix ist Offline-First aufgebaut – du kannst deine Trainings, Übungen und Sätze direkt im Studio ohne Account und ohne aktive Internetverbindung dokumentieren.",
      "faq.q4": "In welchen Sprachen ist GymMix verfügbar?",
      "faq.a4": "GymMix ist weltweit in 37 Sprachen lokalisiert und richtet sich automatisch nach der Systemsprache deines Geräts.",
      "faq.q5": "Gibt es GymMix für Android?",
      "faq.a5": "GymMix ist derzeit für iPhone und Apple Watch erhältlich. Eine Android-Version wird aktuell nicht angeboten.",
      "faq.q6": "Welche Trainingswerte kann ich festhalten?",
      "faq.a6": "Du kannst unter anderem Trainingseinheiten, Übungen nach Körperteil und Zielmuskel, Sätze, Gewicht, Wiederholungen, Ausführungsqualität (1–5 Sterne), Trainingsdauer, Gesamtvolumen, Maximallasten sowie Körpergewicht, Umfangsmessungen und BMI dokumentieren.",
      "faq.q7": "Wo finde ich Informationen zum Datenschutz?",
      "faq.a7pre": "Die",
      "faq.a7link": "Datenschutzerklärung von Bento Software",
      "faq.a7post": "beschreibt den Umgang mit Daten und die eingesetzten Dienste.",

      "cta.eyebrow": "Fokus. Beständigkeit. Erfolg.",
      "cta.title1": "Plane dein Training.",
      "cta.title2": "Sieh deinen Fortschritt.",
      "cta.text": "Lege deinen Plan an, halte Gewicht, Wiederholungen und Technikbewertung fest und verfolge deine Steigerungen – Einheit für Einheit.",
      "cta.btn1": "GymMix im App Store",
      "cta.btn2": "Handbuch ansehen",
      "cta.qrAria": "GymMix im App Store öffnen",
      "cta.qrLabel": "Mit dem iPhone scannen",
      "lightbox.close": "Vorschau schließen",

      "footer.backTopAria": "GymMix – Zurück nach oben",
      "footer.tagline": "Fokus. Beständigkeit. Erfolg.",
      "footer.navAria": "Footer-Navigation",
      "footer.legalAria": "Rechtliche Hinweise",
      "footer.privacy": "Datenschutz",
      "footer.terms": "Nutzungsbedingungen",
      "footer.contact": "Kontakt & Support",
      "footer.top": "Nach oben"
    },
    en: {
      title: "GymMix – Structured Strength Training. Track Every Gain.",
      description: "Plan workouts by muscle group, log weights, reps, and set quality, and track total volume, max loads, and body metrics – offline-first at the gym or at home.",
      skip: "Skip to content",
      "brand.aria": "GymMix Home",
      "nav.label": "Primary navigation",
      "nav.features": "Features",
      "nav.progress": "Progress",
      "nav.faq": "FAQ",
      "nav.manual": "Manual",
      "lang.label": "Language",
      "nav.storePrefix": "",
      "nav.storeLabel": "App Store",
      "nav.drawerCta": "Get on App Store ↗",
      "nav.open": "Open menu",
      "nav.close": "Close menu",

      "hero.eyebrow": "iPhone & Apple Watch · Strength & Hypertrophy",
      "hero.mobileEyebrow": "For iPhone and Apple Watch",
      "hero.focus": "Focus.",
      "hero.consistency": "Consistency.",
      "hero.success": "Progress.",
      "hero.title1": "Structured strength training.",
      "hero.title2": "Every gain in view.",
      "hero.lead": "Choose exercises by body part and target muscle, log weight, reps, and set quality, and track your total volume – at the gym or at home.",
      "hero.mobileLead": "Plan your exercises, log your weights and reps, and see how you get stronger.",
      "hero.previewLabel": "See GymMix in action",
      "hero.previewText": "Pick the exercises for your next workout.",
      "hero.cta": "GymMix on the App Store",
      "hero.secondary": "Explore features",
      "hero.meta1": "iPhone & Apple Watch",
      "hero.meta2": "Offline-First · No Account",
      "hero.meta3": "37 Languages",

      "slideshow.aria": "GymMix App Preview",
      "slideshow.prev": "Previous view",
      "slideshow.next": "Next view",
      "slideshow.dotsAria": "Choose view",
      "slideshow.studio": "Gym view",
      "slideshow.plan": "Training plan",
      "slideshow.library": "Exercise library",
      "slideshow.set": "Set logging",
      "slideshow.stats": "Statistics",
      "slideshow.pause": "Pause slideshow",
      "slideshow.play": "Play slideshow",

      "alt.studio": "An athlete looking at GymMix on his iPhone at the gym",
      "alt.studioUse": "An athlete using GymMix on iPhone at the gym",
      "alt.plan": "Workout plan view with selected exercises in GymMix",
      "alt.exercise": "Barbell curls exercise inside the GymMix exercise library",
      "alt.set": "Set logging view with weight, reps, and star quality rating",
      "alt.stats": "GymMix training statistics chart showing history, load metrics, and body data",
      "alt.qr": "QR code linking to GymMix on the App Store",

      "features.eyebrow": "How you train with GymMix",
      "features.title": "From planning to the final set.",
      "features.subtitle": "Built for beginners and experienced lifters: structure workouts, log every set, and check execution quality.",

      "c1.cat": "Plan",
      "c1.badge": "Step 1",
      "c1.title": "Build your workout",
      "c1.desc": "Create custom workouts, pick a body part and target muscle, and put together the exact exercises for your routine.",
      "c1.f1t": "Body part & muscle",
      "c1.f1d": "Targeted selection",
      "c1.f2t": "Custom routines",
      "c1.f2d": "Gym & home workouts",
      "c1.zoomAria": "Enlarge workout plan screenshot",

      "c2.cat": "Choose",
      "c2.badge": "Step 2",
      "c2.title": "Find the right move",
      "c2.desc": "Pick from machines, free weights, bodyweight exercises, and warm-ups – or add your own custom exercises.",
      "c2.f1t": "4 categories",
      "c2.f1d": "Includes warm-up flow",
      "c2.f2t": "Custom exercises",
      "c2.f2d": "Name & log your own",
      "c2.zoomAria": "Enlarge exercise library screenshot",

      "c3.cat": "Log",
      "c3.badge": "Step 3",
      "c3.title": "Record every set",
      "c3.desc": "Set reps, enter weight directly or adjust by step increments, and rate execution quality from 1 to 5 stars.",
      "c3.f1t": "Fast input",
      "c3.f1d": "Direct or step increments",
      "c3.f2t": "1–5 stars",
      "c3.f2d": "Execution quality",
      "c3.zoomAria": "Enlarge set logging screenshot",

      "lib.cat": "Exercise library",
      "lib.badge": "4 Areas + Custom",
      "lib.title": "Organized by body part and target muscle",
      "lib.desc": "Machines, free weights, or equipment-free – start by choosing the body part (e.g. arms, back, legs) and target muscle, or add custom exercises.",
      "lib.tabsAria": "Exercise categories",
      "lib.t1": "Machines",
      "lib.t2": "Free weights",
      "lib.t3": "Bodyweight",
      "lib.t4": "Warm-up",

      "c4.cat": "Analytics",
      "c4.badge": "History",
      "c4.title": "Your progress in clear numbers.",
      "c4.desc": "GymMix saves your workout archive and displays duration, total volume, and maximum loads – alongside body weight, measurements, and BMI.",
      "c4.f1t": "Workout archive",
      "c4.f1d": "Sessions & duration",
      "c4.f2t": "Total volume",
      "c4.f2d": "Weight lifted",
      "c4.f3t": "Max loads",
      "c4.f3d": "Personal records",
      "c4.f4t": "Metrics & BMI",
      "c4.f4d": "Circumference & weight",
      "c4.zoomAria": "Enlarge statistics screenshot",
      "c4.caption": "Training trends and metrics in GymMix",

      "c5.cat": "iPhone & Watch · Fitness",
      "c5.badge": "App Store",
      "c5.title": "Train calmly. Zero clutter.",
      "c5.desc": "Streamlined between sets: whether on gym machines or dumbbells at home – completely offline with no account required.",
      "c5.f1t": "iPhone & Watch",
      "c5.f1d": "Log right on your wrist",
      "c5.f2t": "Offline-First",
      "c5.f2d": "No account needed",
      "c5.f3t": "37 Languages",
      "c5.f3d": "Localized worldwide",
      "c5.link": "Open manual (DE)",

      "hl.eyebrow": "At a glance",
      "hl.title": "Built for focused training.",
      "hl.s1t": "Apple Watch on your wrist",
      "hl.s1d": "Plan on your iPhone and log sets directly from your wrist – keep your phone tucked away between exercises.",
      "hl.s2t": "Clean execution",
      "hl.s2d": "Rate each set subjectively from 1 to 5 stars so you track not only heavier weights, but clean technique as well.",
      "hl.s3t": "Offline-First & no account",
      "hl.s3d": "No sign-up, no reception headaches in basement gyms – your training data stays available locally in 37 languages.",
      "hl.s4t": "Detailed manual",
      "hl.s4d": "Every screen, weight increment, and statistics view is explained step by step in the online manual.",
      "hl.s4cta": "Open manual (DE)",

      "faq.eyebrow": "Good to know",
      "faq.title": "Frequently asked questions",
      "faq.subtitle": "Key facts on GymMix, devices, pricing, and privacy.",
      "faq.q1": "How much does GymMix cost?",
      "faq.a1": "GymMix is free to download. Optional in-app purchases or subscriptions are available for extended features. Because pricing varies by country, currency, and time, the current price is always shown directly in the App Store before purchase.",
      "faq.a1Link": "View pricing on the App Store",
      "faq.q2": "Which devices does GymMix run on?",
      "faq.a2": "GymMix is available for iPhone and Apple Watch. On Apple Watch you can log sets and workouts right from your wrist. Check the App Store for required OS versions.",
      "faq.q3": "Do I need an account or internet connection at the gym?",
      "faq.a3": "No. GymMix is built offline-first – you can log workouts, exercises, and sets right in the gym with no account and no active internet connection.",
      "faq.q4": "Which languages does GymMix support?",
      "faq.a4": "GymMix is localized in 37 languages worldwide and automatically follows your device language.",
      "faq.q5": "Is GymMix available for Android?",
      "faq.a5": "GymMix is currently available for iPhone and Apple Watch. An Android version is not offered at this time.",
      "faq.q6": "Which workout metrics can I track?",
      "faq.a6": "You can log workouts, exercises by body part and target muscle, sets, weight, repetitions, execution quality (1–5 stars), duration, total volume, maximum loads, plus body weight, circumference measurements, and BMI.",
      "faq.q7": "Where can I find privacy information?",
      "faq.a7pre": "The",
      "faq.a7link": "Bento Software Privacy Policy",
      "faq.a7post": "explains how data is handled and which services are used.",

      "cta.eyebrow": "Focus. Consistency. Progress.",
      "cta.title1": "Plan your workout.",
      "cta.title2": "See your progress.",
      "cta.text": "Build your routine, record weight, reps, and technique ratings, and follow your gains – session after session.",
      "cta.btn1": "GymMix on the App Store",
      "cta.btn2": "View manual (DE)",
      "cta.qrAria": "Open GymMix on the App Store",
      "cta.qrLabel": "Scan with your iPhone",
      "lightbox.close": "Close preview",

      "footer.backTopAria": "GymMix – Back to top",
      "footer.tagline": "Focus. Consistency. Progress.",
      "footer.navAria": "Footer navigation",
      "footer.legalAria": "Legal information",
      "footer.privacy": "Privacy Policy",
      "footer.terms": "Terms of Use",
      "footer.contact": "Contact & Support",
      "footer.top": "Back to top"
    }
  };

  let currentLang = "de";
  let currentLibTab = "machines";
  let currentSlide = 0;
  let paused = reducedMotion.matches;

  // Floating Pill Header Scroll State
  const header = document.getElementById("site-header");
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 18);
  };
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // Dynamic Year
  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  // Mobile Drawer
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  const setMenuOpen = (open) => {
    if (!menuToggle || !mobileDrawer) return;
    const dict = translations[currentLang];
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? dict["nav.close"] : dict["nav.open"]);
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 960) setMenuOpen(false);
    });
  }

  // Interactive Library Tabs
  const libTabs = Array.from(document.querySelectorAll("[data-lib-tab]"));
  const libKicker = document.getElementById("lib-kicker");
  const libTitle = document.getElementById("lib-panel-title");
  const libCopy = document.getElementById("lib-panel-copy");
  const libTags = document.getElementById("lib-panel-tags");

  const renderLibraryTab = (tabKey) => {
    const langData = libraryContent[currentLang] || libraryContent.de;
    const data = langData[tabKey] || langData.machines;
    currentLibTab = tabKey;

    libTabs.forEach((btn) => {
      const active = btn.dataset.libTab === tabKey;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (libKicker) libKicker.textContent = data.kicker;
    if (libTitle) libTitle.textContent = data.title;
    if (libCopy) libCopy.textContent = data.copy;
    if (libTags) {
      libTags.replaceChildren(
        ...data.tags.map((tag) => {
          const span = document.createElement("span");
          span.textContent = tag;
          return span;
        })
      );
    }
  };

  libTabs.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      renderLibraryTab(btn.dataset.libTab);
    });

    btn.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const nextIdx = (idx + (event.key === "ArrowRight" ? 1 : -1) + libTabs.length) % libTabs.length;
      libTabs[nextIdx].focus();
      renderLibraryTab(libTabs[nextIdx].dataset.libTab);
    });
  });

  // Hero Bento Slideshow (Dots + Arrows + Touch Swipe + Keyboard)
  const slideshow = document.getElementById("hero-slideshow");
  const slides = slideshow ? Array.from(slideshow.querySelectorAll("[data-slide-index]")) : [];
  const dots = slideshow ? Array.from(slideshow.querySelectorAll("[data-slide-dot]")) : [];
  const toggleBtn = document.getElementById("slideshow-toggle");
  const prevBtn = document.getElementById("slide-prev");
  const nextBtn = document.getElementById("slide-next");
  const captionTitle = document.getElementById("slide-caption-title");
  const captionSub = document.getElementById("slide-caption-sub");
  const slideCaption = captionTitle?.parentElement;
  const iconPause = toggleBtn?.querySelector(".icon-pause");
  const iconPlay = toggleBtn?.querySelector(".icon-play");
  let timerId = null;
  let pointerOverSlideshow = false;
  let focusInSlideshow = false;
  let playbackRequested = false;

  const updateSlideCaption = () => {
    const list = slideCaptions[currentLang] || slideCaptions.de;
    if (captionTitle && captionSub && list[currentSlide]) {
      captionTitle.textContent = list[currentSlide].title;
      captionSub.textContent = list[currentSlide].sub;
    }
  };

  const showSlide = (index) => {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === currentSlide;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
    dots.forEach((dot, i) => {
      if (i === currentSlide) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
    updateSlideCaption();
  };

  const syncToggleUi = () => {
    if (!toggleBtn) return;
    const dict = translations[currentLang];
    toggleBtn.setAttribute("aria-label", paused ? dict["slideshow.play"] : dict["slideshow.pause"]);
    if (iconPause) iconPause.hidden = paused;
    if (iconPlay) iconPlay.hidden = !paused;
  };

  const updateRotation = () => {
    if (timerId !== null) window.clearInterval(timerId);
    const interactionPausesRotation = !playbackRequested && (pointerOverSlideshow || focusInSlideshow);
    const shouldRotate = !compactHero.matches && !paused && !interactionPausesRotation && slides.length > 1;
    slideCaption?.setAttribute("aria-live", shouldRotate ? "off" : "polite");
    timerId = shouldRotate ? window.setInterval(() => showSlide(currentSlide + 1), 4200) : null;
  };

  if (slideshow && slides.length) {
    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.dataset.slideDot);
        if (!Number.isNaN(idx)) {
          showSlide(idx);
          updateRotation();
        }
      });
    });

    prevBtn?.addEventListener("click", () => {
      showSlide(currentSlide - 1);
      updateRotation();
    });

    nextBtn?.addEventListener("click", () => {
      showSlide(currentSlide + 1);
      updateRotation();
    });

    toggleBtn?.addEventListener("click", () => {
      paused = !paused;
      playbackRequested = !paused;
      syncToggleUi();
      updateRotation();
    });

    slideshow.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      playbackRequested = false;
      showSlide(currentSlide + (event.key === "ArrowLeft" ? -1 : 1));
      updateRotation();
    });

    let touchStartX = null;
    let touchStartY = null;
    slideshow.addEventListener("touchstart", (event) => {
      const touch = event.changedTouches[0];
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
    }, { passive: true });

    slideshow.addEventListener("touchend", (event) => {
      if (touchStartX === null || touchStartY === null) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - touchStartX;
      const dy = touch.clientY - touchStartY;
      touchStartX = null;
      touchStartY = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        showSlide(currentSlide + (dx < 0 ? 1 : -1));
        updateRotation();
      }
    }, { passive: true });

    slideshow.addEventListener("mouseenter", () => {
      pointerOverSlideshow = true;
      playbackRequested = false;
      updateRotation();
    });

    slideshow.addEventListener("mouseleave", () => {
      pointerOverSlideshow = false;
      updateRotation();
    });

    slideshow.addEventListener("focusin", () => {
      focusInSlideshow = true;
      playbackRequested = false;
      updateRotation();
    });

    slideshow.addEventListener("focusout", (event) => {
      if (slideshow.contains(event.relatedTarget)) return;
      focusInSlideshow = false;
      updateRotation();
    });

    reducedMotion.addEventListener("change", () => {
      paused = reducedMotion.matches;
      playbackRequested = false;
      syncToggleUi();
      updateRotation();
    });

    compactHero.addEventListener("change", () => {
      pointerOverSlideshow = slideshow.matches(":hover");
      focusInSlideshow = slideshow.contains(document.activeElement);
      playbackRequested = false;
      updateRotation();
    });

    syncToggleUi();
    showSlide(0);
    updateRotation();
  }

  // Screenshot Lightbox Modal
  const lightbox = document.getElementById("image-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  let lastFocusedTrigger = null;

  if (lightbox && lightboxImg && lightboxCaption && typeof lightbox.showModal === "function") {
    document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const src = trigger.dataset.lightboxSrc;
        const key = trigger.dataset.lightboxKey;
        const imgInside = trigger.querySelector("img");
        const titles = lightboxTitles[currentLang] || lightboxTitles.de;
        lastFocusedTrigger = trigger;

        lightboxImg.src = src;
        lightboxImg.alt = imgInside ? imgInside.alt : "";
        if (imgInside?.width && imgInside?.height) {
          lightboxImg.width = imgInside.width;
          lightboxImg.height = imgInside.height;
        }
        lightboxCaption.textContent = (key && titles[key]) ? titles[key] : "";
        lightbox.showModal();
      });
    });

    lightboxClose?.addEventListener("click", () => lightbox.close());

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });

    lightbox.addEventListener("close", () => {
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
        lastFocusedTrigger.focus();
      }
      lastFocusedTrigger = null;
    });
  }

  // Language Switcher (DE / EN)
  const langButtons = Array.from(document.querySelectorAll("[data-language]"));

  const applyLanguage = (lang, persist = true) => {
    currentLang = lang === "en" ? "en" : "de";
    const dict = translations[currentLang];
    root.lang = currentLang;

    document.title = dict.title;
    const setMeta = (selector, value) => {
      const el = document.querySelector(selector);
      if (el && value) el.setAttribute("content", value);
    };
    setMeta('meta[name="description"]', dict.description);
    setMeta('meta[property="og:title"]', dict.title);
    setMeta('meta[property="og:description"]', dict.description);
    setMeta('meta[name="twitter:title"]', dict.title);
    setMeta('meta[name="twitter:description"]', dict.description);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (key in dict) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.dataset.i18nAria;
      if (key in dict) el.setAttribute("aria-label", dict[key]);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.dataset.i18nAlt;
      if (key in dict) el.setAttribute("alt", dict[key]);
    });

    document.querySelectorAll("[data-store-link]").forEach((link) => {
      link.setAttribute("href", STORE_URLS[currentLang]);
    });

    langButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.language === currentLang));
    });

    renderLibraryTab(currentLibTab);
    updateSlideCaption();
    syncToggleUi();

    if (menuToggle) {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-label", isOpen ? dict["nav.close"] : dict["nav.open"]);
    }

    if (persist) {
      try {
        window.localStorage.setItem("gymmix-lang", currentLang);
      } catch {
        // Ignore storage errors in restricted environments
      }
    }
  };

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.language, true);
    });
  });

  let initialLang = "de";
  try {
    const stored = window.localStorage.getItem("gymmix-lang");
    if (stored === "en" || stored === "de") initialLang = stored;
  } catch {
    // Ignore storage read errors
  }
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  if (urlLang === "en" || urlLang === "de") initialLang = urlLang;
  applyLanguage(initialLang, false);

  // Subtle 3D Tilt on Bento Stage
  if (finePointer.matches && !reducedMotion.matches) {
    document.querySelectorAll("[data-tilt-card]").forEach((card) => {
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--tilt-x", `${(-y * 5).toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${(x * 5).toFixed(2)}deg`);
      });

      card.addEventListener("mouseleave", () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      });
    });
  }

  // Reveal Animation
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();
