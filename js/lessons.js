// ========================================
// LESSONS.JS - محتوى الملخصات التفاعلية
// لإضافة درس: أضف مدخلا جديدا هنا ثم اربطه في js/curriculum.js بالحقل open
// ========================================
const LESSONS = {
 "nervous": {
  "fr": "Le système nerveux",
  "ar": "الجهاز العصبي",
  "icon": "🧠",
  "color": "#8b5cf6",
  "paragraphs": [
   {
    "fr": "Organisation du système nerveux",
    "ar": "تنظيم الجهاز العصبي",
    "blocks": [
     {
      "type": "points",
      "title": null,
      "items": [
       "Le système nerveux **reçoit les informations**, les **traite** et **commande** les réponses de l’organisme. (يستقبل المعلومات ويعالجها ويصدر الأوامر)"
      ]
     },
     {
      "type": "map",
      "title": null,
      "root": {
       "icon": "🧠",
       "fr": "Système nerveux",
       "ar": "الجهاز العصبي"
      },
      "branches": [
       {
        "icon": "🧠",
        "fr": "Système nerveux central",
        "ar": "الجهاز العصبي المركزي",
        "note": "Il **traite** l’information et **élabore** les réponses. (المراكز العصبية)",
        "children": [
         {
          "fr": "Encéphale",
          "ar": "الدماغ",
          "note": "Dans la boîte crânienne : **cerveau**, **cervelet** et **bulbe rachidien** (tronc cérébral)."
         },
         {
          "fr": "Moelle épinière",
          "ar": "النخاع الشوكي",
          "note": "Dans le canal de la colonne vertébrale. Elle est reliée aux nerfs rachidiens par des racines."
         }
        ]
       },
       {
        "icon": "🔗",
        "fr": "Système nerveux périphérique",
        "ar": "الجهاز العصبي المحيطي",
        "note": "Il **relie** les centres nerveux aux organes. (يربط المراكز العصبية بالأعضاء)",
        "children": [
         {
          "fr": "Nerfs crâniens",
          "ar": "الأعصاب القحفية",
          "note": "12 paires, reliées à l’encéphale."
         },
         {
          "fr": "Nerfs rachidiens",
          "ar": "الأعصاب الشوكية",
          "note": "31 paires, reliées à la moelle épinière."
         },
         {
          "fr": "Un nerf",
          "ar": "العصب",
          "note": "Ensemble de **fibres nerveuses** (sensitives, motrices ou mixtes)."
         }
        ],
        "color": "#06b6d4"
       }
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "Quel organe fait partie du système nerveux central ?",
        "options": [
         "Un nerf rachidien",
         "La moelle épinière",
         "Un nerf crânien"
        ],
        "answer": 1,
        "why": "L’encéphale et la moelle épinière forment le système nerveux **central**. Les nerfs sont **périphériques**."
       },
       {
        "q": "Les nerfs servent à…",
        "options": [
         "relier les centres nerveux aux organes",
         "fabriquer l’énergie",
         "filtrer le sang"
        ],
        "answer": 0,
        "why": "Les nerfs sont des câbles qui conduisent l’influx nerveux entre les centres nerveux et les organes."
       }
      ]
     }
    ]
   },
   {
    "fr": "La sensibilité consciente",
    "ar": "الحساسية الواعية",
    "blocks": [
     {
      "type": "points",
      "title": null,
      "items": [
       "Activité nerveuse qui permet de **recevoir les informations** de l’environnement grâce aux organes sensoriels et d’en avoir **conscience** : c’est la sensation. (نشاط عصبي يمكّن من استقبال معلومات المحيط والشعور بها)"
      ]
     },
     {
      "type": "flow",
      "title": "Trajet de l’information sensitive",
      "steps": [
       {
        "icon": "⚡",
        "fr": "Stimulus",
        "ar": "المنبّه",
        "note": "Un changement du milieu : lumière, son, contact, odeur, saveur."
       },
       {
        "icon": "👁️",
        "fr": "Récepteurs sensoriels",
        "ar": "المستقبلات الحسية",
        "note": "Situés dans les **organes sensoriels**. Ils transforment le stimulus en **influx nerveux sensitif**."
       },
       {
        "icon": "🧵",
        "fr": "Nerf sensitif",
        "ar": "العصب الحسي",
        "note": "Il conduit l’influx sensitif vers le centre nerveux. Sens : **centripète** (de la périphérie vers le centre)."
       },
       {
        "icon": "🧠",
        "fr": "Aire sensitive du cortex cérébral",
        "ar": "المنطقة الحسية بالقشرة المخية",
        "note": "Le cerveau **analyse** l’influx : la **sensation consciente** naît ici."
       }
      ]
     },
     {
      "type": "compare",
      "title": "Organes des sens et aires du cortex",
      "cols": [
       "Organe sensoriel",
       "Sens",
       "Aire du cortex"
      ],
      "rows": [
       {
        "label": "Œil",
        "cells": [
         "Œil",
         "Vue",
         "Aire visuelle"
        ]
       },
       {
        "label": "Oreille",
        "cells": [
         "Oreille",
         "Ouïe",
         "Aire auditive"
        ]
       },
       {
        "label": "Nez",
        "cells": [
         "Nez",
         "Odorat",
         "Aire olfactive"
        ]
       },
       {
        "label": "Langue",
        "cells": [
         "Langue",
         "Goût",
         "Aire gustative"
        ]
       },
       {
        "label": "Peau",
        "cells": [
         "Peau",
         "Toucher",
         "Aire de la sensibilité générale"
        ]
       }
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "Le nerf sensitif conduit l’influx nerveux…",
        "options": [
         "du centre vers l’organe (centrifuge)",
         "de l’organe vers le centre (centripète)",
         "dans le muscle seulement"
        ],
        "answer": 1,
        "why": "Le nerf sensitif va des **récepteurs** vers le **centre nerveux** : sens centripète."
       },
       {
        "q": "Où naît la sensation consciente ?",
        "options": [
         "Dans l’organe sensoriel",
         "Dans le nerf sensitif",
         "Dans l’aire sensitive du cortex cérébral"
        ],
        "answer": 2,
        "why": "Les récepteurs créent l’influx, mais c’est le cortex qui produit la **sensation**."
       }
      ]
     }
    ]
   },
   {
    "fr": "La motricité volontaire",
    "ar": "الحركة الإرادية",
    "blocks": [
     {
      "type": "points",
      "title": null,
      "items": [
       "Activité nerveuse qui permet de réaliser des **mouvements volontaires**, décidés consciemment. (حركات نقرّرها بإرادتنا)"
      ]
     },
     {
      "type": "flow",
      "title": "Trajet de l’information motrice",
      "steps": [
       {
        "icon": "🧠",
        "fr": "Aire motrice du cortex cérébral",
        "ar": "المنطقة الحركية بالقشرة المخية",
        "note": "**Centre nerveux moteur** : l’influx nerveux moteur y prend naissance."
       },
       {
        "icon": "🧵",
        "fr": "Conducteurs moteurs",
        "ar": "النواقل الحركية",
        "note": "**Moelle épinière** puis **nerf moteur**. Sens : **centrifuge** (du centre vers la périphérie)."
       },
       {
        "icon": "💪",
        "fr": "Effecteur : muscle squelettique",
        "ar": "المنفّذ: العضلة",
        "note": "Il reçoit l’influx moteur et **effectue le mouvement volontaire**."
       }
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "Où naît l’influx nerveux moteur d’un mouvement volontaire ?",
        "options": [
         "Dans le muscle",
         "Dans l’aire motrice du cortex",
         "Dans l’organe sensoriel"
        ],
        "answer": 1,
        "why": "Le mouvement volontaire est commandé par l’**aire motrice** du cortex cérébral."
       },
       {
        "q": "Écrire son nom est un mouvement…",
        "options": [
         "réflexe",
         "volontaire"
        ],
        "answer": 1,
        "why": "Nous décidons consciemment d’écrire : c’est un mouvement **volontaire**."
       }
      ]
     }
    ]
   },
   {
    "fr": "La motricité involontaire : le réflexe médullaire",
    "ar": "الحركة اللاإرادية: الانعكاس النخاعي",
    "blocks": [
     {
      "type": "points",
      "title": null,
      "items": [
       "Un **réflexe médullaire** est une réaction **rapide, involontaire et automatique** dont le centre nerveux est la **moelle épinière**. (استجابة سريعة لا إرادية مركزها النخاع الشوكي)",
       "Exemple : on retire la main d’un objet brûlant avant même de réfléchir."
      ]
     },
     {
      "type": "schema",
      "title": "L’arc réflexe : le trajet de l’influx nerveux",
      "w": 340,
      "h": 300,
      "nodes": [
       {
        "label": "Récepteur\nsensitif (peau)",
        "x": 10,
        "y": 10,
        "w": 140,
        "h": 52,
        "color": "#06b6d4",
        "note": "Il reçoit le **stimulus** (chaleur, piqûre) et fait naître l’**influx nerveux sensitif**."
       },
       {
        "label": "Nerf sensitif",
        "x": 10,
        "y": 115,
        "w": 140,
        "h": 50,
        "color": "#3b82f6",
        "note": "Il conduit l’influx sensitif vers la moelle épinière par la **racine postérieure**. Sens centripète."
       },
       {
        "label": "Moelle épinière\n(centre nerveux)",
        "x": 100,
        "y": 225,
        "w": 140,
        "h": 60,
        "color": "#8b5cf6",
        "note": "Un **neurone** transforme l’influx **sensitif** en influx **moteur**. Aucun passage par le cerveau : c’est pourquoi le réflexe est rapide."
       },
       {
        "label": "Nerf moteur",
        "x": 190,
        "y": 115,
        "w": 140,
        "h": 50,
        "color": "#f59e0b",
        "note": "Il conduit l’influx moteur vers le muscle par la **racine antérieure**. Sens centrifuge."
       },
       {
        "label": "Effecteur :\nmuscle",
        "x": 190,
        "y": 10,
        "w": 140,
        "h": 52,
        "color": "#ef4444",
        "note": "Il reçoit l’influx moteur et **se contracte** : le mouvement réflexe est effectué."
       }
      ],
      "links": [
       [
        0,
        1
       ],
       [
        1,
        2
       ],
       [
        2,
        3
       ],
       [
        3,
        4
       ]
      ]
     },
     {
      "type": "compare",
      "title": "Mouvement volontaire ou réflexe ?",
      "cols": [
       "Mouvement volontaire",
       "Réflexe médullaire"
      ],
      "rows": [
       {
        "label": "Centre nerveux",
        "cells": [
         "Cerveau (aire motrice)",
         "Moelle épinière"
        ]
       },
       {
        "label": "Conscience",
        "cells": [
         "Décidé consciemment",
         "Involontaire, automatique"
        ]
       },
       {
        "label": "Rapidité",
        "cells": [
         "Plus lent",
         "Très rapide"
        ]
       },
       {
        "label": "Exemple",
        "cells": [
         "Écrire, marcher",
         "Retirer la main d’une flamme"
        ]
       }
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "Le centre nerveux d’un réflexe médullaire est…",
        "options": [
         "le cerveau",
         "la moelle épinière",
         "le cervelet"
        ],
        "answer": 1,
        "why": "Dans un réflexe **médullaire**, la **moelle épinière** traite l’information."
       },
       {
        "q": "L’arc réflexe est…",
        "options": [
         "le trajet suivi par l’influx nerveux au cours d’un réflexe",
         "un muscle du bras",
         "une partie du cerveau"
        ],
        "answer": 0,
        "why": "L’arc réflexe : récepteur → nerf sensitif → moelle épinière → nerf moteur → effecteur."
       }
      ]
     }
    ]
   },
   {
    "fr": "Hygiène du système nerveux",
    "ar": "الوقاية وحفظ صحة الجهاز العصبي",
    "blocks": [
     {
      "type": "compare",
      "title": "Dangers et prévention",
      "cols": [
       "Danger",
       "Moyen de prévention"
      ],
      "rows": [
       {
        "label": "1",
        "cells": [
         "Manque de sommeil",
         "Dormir suffisamment (au moins 8 h par jour)"
        ]
       },
       {
        "label": "2",
        "cells": [
         "Alcool, tabac, drogues",
         "Les éviter totalement"
        ]
       },
       {
        "label": "3",
        "cells": [
         "Bruit fort, lumière intense",
         "Éviter l’exposition prolongée"
        ]
       },
       {
        "label": "4",
        "cells": [
         "Alimentation déséquilibrée",
         "Manger équilibré"
        ]
       }
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "Quelle habitude protège le système nerveux ?",
        "options": [
         "Dormir suffisamment",
         "Écouter de la musique très fort",
         "Consommer de l’alcool"
        ],
        "answer": 0,
        "why": "Le sommeil permet au système nerveux de se reposer et de récupérer."
       }
      ]
     }
    ]
   }
  ]
 },
 "muscular": {
  "fr": "Le système musculaire",
  "ar": "الجهاز العضلي",
  "icon": "💪",
  "color": "#ef4444",
  "paragraphs": [
   {
    "fr": "Rôle et propriétés du muscle squelettique",
    "ar": "دور وخصائص العضلة الهيكلية",
    "blocks": [
     {
      "type": "points",
      "title": null,
      "items": [
       "Le muscle squelettique permet la **réalisation des mouvements**. (يمكّن من إنجاز الحركات)",
       "Un mouvement nécessite l’intervention de **deux muscles antagonistes** : quand l’un se **contracte**, l’autre se **relâche**."
      ]
     },
     {
      "type": "compare",
      "title": "Exemple : l’avant-bras",
      "cols": [
       "Flexion",
       "Extension"
      ],
      "rows": [
       {
        "label": "Biceps",
        "cells": [
         "Contracté",
         "Relâché"
        ]
       },
       {
        "label": "Triceps",
        "cells": [
         "Relâché",
         "Contracté"
        ]
       },
       {
        "label": "Mouvement",
        "cells": [
         "L’avant-bras se rapproche du bras",
         "L’avant-bras s’éloigne du bras"
        ]
       }
      ]
     },
     {
      "type": "cards",
      "title": "Les trois propriétés du muscle",
      "items": [
       {
        "front": "Excitabilité",
        "back": "Capacité de **répondre à une excitation** (stimulation) par une contraction."
       },
       {
        "front": "Contractilité",
        "back": "Capacité de **se contracter** : le muscle se raccourcit et s’épaissit."
       },
       {
        "front": "Élasticité",
        "back": "Capacité de **reprendre sa forme initiale** après un étirement. Elle est **limitée**."
       }
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "Le biceps et le triceps sont des muscles…",
        "options": [
         "antagonistes",
         "identiques",
         "non reliés aux os"
        ],
        "answer": 0,
        "why": "Quand l’un se contracte, l’autre se relâche : ils sont **antagonistes**."
       },
       {
        "q": "Lors de la flexion de l’avant-bras…",
        "options": [
         "le biceps se contracte",
         "le triceps se contracte",
         "les deux se relâchent"
        ],
        "answer": 0,
        "why": "Flexion : biceps **contracté**, triceps **relâché**."
       }
      ]
     }
    ]
   },
   {
    "fr": "Structure du muscle squelettique",
    "ar": "بنية العضلة الهيكلية",
    "blocks": [
     {
      "type": "map",
      "title": null,
      "root": {
       "icon": "💪",
       "fr": "Muscle squelettique",
       "ar": "العضلة الهيكلية"
      },
      "branches": [
       {
        "icon": "🧶",
        "fr": "Faisceaux de fibres musculaires",
        "ar": "حزم الألياف العضلية",
        "note": "Ils sont séparés par du **tissu conjonctif** qui contient des **vaisseaux sanguins** et des **fibres nerveuses**.",
        "children": []
       },
       {
        "icon": "🔬",
        "fr": "Fibre musculaire",
        "ar": "الليف العضلي",
        "note": "**Cellule géante à plusieurs noyaux** (plurinucléée) : c’est l’**unité structurale et fonctionnelle** du muscle.",
        "children": [
         {
          "fr": "Membrane",
          "ar": "الغشاء",
          "note": null
         },
         {
          "fr": "Noyaux",
          "ar": "الأنوية",
          "note": "Plusieurs noyaux dans une même cellule."
         },
         {
          "fr": "Cytoplasme et myofibrilles",
          "ar": "الهيولى والليفات العضلية",
          "note": "Les myofibrilles permettent la contraction."
         }
        ],
        "color": "#f59e0b"
       },
       {
        "icon": "⚡",
        "fr": "Plaque motrice",
        "ar": "الصفيحة المحركة",
        "note": "Zone de **contact** entre le **motoneurone** (fibre nerveuse motrice) et la fibre musculaire.",
        "children": [],
        "color": "#06b6d4"
       }
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "La fibre musculaire est…",
        "options": [
         "une cellule à plusieurs noyaux",
         "un organe entier",
         "un os"
        ],
        "answer": 0,
        "why": "Chaque fibre musculaire est une **cellule géante plurinucléée**."
       },
       {
        "q": "La plaque motrice relie…",
        "options": [
         "le muscle à l’os",
         "le motoneurone à la fibre musculaire",
         "deux faisceaux entre eux"
        ],
        "answer": 1,
        "why": "C’est la zone de contact entre le nerf moteur et la fibre musculaire : l’ordre nerveux passe ici."
       }
      ]
     }
    ]
   },
   {
    "fr": "Besoins du muscle et prévention",
    "ar": "حاجيات العضلة والوقاية",
    "blocks": [
     {
      "type": "flow",
      "title": "Comment le muscle produit son énergie",
      "steps": [
       {
        "icon": "🩸",
        "fr": "Le sang apporte les nutriments",
        "ar": "الدم يحمل المواد",
        "note": "Le sang qui arrive au muscle apporte du **glucose** et du **dioxygène (O₂)**."
       },
       {
        "icon": "⚗️",
        "fr": "Réaction dans la fibre musculaire",
        "ar": "التفاعل داخل الليف العضلي",
        "note": "**Glucose + O₂ → Énergie + CO₂ + H₂O**"
       },
       {
        "icon": "💪",
        "fr": "Une partie de l’énergie",
        "ar": "جزء من الطاقة",
        "note": "Elle est utilisée pour la **contraction** musculaire."
       },
       {
        "icon": "🔥",
        "fr": "L’autre partie",
        "ar": "الجزء الآخر",
        "note": "Elle est libérée sous forme de **chaleur**."
       },
       {
        "icon": "💨",
        "fr": "Évacuation des déchets",
        "ar": "طرح الفضلات",
        "note": "Le sang qui sort du muscle emporte le **CO₂**."
       }
      ]
     },
     {
      "type": "cards",
      "title": "Les dangers pour le système musculaire",
      "items": [
       {
        "front": "Entorse",
        "back": "Étirement ou déchirure des **ligaments** d’une articulation."
       },
       {
        "front": "Luxation",
        "back": "Un os **sort de son articulation**."
       },
       {
        "front": "Élongation",
        "back": "**Étirement excessif** d’un muscle."
       },
       {
        "front": "Déchirure musculaire",
        "back": "**Rupture** de fibres musculaires."
       },
       {
        "front": "Dopage",
        "back": "Prise de substances interdites pour **améliorer artificiellement** ses performances."
       }
      ]
     },
     {
      "type": "points",
      "title": "Prévention",
      "items": [
       "Faire une activité sportive **régulière**.",
       "S’**échauffer** avant tout effort.",
       "Manger de façon **équilibrée**.",
       "**Éviter** le dopage.",
       "Consulter un **médecin** en cas de douleur anormale."
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "Pour se contracter, le muscle prélève dans le sang…",
        "options": [
         "du glucose et du dioxygène",
         "du calcium et du fer seulement",
         "uniquement de l’eau"
        ],
        "answer": 0,
        "why": "Glucose + O₂ produisent l’énergie nécessaire à la contraction."
       }
      ]
     }
    ]
   }
  ]
 },
 "microbes": {
  "fr": "Le monde des microbes",
  "ar": "عالم الكائنات الدقيقة",
  "icon": "🦠",
  "color": "#10b981",
  "paragraphs": [
   {
    "fr": "Qui sont les microbes ?",
    "ar": "من هي الميكروبات؟",
    "blocks": [
     {
      "type": "points",
      "title": null,
      "items": [
       "Les **microbes** (micro-organismes) sont des êtres vivants de formes et de tailles variées, **visibles seulement au microscope**. (كائنات حية دقيقة لا ترى إلا بالمجهر)",
       "Ils vivent partout : air, eau, sol, aliments, peau, intestins.",
       "Certains sont **utiles** (levures du pain, bactéries du yaourt). D’autres sont **pathogènes** : ils provoquent des maladies. (ممرضة)"
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "Pour observer un microbe, il faut…",
        "options": [
         "un microscope",
         "une loupe de poche",
         "aucun instrument"
        ],
        "answer": 0,
        "why": "Les microbes sont trop petits pour être vus à l’œil nu."
       },
       {
        "q": "Un microbe pathogène…",
        "options": [
         "provoque une maladie",
         "fabrique le yaourt",
         "est toujours un virus"
        ],
        "answer": 0,
        "why": "**Pathogène** = qui provoque une maladie. Beaucoup de microbes sont inoffensifs ou utiles."
       }
      ]
     }
    ]
   },
   {
    "fr": "Classification des microbes",
    "ar": "تصنيف الميكروبات",
    "blocks": [
     {
      "type": "map",
      "title": null,
      "root": {
       "icon": "🦠",
       "fr": "Les microbes",
       "ar": "الميكروبات"
      },
      "branches": [
       {
        "icon": "🔬",
        "fr": "Les protozoaires",
        "ar": "الأوليات",
        "note": "**Unicellulaires avec noyau.**",
        "children": [
         {
          "fr": "Exemple",
          "ar": "",
          "note": "Plasmodium, responsable du paludisme."
         }
        ],
        "color": "#8b5cf6"
       },
       {
        "icon": "🧫",
        "fr": "Les bactéries",
        "ar": "البكتيريا",
        "note": "**Unicellulaires sans noyau.** Elles se multiplient par **division simple** (scissiparité).",
        "children": [
         {
          "fr": "Exemple",
          "ar": "",
          "note": "Bacille de Koch (tuberculose)."
         }
        ],
        "color": "#10b981"
       },
       {
        "icon": "🍄",
        "fr": "Les champignons microscopiques",
        "ar": "الفطريات المجهرية",
        "note": "**Levures** : unicellulaires, multiplication par **bourgeonnement**. **Moisissures** : formées de filaments, multiplication par **sporulation** (spores).",
        "children": [],
        "color": "#f59e0b"
       },
       {
        "icon": "🧬",
        "fr": "Les virus",
        "ar": "الفيروسات",
        "note": "**Non cellulaires**, **parasites obligatoires** : ils se multiplient seulement **à l’intérieur de cellules vivantes**.",
        "children": [
         {
          "fr": "Exemples",
          "ar": "",
          "note": "Virus de la grippe, VIH."
         }
        ],
        "color": "#ef4444"
       }
      ]
     },
     {
      "type": "cards",
      "title": "Vocabulaire à retenir",
      "items": [
       {
        "front": "Bourgeonnement",
        "back": "Mode de multiplication des **levures**."
       },
       {
        "front": "Sporulation",
        "back": "Mode de multiplication des **moisissures**."
       },
       {
        "front": "Scissiparité",
        "back": "Mode de multiplication des **bactéries** (division simple)."
       },
       {
        "front": "Parasite obligatoire",
        "back": "Le virus a **besoin d’une cellule vivante** pour se multiplier."
       }
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "Quel microbe n’est pas formé de cellules ?",
        "options": [
         "La bactérie",
         "Le virus",
         "La levure"
        ],
        "answer": 1,
        "why": "Le **virus** n’est pas une cellule : il a besoin d’une cellule hôte."
       },
       {
        "q": "Les antibiotiques sont efficaces contre…",
        "options": [
         "les bactéries",
         "les virus",
         "tous les microbes"
        ],
        "answer": 0,
        "why": "Les antibiotiques agissent sur les **bactéries**, pas sur les virus."
       }
      ]
     }
    ]
   },
   {
    "fr": "Le pouvoir pathogène",
    "ar": "القدرة الإمراضية",
    "blocks": [
     {
      "type": "points",
      "title": null,
      "items": [
       "Un microbe est **pathogène** quand il provoque une maladie. Voici ce qui le rend dangereux : (ما يجعل الميكروب خطيرا)"
      ]
     },
     {
      "type": "map",
      "title": null,
      "root": {
       "icon": "☠️",
       "fr": "Pouvoir pathogène",
       "ar": "القدرة الإمراضية"
      },
      "branches": [
       {
        "icon": "⚡",
        "fr": "Multiplication rapide",
        "ar": "التكاثر السريع",
        "note": "Le microbe devient très nombreux en peu de temps.",
        "children": []
       },
       {
        "icon": "🌱",
        "fr": "Développement rapide",
        "ar": "النمو السريع",
        "note": "Il s’installe et se développe vite dans l’organisme.",
        "children": []
       },
       {
        "icon": "☠️",
        "fr": "Sécrétion de toxines",
        "ar": "إفراز السموم",
        "note": "Les **toxines** sont des substances qui empoisonnent les cellules de l’hôte.",
        "children": []
       },
       {
        "icon": "🛡️",
        "fr": "Présence d’une capsule",
        "ar": "وجود محفظة",
        "note": "La **capsule** protège la bactérie contre la **phagocytose**.",
        "children": []
       }
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "La capsule d’une bactérie la protège contre…",
        "options": [
         "les phagocytes",
         "la lumière",
         "le froid seulement"
        ],
        "answer": 0,
        "why": "La capsule gêne les phagocytes qui essaient de l’englober."
       }
      ]
     }
    ]
   }
  ]
 },
 "immune": {
  "fr": "Le système immunitaire",
  "ar": "الجهاز المناعي",
  "icon": "🛡️",
  "color": "#3b82f6",
  "paragraphs": [
   {
    "fr": "L’immunité naturelle (non spécifique)",
    "ar": "المناعة الطبيعية",
    "blocks": [
     {
      "type": "points",
      "title": null,
      "items": [
       "Elle est **immédiate**, **identique contre tous les microbes** et présente dès la naissance. (فورية وغير نوعية)"
      ]
     },
     {
      "type": "map",
      "title": null,
      "root": {
       "icon": "🛡️",
       "fr": "Immunité naturelle",
       "ar": "المناعة الطبيعية"
      },
      "branches": [
       {
        "icon": "🧱",
        "fr": "Barrières mécaniques",
        "ar": "الحواجز الميكانيكية",
        "note": "**Peau** et **muqueuses** : elles empêchent les microbes d’entrer.",
        "children": []
       },
       {
        "icon": "🧪",
        "fr": "Barrières chimiques",
        "ar": "الحواجز الكيميائية",
        "note": "**Sueur, larmes, salive, acidité de l’estomac** : elles détruisent ou freinent les microbes.",
        "children": [],
        "color": "#06b6d4"
       },
       {
        "icon": "🔥",
        "fr": "Réaction inflammatoire",
        "ar": "التفاعل الالتهابي",
        "note": "Rougeur, chaleur, gonflement, douleur : le **plasma** et les **globules blancs** sortent des capillaires vers le lieu de l’infection.",
        "children": [],
        "color": "#ef4444"
       },
       {
        "icon": "🍽️",
        "fr": "Phagocytose",
        "ar": "البلعمة",
        "note": "Les **phagocytes** (polynucléaires, macrophages) **englobent** et **digèrent** les microbes.",
        "children": [],
        "color": "#f59e0b"
       }
      ]
     },
     {
      "type": "flow",
      "title": "Les étapes de la phagocytose",
      "steps": [
       {
        "icon": "🧲",
        "fr": "Adhésion",
        "ar": "الالتصاق",
        "note": "Le phagocyte se **fixe** sur le microbe."
       },
       {
        "icon": "🫧",
        "fr": "Ingestion",
        "ar": "الابتلاع",
        "note": "Il l’**englobe** avec ses pseudopodes : le microbe est dans une vacuole."
       },
       {
        "icon": "🧪",
        "fr": "Digestion",
        "ar": "الهضم",
        "note": "Les **enzymes** détruisent le microbe."
       },
       {
        "icon": "🗑️",
        "fr": "Rejet des déchets",
        "ar": "طرح الفضلات",
        "note": "Les déchets sont rejetés à l’extérieur de la cellule."
       }
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "La phagocytose est réalisée par…",
        "options": [
         "les phagocytes",
         "les anticorps",
         "les hématies"
        ],
        "answer": 0,
        "why": "Les **phagocytes** (macrophages, polynucléaires) englobent les microbes."
       },
       {
        "q": "L’immunité naturelle est…",
        "options": [
         "spécifique d’un seul microbe",
         "non spécifique : la même contre tous les microbes"
        ],
        "answer": 1,
        "why": "Elle agit de la même façon contre **tous** les microbes."
       }
      ]
     }
    ]
   },
   {
    "fr": "L’immunité acquise (spécifique)",
    "ar": "المناعة المكتسبة",
    "blocks": [
     {
      "type": "points",
      "title": null,
      "items": [
       "Elle se déclenche si l’immunité naturelle **ne suffit pas**. Elle est **lente** mais **efficace** et **spécifique**. (تتدخل عند فشل المناعة الطبيعية)",
       "Un **antigène** est toute substance étrangère qui déclenche une réponse immunitaire. (مولّد المضاد)",
       "Elle fait intervenir des **lymphocytes** (B et T), qui sont des globules blancs."
      ]
     },
     {
      "type": "flow",
      "title": "Réponse à médiation humorale",
      "steps": [
       {
        "icon": "🦠",
        "fr": "Un antigène pénètre",
        "ar": "دخول مولّد المضاد",
        "note": "Par exemple une bactérie ou sa toxine."
       },
       {
        "icon": "🔎",
        "fr": "Les lymphocytes B reconnaissent l’antigène",
        "ar": "التعرف",
        "note": "Chaque lymphocyte B reconnaît **un antigène précis**."
       },
       {
        "icon": "➕",
        "fr": "Activation et multiplication",
        "ar": "التنشيط والتكاثر",
        "note": "Les lymphocytes B choisis se **multiplient**."
       },
       {
        "icon": "🏭",
        "fr": "Transformation en plasmocytes",
        "ar": "التحول إلى بلازميات",
        "note": "Les **plasmocytes** fabriquent les anticorps."
       },
       {
        "icon": "🔱",
        "fr": "Production d’anticorps",
        "ar": "إنتاج الأجسام المضادة",
        "note": "Protéines en forme de **Y**, libérées dans le sang."
       },
       {
        "icon": "🧲",
        "fr": "Neutralisation de l’antigène",
        "ar": "تعطيل مولّد المضاد",
        "note": "Anticorps + antigène forment un **complexe immun**, éliminé ensuite par les **phagocytes**."
       }
      ]
     },
     {
      "type": "compare",
      "title": "Deux types de réponse spécifique",
      "cols": [
       "Médiation humorale",
       "Médiation cellulaire"
      ],
      "rows": [
       {
        "label": "Cellules clés",
        "cells": [
         "Lymphocytes B → plasmocytes",
         "Lymphocytes T cytotoxiques"
        ]
       },
       {
        "label": "Armes",
        "cells": [
         "Anticorps dans le sang",
         "Cellules T qui détruisent directement"
        ]
       },
       {
        "label": "Cibles",
        "cells": [
         "Microbes libres et toxines",
         "Cellules de l’organisme infectées (par des virus)"
        ]
       }
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "Les anticorps sont fabriqués par…",
        "options": [
         "les plasmocytes",
         "les hématies",
         "les neurones"
        ],
        "answer": 0,
        "why": "Les lymphocytes B deviennent des **plasmocytes** qui sécrètent les anticorps."
       },
       {
        "q": "Les anticorps ont la forme de la lettre…",
        "options": [
         "Y",
         "O",
         "S"
        ],
        "answer": 0,
        "why": "Les anticorps sont des protéines en forme de **Y**."
       }
      ]
     }
    ]
   },
   {
    "fr": "Propriétés de la réponse immunitaire humorale",
    "ar": "خصائص الاستجابة المناعية الخلطية",
    "blocks": [
     {
      "type": "cards",
      "title": "Quatre propriétés à retenir",
      "items": [
       {
        "front": "Spécifique",
        "back": "Les anticorps attaquent **uniquement** l’antigène qui a provoqué leur production."
       },
       {
        "front": "Acquise",
        "back": "Les anticorps apparaissent **après** la pénétration de l’antigène."
       },
       {
        "front": "Tardive",
        "back": "Elle **n’est pas immédiate** : il faut du temps pour produire les anticorps."
       },
       {
        "front": "Mémoire immunitaire",
        "back": "Au **2ᵉ contact** avec le même antigène, la réponse est **plus rapide et plus forte** (lymphocytes mémoire)."
       }
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "Lors d’un deuxième contact avec le même antigène, la réponse est…",
        "options": [
         "plus rapide et plus forte",
         "identique à la première",
         "impossible"
        ],
        "answer": 0,
        "why": "C’est la **mémoire immunitaire**, base du principe de la vaccination."
       }
      ]
     }
    ]
   },
   {
    "fr": "Les organes du système immunitaire",
    "ar": "أعضاء الجهاز المناعي",
    "blocks": [
     {
      "type": "map",
      "title": null,
      "root": {
       "icon": "🫀",
       "fr": "Organes immunitaires",
       "ar": "الأعضاء المناعية"
      },
      "branches": [
       {
        "icon": "🦴",
        "fr": "Moelle osseuse",
        "ar": "نخاع العظم",
        "note": "Elle **fabrique les globules blancs**. Les lymphocytes B y arrivent à maturité.",
        "children": []
       },
       {
        "icon": "🫁",
        "fr": "Thymus",
        "ar": "الغدة السعترية",
        "note": "Les **lymphocytes T** y arrivent à maturité.",
        "children": [],
        "color": "#06b6d4"
       },
       {
        "icon": "🔵",
        "fr": "Ganglions lymphatiques",
        "ar": "العقد اللمفاوية",
        "note": "Ils **filtrent la lymphe** : les lymphocytes y rencontrent les antigènes.",
        "children": [],
        "color": "#f59e0b"
       },
       {
        "icon": "🟣",
        "fr": "Rate",
        "ar": "الطحال",
        "note": "Elle **filtre le sang** et abrite des lymphocytes.",
        "children": [],
        "color": "#8b5cf6"
       }
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "Où les lymphocytes T arrivent-ils à maturité ?",
        "options": [
         "Dans le thymus",
         "Dans la rate",
         "Dans l’estomac"
        ],
        "answer": 0,
        "why": "Le **thymus** est l’école des lymphocytes T."
       }
      ]
     }
    ]
   },
   {
    "fr": "Aider le système immunitaire",
    "ar": "دعم الجهاز المناعي",
    "blocks": [
     {
      "type": "compare",
      "title": "Moyens préventifs et curatifs",
      "cols": [
       "Principe",
       "Type"
      ],
      "rows": [
       {
        "label": "Asepsie",
        "cells": [
         "Éviter l’arrivée des microbes (matériel stérile, lieux propres)",
         "Préventif"
        ]
       },
       {
        "label": "Antisepsie",
        "cells": [
         "Détruire les microbes d’une **plaie** avec un antiseptique",
         "Préventif"
        ]
       },
       {
        "label": "Vaccination",
        "cells": [
         "Injecter un **antigène affaibli ou inactivé** : il stimule la production d’anticorps et de cellules mémoire",
         "Préventif"
        ]
       },
       {
        "label": "Sérothérapie",
        "cells": [
         "Injecter un **sérum contenant des anticorps spécifiques** : effet immédiat mais de courte durée",
         "Curatif"
        ]
       },
       {
        "label": "Antibiotiques",
        "cells": [
         "Produits par des micro-organismes : ils **bloquent la multiplication des bactéries** (inutiles contre les virus)",
         "Curatif"
        ]
       },
       {
        "label": "Sulfamides",
        "cells": [
         "Substances **de synthèse** qui bloquent la multiplication des bactéries",
         "Curatif"
        ]
       }
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "Un vaccin sert à…",
        "options": [
         "préparer le système immunitaire avant l’infection",
         "tuer les bactéries déjà installées",
         "remplacer les globules rouges"
        ],
        "answer": 0,
        "why": "Le vaccin provoque une première réponse sans maladie, et crée une **mémoire immunitaire**."
       },
       {
        "q": "Les antibiotiques sont efficaces contre…",
        "options": [
         "les bactéries",
         "les virus"
        ],
        "answer": 0,
        "why": "Ils **n’agissent pas sur les virus**."
       }
      ]
     }
    ]
   }
  ]
 },
 "dysfunction": {
  "fr": "Dysfonctionnements immunitaires",
  "ar": "اختلالات الجهاز المناعي",
  "icon": "⚠️",
  "color": "#f97316",
  "paragraphs": [
   {
    "fr": "L’allergie",
    "ar": "الحساسية",
    "blocks": [
     {
      "type": "points",
      "title": null,
      "items": [
       "L’**allergie** est une **réponse immunitaire exagérée** provoquée par un **allergène** habituellement toléré par la plupart des personnes. (استجابة مناعية مفرطة تجاه مادة عادة ما تكون غير ضارة)",
       "Allergènes fréquents : pollen, acariens, poils d’animaux, certains aliments ou médicaments."
      ]
     },
     {
      "type": "flow",
      "title": "Mécanisme de l’allergie",
      "steps": [
       {
        "icon": "🌼",
        "fr": "Allergène",
        "ar": "مادة مثيرة للحساسية",
        "note": "Substance habituellement **tolérée**."
       },
       {
        "icon": "1️⃣",
        "fr": "Phase de sensibilisation (1ʳᵉ entrée)",
        "ar": "مرحلة التحسيس",
        "note": "**Sans symptômes.** L’organisme fabrique des anticorps **IgE** qui se fixent sur des cellules appelées **mastocytes**."
       },
       {
        "icon": "2️⃣",
        "fr": "Phase d’activation (2ᵉ entrée)",
        "ar": "مرحلة التنشيط",
        "note": "L’allergène se fixe sur les **IgE** des mastocytes : les mastocytes sont **activés**."
       },
       {
        "icon": "💧",
        "fr": "Libération d’histamine",
        "ar": "إفراز الهيستامين",
        "note": "Les mastocytes libèrent de l’**histamine**."
       },
       {
        "icon": "🤧",
        "fr": "Crise allergique",
        "ar": "أزمة الحساسية",
        "note": "Éternuements, démangeaisons, rougeurs, difficultés respiratoires. Dans les cas graves : **choc anaphylactique** (urgence)."
       }
      ]
     },
     {
      "type": "points",
      "title": "Que faire ?",
      "items": [
       "**Éviter** l’allergène connu.",
       "**Consulter un médecin** : il peut prescrire un traitement (par exemple des antihistaminiques).",
       "Dans une crise grave : appeler les **urgences**."
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "Pendant la phase de sensibilisation…",
        "options": [
         "il n’y a pas de symptômes",
         "la crise allergique est maximale",
         "l’organisme ne réagit pas du tout"
        ],
        "answer": 0,
        "why": "La 1ʳᵉ entrée de l’allergène **prépare** l’organisme (production d’IgE) **sans symptômes**."
       },
       {
        "q": "Quelle substance libérée par les mastocytes provoque les symptômes ?",
        "options": [
         "L’histamine",
         "Le glucose",
         "L’insuline"
        ],
        "answer": 0,
        "why": "L’**histamine** provoque démangeaisons, gonflements, éternuements…"
       }
      ]
     }
    ]
   },
   {
    "fr": "Le sida et le VIH",
    "ar": "السيدا وفيروس VIH",
    "blocks": [
     {
      "type": "map",
      "title": null,
      "root": {
       "icon": "🎗️",
       "fr": "VIH / Sida",
       "ar": "فيروس نقص المناعة البشرية / السيدا"
      },
      "branches": [
       {
        "icon": "🧬",
        "fr": "Le VIH",
        "ar": "فيروس VIH",
        "note": "**Virus de l’Immunodéficience Humaine.** Il infecte et détruit les **lymphocytes T4**, cellules clés de l’immunité.",
        "children": []
       },
       {
        "icon": "📉",
        "fr": "Conséquence",
        "ar": "النتيجة",
        "note": "**Immunodéficience** : l’organisme ne se défend plus. Des **maladies opportunistes** apparaissent : c’est le stade **sida**.",
        "children": [],
        "color": "#ef4444"
       },
       {
        "icon": "🚫",
        "fr": "Modes de transmission",
        "ar": "طرق العدوى",
        "note": "Le VIH se transmet par :",
        "children": [
         {
          "fr": "Rapports sexuels non protégés",
          "ar": "علاقات جنسية غير محمية",
          "note": null
         },
         {
          "fr": "Sang contaminé",
          "ar": "دم ملوث",
          "note": "Transfusion, seringues ou objets tranchants contaminés."
         },
         {
          "fr": "De la mère à l’enfant",
          "ar": "من الأم إلى الجنين",
          "note": "Pendant la grossesse, l’accouchement ou l’allaitement."
         }
        ],
        "color": "#f59e0b"
       },
       {
        "icon": "🛡️",
        "fr": "Prévention",
        "ar": "الوقاية",
        "note": "**Préservatif**, **contrôle du sang** des donneurs, **matériel à usage unique** ou stérilisé, **dépistage**.",
        "children": [],
        "color": "#10b981"
       }
      ]
     },
     {
      "type": "cards",
      "title": "Ne pas confondre",
      "items": [
       {
        "front": "Séropositif",
        "back": "Personne **infectée par le VIH** : son sang contient des anticorps anti-VIH. Elle peut ne présenter **aucun symptôme**."
       },
       {
        "front": "Sida",
        "back": "**Stade avancé** de l’infection : l’immunité est très affaiblie et des **maladies opportunistes** apparaissent."
       }
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "Le VIH se transmet par une poignée de main.",
        "options": [
         "Vrai",
         "Faux"
        ],
        "answer": 1,
        "why": "Faux : le VIH ne se transmet **pas** par une poignée de main, un baiser, un repas partagé ou une piqûre de moustique."
       },
       {
        "q": "Le VIH détruit surtout…",
        "options": [
         "les lymphocytes T4",
         "les globules rouges",
         "les neurones"
        ],
        "answer": 0,
        "why": "Les **lymphocytes T4** coordonnent la défense : sans eux, l’immunité s’effondre."
       }
      ]
     }
    ]
   }
  ]
 },
 "transfusion": {
  "fr": "La transfusion sanguine",
  "ar": "فصائل الدم ونقل الدم",
  "icon": "🩸",
  "color": "#dc2626",
  "paragraphs": [
   {
    "fr": "Les groupes sanguins du système ABO",
    "ar": "فصائل الدم في النظام ABO",
    "blocks": [
     {
      "type": "points",
      "title": null,
      "items": [
       "Les **globules rouges** (hématies) portent des molécules appelées **agglutinogènes** (A ou B). (مولّدات اللصق)",
       "Le **plasma** contient des anticorps appelés **agglutinines** (anti-A, anti-B). (راصّات)",
       "Un individu n’a **jamais** dans son plasma l’agglutinine qui correspond à son propre agglutinogène."
      ]
     },
     {
      "type": "compare",
      "title": "Tableau des groupes sanguins",
      "cols": [
       "Agglutinogènes (hématies)",
       "Agglutinines (plasma)"
      ],
      "rows": [
       {
        "label": "Groupe A",
        "cells": [
         "A",
         "anti-B"
        ]
       },
       {
        "label": "Groupe B",
        "cells": [
         "B",
         "anti-A"
        ]
       },
       {
        "label": "Groupe AB",
        "cells": [
         "A et B",
         "aucune"
        ]
       },
       {
        "label": "Groupe O",
        "cells": [
         "aucun",
         "anti-A et anti-B"
        ]
       }
      ]
     },
     {
      "type": "points",
      "title": "Le système Rhésus",
      "items": [
       "Le **facteur Rhésus** : une personne est **Rh+** si elle porte l’antigène Rh sur ses hématies, **Rh−** sinon.",
       "On écrit alors le groupe complet : **A+**, **O−**, etc."
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "Un sujet du groupe A possède dans son plasma l’agglutinine…",
        "options": [
         "anti-A",
         "anti-B",
         "anti-A et anti-B"
        ],
        "answer": 1,
        "why": "Il porte l’agglutinogène A, donc il fabrique l’agglutinine **anti-B**."
       },
       {
        "q": "Quel groupe n’a aucun agglutinogène sur ses hématies ?",
        "options": [
         "AB",
         "O",
         "A"
        ],
        "answer": 1,
        "why": "Le groupe **O** : aucun agglutinogène, mais deux agglutinines."
       }
      ]
     }
    ]
   },
   {
    "fr": "Compatibilité et accidents transfusionnels",
    "ar": "التوافق والحوادث التحاقنية",
    "blocks": [
     {
      "type": "points",
      "title": null,
      "items": [
       "**Agglutination** : si les hématies du **donneur** portent un agglutinogène (ex. A) et que le **receveur** a l’agglutinine correspondante (anti-A), les hématies se collent : c’est un **accident transfusionnel grave**. (تلزّن)",
       "Règle : le plasma du receveur ne doit contenir **aucune agglutinine** dirigée contre les agglutinogènes du donneur."
      ]
     },
     {
      "type": "abo",
      "title": "Simulateur de transfusion"
     },
     {
      "type": "compare",
      "title": "Qui peut donner à qui ? (système ABO)",
      "cols": [
       "Peut donner à"
      ],
      "rows": [
       {
        "label": "Donneur O",
        "cells": [
         "O, A, B et AB (**donneur universel**)"
        ]
       },
       {
        "label": "Donneur A",
        "cells": [
         "A et AB"
        ]
       },
       {
        "label": "Donneur B",
        "cells": [
         "B et AB"
        ]
       },
       {
        "label": "Donneur AB",
        "cells": [
         "AB seulement"
        ]
       }
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "Quel groupe est donneur universel (système ABO) ?",
        "options": [
         "O",
         "AB",
         "A"
        ],
        "answer": 0,
        "why": "Le groupe **O** n’a aucun agglutinogène : aucune agglutinine du receveur ne peut l’attaquer."
       },
       {
        "q": "Un receveur du groupe AB peut recevoir du sang…",
        "options": [
         "de tous les groupes ABO",
         "seulement du groupe AB",
         "seulement du groupe O"
        ],
        "answer": 0,
        "why": "Il n’a **aucune agglutinine** dans son plasma : c’est le **receveur universel** (ABO)."
       }
      ]
     }
    ]
   },
   {
    "fr": "Le don de sang",
    "ar": "التبرع بالدم",
    "blocks": [
     {
      "type": "points",
      "title": null,
      "items": [
       "Le **don de sang** sauve des vies : accidents, opérations, hémorragies, maladies du sang. (يُنقذ الأرواح)",
       "Le sang du donneur est **contrôlé** (groupe sanguin, recherche du VIH et d’autres infections) avant toute transfusion.",
       "Le don est **volontaire**, **gratuit** et **anonyme**.",
       "Le donneur doit être **en bonne santé** : renseigne-toi auprès d’un centre de transfusion sanguine."
      ]
     },
     {
      "type": "check",
      "items": [
       {
        "q": "Pourquoi contrôle-t-on le sang d’un donneur ?",
        "options": [
         "Pour garantir la sécurité du receveur",
         "Pour changer son groupe sanguin",
         "Pour le rendre plus rouge"
        ],
        "answer": 0,
        "why": "Le contrôle évite de transmettre des maladies (VIH, hépatites…) et les accidents de compatibilité."
       }
      ]
     }
    ]
   }
  ]
 }
};
