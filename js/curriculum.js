// ========================================
// CURRICULUM.JS - بنية المنهاج: المستويات ← الدورات ← الوحدات والدروس
// لإضافة محتوى جديد عدّل هذا الملف فقط.
// ========================================
const LEVELS = [
 {
  "id": "1apic",
  "code": "1APIC",
  "title": "السنة الأولى إعدادي",
  "icon": "🌱",
  "color": "#10b981",
  "semesters": [
   {
    "n": 1,
    "units": [
     {
      "id": "1apic-s1-milieu",
      "icon": "🌿",
      "fr": "Les êtres vivants et leur milieu",
      "ar": "العلاقات بين الكائنات الحية ومحيطها",
      "soon": true
     }
    ]
   },
   {
    "n": 2,
    "units": [
     {
      "id": "1apic-s2-eau",
      "icon": "💧",
      "fr": "Les phénomènes géologiques externes",
      "ar": "الظواهر الجيولوجية الخارجية (الماء في الطبيعة)",
      "soon": true
     }
    ]
   }
  ]
 },
 {
  "id": "2apic",
  "code": "2APIC",
  "title": "السنة الثانية إعدادي",
  "icon": "🌋",
  "color": "#f97316",
  "semesters": [
   {
    "n": 1,
    "units": [
     {
      "id": "2apic-s1-geologie",
      "icon": "🌋",
      "fr": "La géologie interne",
      "ar": "الجيولوجيا الداخلية وتكتونية الصفائح",
      "lessons": [
       {
        "icon": "🧭",
        "fr": "La théorie de la tectonique des plaques",
        "ar": "نظرية تكتونية الصفائح",
        "locked": true
       },
       {
        "icon": "📳",
        "fr": "La sismicité et la tectonique des plaques",
        "ar": "الزلزالية وتكتونية الصفائح",
        "locked": true
       },
       {
        "icon": "🌋",
        "fr": "Le volcanisme",
        "ar": "البركنة",
        "locked": true
       },
       {
        "icon": "🏔️",
        "fr": "Les déformations tectoniques",
        "ar": "التشوهات التكتونية",
        "locked": true
       },
       {
        "icon": "🪨",
        "fr": "Formation des roches magmatiques et des chaînes de montagnes",
        "ar": "تشكل الصخور الصهارية وسلاسل الجبال",
        "locked": true
       }
      ]
     }
    ]
   },
   {
    "n": 2,
    "units": []
   }
  ]
 },
 {
  "id": "3apic",
  "code": "3APIC",
  "title": "السنة الثالثة إعدادي",
  "icon": "🧬",
  "color": "#8b5cf6",
  "exams": [
   {
    "year": 2025,
    "items": [
     {
      "label": "Casablanca-Settat",
      "file": "pdfs/exams/2025/Casablanca_statte_2025.pdf"
     },
     {
      "label": "Rabat-Salé-Kénitra",
      "file": "pdfs/exams/2025/Rabat_Sale_Kénitra_2025.pdf"
     },
     {
      "label": "Fès-Meknès",
      "file": null
     },
     {
      "label": "Marrakech-Safi",
      "file": "pdfs/exams/2025/Marrakech_safi_2025.pdf"
     },
     {
      "label": "L'Oriental",
      "file": "pdfs/exams/2025/Oriental_2025.pdf"
     },
     {
      "label": "Tanger-Tétouan-Al Hoceïma",
      "file": null
     },
     {
      "label": "Drâa-Tafilalet",
      "file": "pdfs/exams/2025/Drâa_Tafilalet_2025.pdf"
     },
     {
      "label": "Souss-Massa",
      "file": "pdfs/exams/2025/Souss_Massa_2025.pdf"
     },
     {
      "label": "Laâyoune-Sakia El Hamra",
      "file": "pdfs/exams/2025/Laâyoune_Sakia_ElHamra_2025.pdf"
     },
     {
      "label": "Béni Mellal-Khénifra",
      "file": "pdfs/exams/2025/Béni_Mellal_Khénifra_2025.pdf"
     }
    ]
   },
   {
    "year": 2024,
    "items": [
     {
      "label": "Casablanca-Settat",
      "file": "pdfs/exams/2024/Casablanca_statte_2024.pdf"
     },
     {
      "label": "Rabat-Salé-Kénitra",
      "file": "pdfs/exams/2024/Rabat_Sale_Kénitra_2024.pdf"
     },
     {
      "label": "Fès-Meknès",
      "file": "pdfs/exams/2024/Fès_Meknès_2024.pdf"
     },
     {
      "label": "Marrakech-Safi",
      "file": "pdfs/exams/2024/Marrakech_Safi_2024.pdf"
     },
     {
      "label": "L'Oriental",
      "file": "pdfs/exams/2024/ORIENTAL_2024.pdf"
     },
     {
      "label": "Tanger-Tétouan-Al Hoceïma",
      "file": "pdfs/exams/2024/Tanger_Tetouan_AlHoceima_2024.pdf"
     },
     {
      "label": "Souss-Massa",
      "file": "pdfs/exams/2024/Souss_Massa_2024.pdf"
     },
     {
      "label": "Dakhla-Oued Ed-Dahab",
      "file": "pdfs/exams/2024/Dakhla-Oued Ed-Dahab_2024.pdf"
     },
     {
      "label": "Béni Mellal-Khénifra",
      "file": "pdfs/exams/2024/Béni_Mellal_Khénifra_2024.pdf"
     }
    ]
   },
   {
    "year": 2023,
    "items": [
     {
      "label": "Casablanca-Settat",
      "file": "pdfs/exams/2023/Casablanca_Settat_2023.pdf"
     },
     {
      "label": "Rabat-Salé-Kénitra",
      "file": "pdfs/exams/2023/Rabat_Sale_Kénitra_2023.pdf"
     },
     {
      "label": "Fès-Meknès",
      "file": "pdfs/exams/2023/Fès_Meknès_2023.pdf"
     },
     {
      "label": "Marrakech-Safi",
      "file": "pdfs/exams/2023/Marrakech_safi_2023.pdf"
     },
     {
      "label": "L'Oriental",
      "file": "pdfs/exams/2023/Oriental_2023.pdf"
     },
     {
      "label": "Tanger-Tétouan-Al Hoceïma",
      "file": "pdfs/exams/2023/Tanger_Tetouan_AlHoceima_2023.pdf"
     },
     {
      "label": "Drâa-Tafilalet",
      "file": "pdfs/exams/2023/Drâa_Tafilalet_2023.pdf"
     },
     {
      "label": "Souss-Massa",
      "file": "pdfs/exams/2023/Souss_Massa_2023.pdf"
     },
     {
      "label": "Guelmim-Oued Noun",
      "file": "pdfs/exams/2023/Guelmim_Oued_Noun_2023.pdf"
     },
     {
      "label": "Béni Mellal-Khénifra",
      "file": "pdfs/exams/2023/Béni_Mellal_Khénifra_2023.pdf"
     },
     {
      "label": "Laâyoune-Sakia El Hamra",
      "file": null
     },
     {
      "label": "Dakhla-Oued Ed-Dahab",
      "file": null
     }
    ]
   }
  ],
  "semesters": [
   {
    "n": 1,
    "units": [
     {
      "id": "3apic-nutrition",
      "icon": "🍎",
      "fr": "Les fonctions de nutrition chez l'Homme",
      "ar": "وظائف التغذية عند الإنسان والتربية الغذائية",
      "lessons": [
       {
        "icon": "🥗",
        "fr": "L'éducation nutritionnelle",
        "ar": "التربية الغذائية",
        "locked": true
       },
       {
        "icon": "🍽️",
        "fr": "La digestion et l'absorption",
        "ar": "الهضم والامتصاص",
        "locked": true
       },
       {
        "icon": "🫁",
        "fr": "La respiration chez l'Homme",
        "ar": "التنفس عند الإنسان",
        "locked": true
       },
       {
        "icon": "🩸",
        "fr": "Le sang et la circulation sanguine",
        "ar": "الدم والدوران الدموي",
        "locked": true
       },
       {
        "icon": "💧",
        "fr": "L'excrétion urinaire",
        "ar": "الإبراز البولي",
        "locked": true
       }
      ]
     }
    ]
   },
   {
    "n": 2,
    "units": [
     {
      "id": "3apic-relation",
      "icon": "🧠",
      "fr": "Les fonctions de relation",
      "ar": "الجهاز العصبي والعضلي",
      "lessons": [
       {
        "icon": "🧠",
        "fr": "Le système nerveux",
        "ar": "دراسة شاملة للجهاز العصبي",
        "open": "openSummary('nervous')"
       },
       {
        "icon": "💪",
        "fr": "Le système musculaire",
        "ar": "تعرف على دور العضلات",
        "open": "openSummary('muscular')"
       }
      ],
      "quiz": {
       "page": "quizRelation",
       "info": "20 • 30 • 40 سؤالاً (سهل • متوسط • صعب)"
      },
      "skills": true,
      "game": {
       "page": "levelsScreen",
       "info": "مفردات علمية بمستويات متدرجة ولائحة متصدرين"
      },
      "series": [
       {
        "n": 1,
        "file": "pdfs/fonctions_relation/serie_1.pdf"
       },
       {
        "n": 2,
        "file": "pdfs/fonctions_relation/serie_2.pdf"
       },
       {
        "n": 3,
        "file": "pdfs/fonctions_relation/serie_3.pdf"
       },
       {
        "n": 4,
        "file": "pdfs/fonctions_relation/serie_4.pdf"
       },
       {
        "n": 6,
        "file": "pdfs/fonctions_relation/serie_6.pdf"
       },
       {
        "n": 7,
        "file": "pdfs/fonctions_relation/serie_7.pdf"
       },
       {
        "n": 8,
        "file": "pdfs/fonctions_relation/serie_8.pdf"
       },
       {
        "n": 10,
        "file": "pdfs/fonctions_relation/serie_10.pdf"
       },
       {
        "n": 11,
        "file": "pdfs/fonctions_relation/serie_11.pdf"
       },
       {
        "n": 12,
        "file": "pdfs/fonctions_relation/serie_12.pdf"
       },
       {
        "n": 13,
        "file": "pdfs/fonctions_relation/serie_13.pdf"
       },
       {
        "n": 16,
        "file": "pdfs/fonctions_relation/serie_16.pdf"
       }
      ]
     },
     {
      "id": "3apic-immuno",
      "icon": "🛡️",
      "fr": "Immunologie",
      "ar": "جهاز المناعة",
      "lessons": [
       {
        "icon": "🦠",
        "fr": "Les microbes",
        "ar": "عالم الكائنات الدقيقة",
        "open": "openSummary('microbes')"
       },
       {
        "icon": "🛡️",
        "fr": "Le système immunitaire",
        "ar": "المناعة الطبيعية والمكتسبة",
        "open": "openSummary('immune')"
       },
       {
        "icon": "🔴",
        "fr": "Dysfonctionnements immunitaires",
        "ar": "الحساسية والإيدز",
        "open": "openSummary('dysfunction')"
       },
       {
        "icon": "🧪",
        "fr": "Le renforcement de la réponse immunitaire",
        "ar": "طرق تدعيم الاستجابة المناعية",
        "locked": true
       },
       {
        "icon": "💉",
        "fr": "La transfusion sanguine",
        "ar": "فصائل الدم ونقل الدم",
        "open": "openSummary('transfusion')"
       },
       {
        "icon": "❤️",
        "fr": "La santé du corps",
        "ar": "صحة الجسم",
        "locked": true
       }
      ],
      "quiz": {
       "page": "quizImmunology",
       "info": "المستوى السهل متاح، والبقية قريبًا"
      },
      "skills": true,
      "seriesSoon": "20 séries d'exercices"
     }
    ]
   }
  ]
 }
];
