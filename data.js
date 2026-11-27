"use strict";

/*
    ================================================================
    FRANÇAIS PROFOND
    INITIAL FRENCH LEARNING DATABASE
    ================================================================

    IMPORTANT:
    - Exactly 20 initial Main Cards are defined here.
    - Do not put application logic here.
    - The application imports this variable from index.html.
    - User modifications are subsequently stored in LocalStorage.
*/

const FRENCH_LEARNING_DATA = [

    /* ============================================================
       01 — APPRÉHENDER
    ============================================================ */

    {
        id: "fr_001",
        word: "appréhender",
        partOfSpeech: "verbe",
        level: "Avancé",

        definition: {
            fr: "Comprendre ou saisir quelque chose intellectuellement ; selon le contexte, ressentir de l'inquiétude face à une situation à venir.",
            ar: "يَفهم أو يستوعب شيئًا فكريًا؛ وقد يعني حسب السياق أن يشعر بالقلق أو الخوف من موقف قادم.",
            english: "To understand or grasp something; also to anticipate something with apprehension."
        },

        derivatives: [
            {
                word: "appréhension",
                partOfSpeech: "nom féminin",
                meaning: "Sentiment de crainte ou d'inquiétude devant ce qui pourrait arriver.",
                ar: "تخوّف، قلق أو رهبة مما قد يحدث."
            },
            {
                word: "appréhensible",
                partOfSpeech: "adjectif",
                meaning: "Qui peut être compris ou saisi par l'esprit.",
                ar: "قابل للفهم أو الاستيعاب."
            },
            {
                word: "appréhender intellectuellement",
                partOfSpeech: "locution",
                meaning: "Saisir une notion par la réflexion.",
                ar: "استيعاب فكرة من خلال التفكير."
            }
        ],

        synonyms: [
            {
                word: "comprendre",
                ar: "يفهم"
            },
            {
                word: "saisir",
                ar: "يستوعب، يدرك"
            },
            {
                word: "concevoir",
                ar: "يتصور، يفهم"
            },
            {
                word: "craindre",
                ar: "يخشى، يخاف"
            }
        ],

        antonyms: [
            {
                word: "ignorer",
                ar: "يجهل، يتجاهل"
            },
            {
                word: "négliger",
                ar: "يهمل"
            },
            {
                word: "rassurer",
                ar: "يطمئن"
            }
        ],

        dialogue: [
            {
                speaker: "Claire",
                fr: "Comment appréhendes-tu cette nouvelle responsabilité ?",
                ar: "كيف تنظر إلى هذه المسؤولية الجديدة؟ وهل تشعر بالقلق منها؟"
            },
            {
                speaker: "Thomas",
                fr: "Je l'appréhende avec sérieux, mais pas nécessairement avec peur.",
                ar: "أتعامل معها بجدية، لكن ليس بالضرورة بخوف."
            },
            {
                speaker: "Claire",
                fr: "C'est important de bien appréhender les enjeux avant d'agir.",
                ar: "من المهم أن نفهم الرهانات جيدًا قبل التصرف."
            },
            {
                speaker: "Thomas",
                fr: "Justement, j'essaie de comprendre toutes les conséquences possibles.",
                ar: "بالضبط، أحاول فهم جميع النتائج المحتملة."
            },
            {
                speaker: "Claire",
                fr: "Tu appréhendes donc surtout la réaction de l'équipe ?",
                ar: "إذن أنت تخشى خصوصًا رد فعل الفريق؟"
            },
            {
                speaker: "Thomas",
                fr: "Oui, j'ai une certaine appréhension à ce sujet.",
                ar: "نعم، لدي قدر من القلق بشأن ذلك."
            },
            {
                speaker: "Claire",
                fr: "Une fois que tu auras appréhendé le problème dans son ensemble, ce sera plus simple.",
                ar: "بمجرد أن تستوعب المشكلة ككل، سيصبح الأمر أسهل."
            },
            {
                speaker: "Thomas",
                fr: "C'est exactement ce que j'espère.",
                ar: "هذا بالضبط ما آمله."
            }
        ],

        contexts: [
            {
                title: "Comprendre une notion",
                example: "Les étudiants doivent appréhender la complexité du phénomène.",
                ar: "يجب على الطلاب أن يستوعبوا تعقيد الظاهرة.",
                note: "Ici, appréhender signifie comprendre."
            },
            {
                title: "Craindre un événement",
                example: "Elle appréhende son entretien d'embauche.",
                ar: "هي تشعر بالرهبة من مقابلة العمل.",
                note: "Ici, le verbe exprime une inquiétude."
            },
            {
                title: "Analyser une réalité",
                example: "Il faut appréhender le problème dans sa globalité.",
                ar: "يجب فهم المشكلة في شموليتها."
            },
            {
                title: "Anticiper une difficulté",
                example: "Nous appréhendons déjà les difficultés logistiques.",
                ar: "نحن نتوقع بالفعل الصعوبات اللوجستية."
            },
            {
                title: "Registre académique",
                example: "Cette méthode permet d'appréhender la question sous plusieurs angles.",
                ar: "تسمح هذه الطريقة بدراسة المسألة من عدة زوايا.",
                note: "Usage fréquent dans les textes universitaires."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "Dans « Il appréhende la situation dans sa globalité », que signifie appréhender ?",
                options: [
                    "Comprendre la situation dans son ensemble",
                    "Refuser de regarder la situation",
                    "Oublier les détails de la situation",
                    "Rendre la situation plus difficile"
                ],
                answer: "Comprendre la situation dans son ensemble"
            },
            {
                type: "choice",
                question: "Dans « Elle appréhende son examen », quel sens domine ?",
                options: [
                    "Elle le craint ou le redoute",
                    "Elle l'a déjà réussi",
                    "Elle ne sait pas qu'il existe",
                    "Elle souhaite l'annuler"
                ],
                answer: "Elle le craint ou le redoute"
            },
            {
                type: "choice",
                question: "Quel nom appartient directement à la famille de appréhender ?",
                options: [
                    "appréhension",
                    "compréhension",
                    "ignorance",
                    "attention"
                ],
                answer: "appréhension"
            },
            {
                type: "choice",
                question: "Quel terme est le plus proche de appréhender au sens de comprendre ?",
                options: [
                    "saisir",
                    "ignorer",
                    "éviter",
                    "détruire"
                ],
                answer: "saisir"
            },
            {
                type: "choice",
                question: "Quelle phrase utilise appréhender dans un registre académique naturel ?",
                options: [
                    "Cette théorie permet d'appréhender le phénomène sous plusieurs angles.",
                    "Cette théorie permet de manger le phénomène.",
                    "Cette théorie permet d'oublier le phénomène.",
                    "Cette théorie permet de supprimer le phénomène."
                ],
                answer: "Cette théorie permet d'appréhender le phénomène sous plusieurs angles."
            }
        ]
    },

    /* ============================================================
       02 — SUSCITER
    ============================================================ */

    {
        id: "fr_002",
        word: "susciter",
        partOfSpeech: "verbe",
        level: "Avancé",

        definition: {
            fr: "Faire naître, provoquer ou éveiller un sentiment, une réaction, un intérêt ou un événement.",
            ar: "يُثير أو يُنشئ أو يُسبب شعورًا أو رد فعل أو اهتمامًا أو حدثًا.",
            english: "To arouse, provoke or generate a reaction, feeling or interest."
        },

        derivatives: [
            {
                word: "stimulation",
                partOfSpeech: "nom",
                meaning: "Action qui provoque ou encourage une réaction.",
                ar: "تحفيز أو تنشيط."
            },
            {
                word: "suscitation",
                partOfSpeech: "nom",
                meaning: "Action de faire apparaître ou naître quelque chose.",
                ar: "إثارة أو إحداث شيء."
            },
            {
                word: "suscité",
                partOfSpeech: "participe passé",
                meaning: "Qui a été provoqué ou créé.",
                ar: "الذي تم إثارته أو إحداثه."
            }
        ],

        synonyms: [
            {
                word: "provoquer",
                ar: "يسبب، يثير"
            },
            {
                word: "déclencher",
                ar: "يطلق، يتسبب في"
            },
            {
                word: "éveiller",
                ar: "يوقظ، يثير"
            }
        ],

        antonyms: [
            {
                word: "étouffer",
                ar: "يخنق، يكبت"
            },
            {
                word: "inhiber",
                ar: "يعيق، يكبح"
            },
            {
                word: "décourager",
                ar: "يثبط"
            }
        ],

        dialogue: [
            {
                speaker: "Nadia",
                fr: "La nouvelle campagne a suscité beaucoup d'intérêt.",
                ar: "الحملة الجديدة أثارت اهتمامًا كبيرًا."
            },
            {
                speaker: "Julien",
                fr: "Oui, mais elle a aussi suscité quelques critiques.",
                ar: "نعم، لكنها أثارت أيضًا بعض الانتقادات."
            },
            {
                speaker: "Nadia",
                fr: "C'est souvent le cas lorsqu'une idée est innovante.",
                ar: "غالبًا ما يحدث ذلك عندما تكون الفكرة مبتكرة."
            },
            {
                speaker: "Julien",
                fr: "Elle a surtout suscité un débat intéressant.",
                ar: "لقد أثارت خصوصًا نقاشًا مثيرًا للاهتمام."
            },
            {
                speaker: "Nadia",
                fr: "Le débat a suscité de nouvelles propositions.",
                ar: "النقاش أدى إلى ظهور مقترحات جديدة."
            },
            {
                speaker: "Julien",
                fr: "Et certaines propositions pourraient être adoptées.",
                ar: "وبعض المقترحات قد يتم اعتمادها."
            },
            {
                speaker: "Nadia",
                fr: "C'est exactement le type de réaction que nous voulions susciter.",
                ar: "هذا بالضبط نوع رد الفعل الذي أردنا إثارته."
            },
            {
                speaker: "Julien",
                fr: "Dans ce cas, la campagne a atteint son objectif.",
                ar: "في هذه الحالة، حققت الحملة هدفها."
            }
        ],

        contexts: [
            {
                title: "Intérêt",
                example: "Cette exposition suscite la curiosité du public.",
                ar: "هذا المعرض يثير فضول الجمهور."
            },
            {
                title: "Émotion",
                example: "Son discours a suscité beaucoup d'émotion.",
                ar: "خطابه أثار الكثير من المشاعر."
            },
            {
                title: "Débat",
                example: "La réforme suscite un débat national.",
                ar: "الإصلاح يثير نقاشًا وطنيًا."
            },
            {
                title: "Réaction négative",
                example: "Cette décision a suscité de nombreuses critiques.",
                ar: "هذا القرار أثار العديد من الانتقادات."
            },
            {
                title: "Création d'une opportunité",
                example: "L'innovation peut susciter de nouvelles collaborations.",
                ar: "يمكن للابتكار أن يؤدي إلى تعاونات جديدة."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "Que signifie principalement « susciter » ?",
                options: [
                    "Provoquer ou faire naître quelque chose",
                    "Supprimer quelque chose",
                    "Cacher quelque chose",
                    "Mesurer quelque chose"
                ],
                answer: "Provoquer ou faire naître quelque chose"
            },
            {
                type: "choice",
                question: "Quel mot est proche de « susciter l'intérêt » ?",
                options: [
                    "éveiller l'intérêt",
                    "détruire l'intérêt",
                    "ignorer l'intérêt",
                    "interdire l'intérêt"
                ],
                answer: "éveiller l'intérêt"
            },
            {
                type: "choice",
                question: "Quelle expression est naturelle ?",
                options: [
                    "susciter un débat",
                    "susciter une chaise",
                    "susciter une fenêtre",
                    "susciter une couleur"
                ],
                answer: "susciter un débat"
            },
            {
                type: "choice",
                question: "Quel verbe peut être un antonyme contextuel de susciter une réaction ?",
                options: [
                    "inhiber",
                    "déclencher",
                    "éveiller",
                    "provoquer"
                ],
                answer: "inhiber"
            },
            {
                type: "choice",
                question: "La phrase « Le discours a suscité une vive émotion » signifie que le discours...",
                options: [
                    "a provoqué une forte émotion",
                    "a supprimé toute émotion",
                    "n'a provoqué aucune réaction",
                    "a caché une émotion"
                ],
                answer: "a provoqué une forte émotion"
            }
        ]
    },

    /* ============================================================
       03 — ÉBAUCHER
    ============================================================ */

    {
        id: "fr_003",
        word: "ébaucher",
        partOfSpeech: "verbe",
        level: "Avancé",

        definition: {
            fr: "Commencer à élaborer quelque chose sans lui donner encore sa forme définitive ; réaliser une première esquisse.",
            ar: "يبدأ في إعداد أو صياغة شيء دون إعطائه شكله النهائي؛ يرسم مسودة أولية.",
            english: "To sketch out, outline or begin developing something."
        },

        derivatives: [
            {
                word: "ébauche",
                partOfSpeech: "nom féminin",
                meaning: "Première version encore incomplète d'une œuvre ou d'un projet.",
                ar: "مسودة أو صيغة أولية غير مكتملة."
            },
            {
                word: "ébauché",
                partOfSpeech: "adjectif",
                meaning: "Commencé mais pas encore achevé.",
                ar: "بدأ لكنه لم يكتمل."
            },
            {
                word: "ébauchage",
                partOfSpeech: "nom masculin",
                meaning: "Action de réaliser une première forme.",
                ar: "عملية إعداد الشكل الأولي."
            }
        ],

        synonyms: [
            {
                word: "esquisser",
                ar: "يرسم مخططًا أوليًا"
            },
            {
                word: "amorcer",
                ar: "يبدأ"
            },
            {
                word: "entreprendre",
                ar: "يشرع في"
            }
        ],

        antonyms: [
            {
                word: "achever",
                ar: "يُكمل"
            },
            {
                word: "finaliser",
                ar: "يُنهي ويضع اللمسات الأخيرة"
            },
            {
                word: "perfectionner",
                ar: "يُحسّن ويتقن"
            }
        ],

        dialogue: [
            {
                speaker: "Paul",
                fr: "As-tu déjà ébauché le rapport ?",
                ar: "هل بدأت بالفعل في إعداد التقرير؟"
            },
            {
                speaker: "Sarah",
                fr: "Oui, j'ai ébauché les trois premières parties.",
                ar: "نعم، أعددت مسودة للأجزاء الثلاثة الأولى."
            },
            {
                speaker: "Paul",
                fr: "Tu as donc déjà une structure générale.",
                ar: "إذن لديك بالفعل هيكل عام."
            },
            {
                speaker: "Sarah",
                fr: "Exactement, mais beaucoup de détails restent à ajouter.",
                ar: "بالضبط، لكن ما زالت هناك تفاصيل كثيرة يجب إضافتها."
            },
            {
                speaker: "Paul",
                fr: "Tu pourrais me montrer ton ébauche ?",
                ar: "هل يمكنك أن تريني مسودتك؟"
            },
            {
                speaker: "Sarah",
                fr: "Bien sûr, mais ne la considère pas comme une version définitive.",
                ar: "بالطبع، لكن لا تعتبرها نسخة نهائية."
            },
            {
                speaker: "Paul",
                fr: "Je veux seulement comprendre ton approche.",
                ar: "أريد فقط أن أفهم منهجك."
            },
            {
                speaker: "Sarah",
                fr: "Dans ce cas, cette première ébauche devrait suffire.",
                ar: "في هذه الحالة، ينبغي أن تكون هذه المسودة الأولى كافية."
            }
        ],

        contexts: [
            {
                title: "Projet professionnel",
                example: "L'équipe a ébauché un nouveau plan stratégique.",
                ar: "بدأ الفريق في إعداد خطة استراتيجية جديدة."
            },
            {
                title: "Texte",
                example: "L'auteur a ébauché le premier chapitre.",
                ar: "أعد الكاتب مسودة الفصل الأول."
            },
            {
                title: "Dessin",
                example: "L'artiste ébauche rapidement les silhouettes.",
                ar: "يرسم الفنان الخطوط الأولية للأشكال بسرعة."
            },
            {
                title: "Discours",
                example: "Elle a ébauché les grandes lignes de son intervention.",
                ar: "وضعت الخطوط العريضة لمداخلتها."
            },
            {
                title: "Solution",
                example: "Les chercheurs ont ébauché une solution au problème.",
                ar: "وضع الباحثون تصورًا أوليًا لحل المشكلة."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "Une ébauche est généralement...",
                options: [
                    "une première version incomplète",
                    "une version définitivement terminée",
                    "une erreur sans rapport",
                    "une copie exacte"
                ],
                answer: "une première version incomplète"
            },
            {
                type: "choice",
                question: "Quel verbe est proche de « ébaucher un projet » ?",
                options: [
                    "esquisser",
                    "détruire",
                    "achever",
                    "abandonner"
                ],
                answer: "esquisser"
            },
            {
                type: "choice",
                question: "Quel mot appartient à la même famille ?",
                options: [
                    "ébauche",
                    "échec",
                    "évasion",
                    "évidence"
                ],
                answer: "ébauche"
            },
            {
                type: "choice",
                question: "Quel verbe exprime plutôt l'étape opposée à ébaucher ?",
                options: [
                    "finaliser",
                    "amorcer",
                    "esquisser",
                    "commencer"
                ],
                answer: "finaliser"
            },
            {
                type: "choice",
                question: "« Il a ébauché une réponse » signifie qu'il a...",
                options: [
                    "commencé à formuler une réponse",
                    "refusé de répondre définitivement",
                    "oublié la question",
                    "supprimé la réponse"
                ],
                answer: "commencé à formuler une réponse"
            }
        ]
    },

    /* ============================================================
       04 — DÉCOULER
    ============================================================ */

    {
        id: "fr_004",
        word: "découler",
        partOfSpeech: "verbe",
        level: "Avancé",

        definition: {
            fr: "Être la conséquence logique ou naturelle de quelque chose ; provenir d'une cause ou d'une situation.",
            ar: "ينتج أو ينبثق عن شيء آخر؛ يكون نتيجة منطقية أو طبيعية لسبب أو وضع معين.",
            english: "To result from, stem from or follow logically from something."
        },

        derivatives: [
            {
                word: "découlant",
                partOfSpeech: "participe présent",
                meaning: "Qui résulte directement de quelque chose.",
                ar: "الناتج مباشرة عن شيء."
            },
            {
                word: "découlé",
                partOfSpeech: "participe passé",
                meaning: "Qui est résulté d'une situation antérieure.",
                ar: "الذي نتج عن وضع سابق."
            }
        ],

        synonyms: [
            {
                word: "résulter",
                ar: "ينتج عن"
            },
            {
                word: "provenir",
                ar: "ينشأ من"
            },
            {
                word: "dériver",
                ar: "ينبثق عن"
            }
        ],

        antonyms: [
            {
                word: "précéder",
                ar: "يسبق"
            },
            {
                word: "provoquer",
                ar: "يسبب"
            }
        ],

        dialogue: [
            {
                speaker: "Marc",
                fr: "Pourquoi cette mesure a-t-elle été adoptée ?",
                ar: "لماذا تم اعتماد هذا الإجراء؟"
            },
            {
                speaker: "Inès",
                fr: "Elle découle directement des résultats de l'étude.",
                ar: "إنها ناتجة مباشرة عن نتائج الدراسة."
            },
            {
                speaker: "Marc",
                fr: "Donc cette décision n'est pas indépendante.",
                ar: "إذن هذا القرار ليس مستقلًا."
            },
            {
                speaker: "Inès",
                fr: "Non, elle découle d'une série d'observations.",
                ar: "لا، بل نتجت عن سلسلة من الملاحظات."
            },
            {
                speaker: "Marc",
                fr: "Quelles conséquences en découlent ?",
                ar: "ما النتائج التي تترتب عليها؟"
            },
            {
                speaker: "Inès",
                fr: "Plusieurs changements organisationnels pourraient en découler.",
                ar: "قد تترتب عليها عدة تغييرات تنظيمية."
            },
            {
                speaker: "Marc",
                fr: "Cela signifie que d'autres décisions suivront.",
                ar: "هذا يعني أن قرارات أخرى ستتبعها."
            },
            {
                speaker: "Inès",
                fr: "Exactement, elles découleront de la même analyse.",
                ar: "بالضبط، ستنتج عن التحليل نفسه."
            }
        ],

        contexts: [
            {
                title: "Conséquence",
                example: "Cette décision découle d'une analyse approfondie.",
                ar: "هذا القرار ناتج عن تحليل معمق."
            },
            {
                title: "Droit",
                example: "Les obligations qui découlent du contrat doivent être respectées.",
                ar: "يجب احترام الالتزامات الناتجة عن العقد."
            },
            {
                title: "Science",
                example: "Cette conclusion découle des données observées.",
                ar: "هذا الاستنتاج ناتج عن البيانات المرصودة."
            },
            {
                title: "Organisation",
                example: "De nouvelles procédures découlent de cette réforme.",
                ar: "إجراءات جديدة تترتب على هذا الإصلاح."
            },
            {
                title: "Logique",
                example: "Une contradiction découle de son raisonnement.",
                ar: "ينتج تناقض عن منطقه."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "« Une conséquence découle d'une cause » signifie qu'elle...",
                options: [
                    "résulte de cette cause",
                    "précède cette cause",
                    "ignore cette cause",
                    "supprime cette cause"
                ],
                answer: "résulte de cette cause"
            },
            {
                type: "choice",
                question: "Quel verbe est proche de « découler de » ?",
                options: [
                    "résulter de",
                    "éviter",
                    "précéder",
                    "empêcher"
                ],
                answer: "résulter de"
            },
            {
                type: "choice",
                question: "Quelle phrase est correcte ?",
                options: [
                    "Cette décision découle des résultats.",
                    "Cette décision découle une chaise.",
                    "Cette décision découle demain.",
                    "Cette décision découle silencieusement une porte."
                ],
                answer: "Cette décision découle des résultats."
            },
            {
                type: "choice",
                question: "Que signifie « les conséquences qui en découlent » ?",
                options: [
                    "les conséquences qui en résultent",
                    "les conséquences qui disparaissent",
                    "les conséquences qui précèdent",
                    "les conséquences qui sont ignorées"
                ],
                answer: "les conséquences qui en résultent"
            },
            {
                type: "choice",
                question: "Dans un texte académique, « découler de » indique souvent...",
                options: [
                    "une relation de conséquence ou de dérivation",
                    "une relation de couleur",
                    "une relation de lieu",
                    "une relation de possession"
                ],
                answer: "une relation de conséquence ou de dérivation"
            }
        ]
    },

    /* ============================================================
       05 — PRÉVALOIR
    ============================================================ */

    {
        id: "fr_005",
        word: "prévaloir",
        partOfSpeech: "verbe",
        level: "Très avancé",

        definition: {
            fr: "L'emporter, être dominant ou s'imposer ; être considéré comme plus important ou plus valable qu'autre chose.",
            ar: "يسود أو يتغلب أو يفرض نفسه؛ يكون أكثر أهمية أو اعتبارًا من شيء آخر.",
            english: "To prevail, dominate or take precedence."
        },

        derivatives: [
            {
                word: "prévalence",
                partOfSpeech: "nom féminin",
                meaning: "Fréquence ou importance dominante d'un phénomène.",
                ar: "انتشار أو شيوع ظاهرة."
            },
            {
                word: "prévalent",
                partOfSpeech: "adjectif",
                meaning: "Qui est dominant ou largement répandu.",
                ar: "سائد أو منتشر على نطاق واسع."
            },
            {
                word: "prépondérant",
                partOfSpeech: "adjectif",
                meaning: "Qui possède une influence ou une importance supérieure.",
                ar: "ذو أهمية أو تأثير أكبر."
            }
        ],

        synonyms: [
            {
                word: "l'emporter",
                ar: "يتغلب، ينتصر"
            },
            {
                word: "dominer",
                ar: "يسيطر، يسود"
            },
            {
                word: "s'imposer",
                ar: "يفرض نفسه"
            }
        ],

        antonyms: [
            {
                word: "céder",
                ar: "يتنازل، يرضخ"
            },
            {
                word: "disparaître",
                ar: "يختفي"
            },
            {
                word: "s'effacer",
                ar: "يتراجع، يتلاشى"
            }
        ],

        dialogue: [
            {
                speaker: "Élodie",
                fr: "Quelle solution devrait prévaloir selon toi ?",
                ar: "برأيك، أي حل ينبغي أن يسود؟"
            },
            {
                speaker: "Antoine",
                fr: "Je pense que la solution la plus durable finira par prévaloir.",
                ar: "أعتقد أن الحل الأكثر استدامة سينتهي به الأمر إلى فرض نفسه."
            },
            {
                speaker: "Élodie",
                fr: "Même si elle est plus coûteuse au départ ?",
                ar: "حتى لو كانت أكثر تكلفة في البداية؟"
            },
            {
                speaker: "Antoine",
                fr: "Oui, parce que l'efficacité à long terme doit prévaloir.",
                ar: "نعم، لأن الفعالية على المدى الطويل يجب أن تكون لها الأولوية."
            },
            {
                speaker: "Élodie",
                fr: "Il faut donc déterminer quel critère doit prévaloir.",
                ar: "إذن يجب تحديد المعيار الذي ينبغي أن تكون له الأولوية."
            },
            {
                speaker: "Antoine",
                fr: "Exactement, sinon le débat restera sans conclusion.",
                ar: "بالضبط، وإلا فسيظل النقاش بلا نتيجة."
            },
            {
                speaker: "Élodie",
                fr: "Dans ce cas, la qualité devrait prévaloir sur la rapidité.",
                ar: "في هذه الحالة، ينبغي أن تكون الجودة أهم من السرعة."
            },
            {
                speaker: "Antoine",
                fr: "Je suis d'accord avec ce principe.",
                ar: "أتفق مع هذا المبدأ."
            }
        ],

        contexts: [
            {
                title: "Priorité",
                example: "Dans cette situation, la sécurité doit prévaloir.",
                ar: "في هذه الحالة يجب أن تكون السلامة هي الأولوية."
            },
            {
                title: "Conflit",
                example: "Le compromis a finalement prévalu.",
                ar: "في النهاية، ساد الحل التوفيقي."
            },
            {
                title: "Opinion",
                example: "Son argument a prévalu dans le débat.",
                ar: "حجته تغلبت في النقاش."
            },
            {
                title: "Droit",
                example: "Le principe de précaution doit prévaloir.",
                ar: "يجب أن يسود مبدأ الحيطة."
            },
            {
                title: "Analyse sociale",
                example: "Certaines tendances prévalent encore dans la société.",
                ar: "لا تزال بعض الاتجاهات سائدة في المجتمع."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "Que signifie « prévaloir » ?",
                options: [
                    "l'emporter ou être dominant",
                    "disparaître complètement",
                    "refuser une idée",
                    "changer de lieu"
                ],
                answer: "l'emporter ou être dominant"
            },
            {
                type: "choice",
                question: "« La sécurité doit prévaloir » signifie que la sécurité doit...",
                options: [
                    "être prioritaire",
                    "être oubliée",
                    "être supprimée",
                    "être secondaire"
                ],
                answer: "être prioritaire"
            },
            {
                type: "choice",
                question: "Quel mot est proche de prévaloir ?",
                options: [
                    "s'imposer",
                    "céder",
                    "s'effacer",
                    "disparaître"
                ],
                answer: "s'imposer"
            },
            {
                type: "choice",
                question: "Quel terme appartient à la même famille ?",
                options: [
                    "prévalence",
                    "prévision",
                    "préférence",
                    "prévention"
                ],
                answer: "prévalence"
            },
            {
                type: "choice",
                question: "« L'intérêt général doit prévaloir sur les intérêts particuliers » signifie que...",
                options: [
                    "l'intérêt général doit avoir la priorité",
                    "les intérêts particuliers doivent toujours gagner",
                    "aucun intérêt ne compte",
                    "les intérêts particuliers doivent disparaître"
                ],
                answer: "l'intérêt général doit avoir la priorité"
            }
        ]
    },

    /* ============================================================
       06 — ENTRETENIR
    ============================================================ */

    {
        id: "fr_006",
        word: "entretenir",
        partOfSpeech: "verbe",
        level: "Avancé",

        definition: {
            fr: "Maintenir quelque chose en bon état ; maintenir une relation, un sentiment ou une situation ; également avoir une conversation formelle avec quelqu'un.",
            ar: "يحافظ على شيء في حالة جيدة؛ يحافظ على علاقة أو شعور أو وضع؛ ويعني أيضًا إجراء مقابلة أو محادثة رسمية.",
            english: "To maintain, preserve, sustain; also to interview or converse formally."
        },

        derivatives: [
            {
                word: "entretien",
                partOfSpeech: "nom masculin",
                meaning: "Action de maintenir ; conversation ou interview.",
                ar: "صيانة؛ مقابلة؛ محادثة."
            },
            {
                word: "entretenu",
                partOfSpeech: "adjectif",
                meaning: "Maintenu en bon état.",
                ar: "مُعتنى به ومحافظ عليه."
            },
            {
                word: "entretenable",
                partOfSpeech: "adjectif",
                meaning: "Qui peut être maintenu ou conservé.",
                ar: "قابل للصيانة أو المحافظة عليه."
            }
        ],

        synonyms: [
            {
                word: "maintenir",
                ar: "يحافظ على"
            },
            {
                word: "préserver",
                ar: "يحافظ على، يصون"
            },
            {
                word: "conserver",
                ar: "يحافظ على"
            }
        ],

        antonyms: [
            {
                word: "négliger",
                ar: "يهمل"
            },
            {
                word: "détériorer",
                ar: "يفسد، يتلف"
            }
        ],

        dialogue: [
            {
                speaker: "Léa",
                fr: "Tu entretiens encore cette vieille voiture ?",
                ar: "هل ما زلت تعتني بهذه السيارة القديمة؟"
            },
            {
                speaker: "Marc",
                fr: "Oui, je l'entretiens régulièrement.",
                ar: "نعم، أصونها بانتظام."
            },
            {
                speaker: "Léa",
                fr: "C'est important si tu veux la garder longtemps.",
                ar: "هذا مهم إذا أردت الاحتفاظ بها مدة طويلة."
            },
            {
                speaker: "Marc",
                fr: "J'essaie aussi d'entretenir de bonnes relations avec le mécanicien.",
                ar: "وأحاول أيضًا الحفاظ على علاقة جيدة مع الميكانيكي."
            },
            {
                speaker: "Léa",
                fr: "Tu as donc un véritable entretien préventif.",
                ar: "إذن لديك صيانة وقائية حقيقية."
            },
            {
                speaker: "Marc",
                fr: "Exactement, cela évite beaucoup de problèmes.",
                ar: "بالضبط، فهذا يمنع الكثير من المشاكل."
            },
            {
                speaker: "Léa",
                fr: "Tu as également un entretien professionnel demain, non ?",
                ar: "لديك أيضًا مقابلة مهنية غدًا، أليس كذلك؟"
            },
            {
                speaker: "Marc",
                fr: "Oui, un entretien d'embauche à neuf heures.",
                ar: "نعم، مقابلة توظيف في التاسعة."
            }
        ],

        contexts: [
            {
                title: "Maintenance",
                example: "Il faut entretenir régulièrement la machine.",
                ar: "يجب صيانة الآلة بانتظام."
            },
            {
                title: "Relation",
                example: "Ils entretiennent une relation de confiance.",
                ar: "يحافظون على علاقة قائمة على الثقة."
            },
            {
                title: "Sentiment",
                example: "Cette habitude entretient la motivation.",
                ar: "هذه العادة تحافظ على الدافعية."
            },
            {
                title: "Interview",
                example: "J'ai un entretien avec le directeur.",
                ar: "لدي مقابلة مع المدير."
            },
            {
                title: "Entretien matériel",
                example: "L'entretien du bâtiment coûte cher.",
                ar: "صيانة المبنى مكلفة."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "Dans « entretenir une machine », entretenir signifie...",
                options: [
                    "la maintenir en bon état",
                    "la vendre immédiatement",
                    "la déplacer",
                    "la détruire"
                ],
                answer: "la maintenir en bon état"
            },
            {
                type: "choice",
                question: "« Entretenir une relation » signifie...",
                options: [
                    "maintenir la relation",
                    "rompre la relation",
                    "ignorer la relation",
                    "cacher la relation"
                ],
                answer: "maintenir la relation"
            },
            {
                type: "choice",
                question: "Quel mot est directement lié à entretenir ?",
                options: [
                    "entretien",
                    "entente",
                    "entrée",
                    "entreprise"
                ],
                answer: "entretien"
            },
            {
                type: "choice",
                question: "« Un entretien d'embauche » est...",
                options: [
                    "une interview professionnelle",
                    "une réparation automobile",
                    "un cours de langue",
                    "un examen médical"
                ],
                answer: "une interview professionnelle"
            },
            {
                type: "choice",
                question: "Quel verbe est l'opposé contextuel de entretenir une relation ?",
                options: [
                    "négliger",
                    "préserver",
                    "maintenir",
                    "conserver"
                ],
                answer: "négliger"
            }
        ]
    },

    /* ============================================================
       07 — SURMONTER
    ============================================================ */

    {
        id: "fr_007",
        word: "surmonter",
        partOfSpeech: "verbe",
        level: "Avancé",

        definition: {
            fr: "Réussir à vaincre une difficulté, un obstacle, une émotion ou une épreuve.",
            ar: "يتغلب على صعوبة أو عقبة أو شعور أو محنة وينجح في تجاوزها.",
            english: "To overcome a difficulty, obstacle or emotional challenge."
        },

        derivatives: [
            {
                word: "surmontable",
                partOfSpeech: "adjectif",
                meaning: "Qui peut être surmonté.",
                ar: "قابل للتغلب عليه."
            },
            {
                word: "surmonté",
                partOfSpeech: "adjectif",
                meaning: "Qui a été vaincu ou dépassé.",
                ar: "تم التغلب عليه أو تجاوزه."
            }
        ],

        synonyms: [
            {
                word: "vaincre",
                ar: "يهزم، يتغلب على"
            },
            {
                word: "dépasser",
                ar: "يتجاوز"
            },
            {
                word: "triompher de",
                ar: "ينتصر على"
            }
        ],

        antonyms: [
            {
                word: "subir",
                ar: "يعاني، يخضع لـ"
            },
            {
                word: "succomber",
                ar: "يستسلم"
            },
            {
                word: "abandonner",
                ar: "يستسلم، يتخلى"
            }
        ],

        dialogue: [
            {
                speaker: "Nora",
                fr: "Comment as-tu réussi à surmonter cette période difficile ?",
                ar: "كيف تمكنت من تجاوز تلك الفترة الصعبة؟"
            },
            {
                speaker: "Karim",
                fr: "J'ai avancé progressivement, sans chercher une solution immédiate.",
                ar: "تقدمت تدريجيًا دون البحث عن حل فوري."
            },
            {
                speaker: "Nora",
                fr: "Tu penses donc que le temps aide à surmonter les difficultés ?",
                ar: "إذن تعتقد أن الوقت يساعد على تجاوز الصعوبات؟"
            },
            {
                speaker: "Karim",
                fr: "Le temps aide, mais le soutien des autres est également essentiel.",
                ar: "الوقت يساعد، لكن دعم الآخرين ضروري أيضًا."
            },
            {
                speaker: "Nora",
                fr: "Certaines épreuves semblent pourtant insurmontables.",
                ar: "مع ذلك، تبدو بعض المحن غير قابلة للتجاوز."
            },
            {
                speaker: "Karim",
                fr: "Elles peuvent sembler ainsi au début.",
                ar: "قد تبدو كذلك في البداية."
            },
            {
                speaker: "Nora",
                fr: "Et ensuite ?",
                ar: "وماذا بعد ذلك؟"
            },
            {
                speaker: "Karim",
                fr: "On découvre parfois qu'elles sont plus surmontables qu'on ne le pensait.",
                ar: "نكتشف أحيانًا أنها أسهل في التجاوز مما كنا نعتقد."
            }
        ],

        contexts: [
            {
                title: "Difficulté",
                example: "Elle a surmonté de nombreux obstacles.",
                ar: "تغلبت على العديد من العقبات."
            },
            {
                title: "Émotion",
                example: "Il a surmonté sa peur de parler en public.",
                ar: "تغلب على خوفه من التحدث أمام الجمهور."
            },
            {
                title: "Maladie",
                example: "Il a surmonté une longue période de convalescence.",
                ar: "تجاوز فترة نقاهة طويلة."
            },
            {
                title: "Échec",
                example: "Elle a surmonté son échec et a recommencé.",
                ar: "تجاوزت فشلها وبدأت من جديد."
            },
            {
                title: "Obstacle professionnel",
                example: "L'entreprise a surmonté la crise.",
                ar: "تجاوزت الشركة الأزمة."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "Surmonter une difficulté signifie...",
                options: [
                    "réussir à la dépasser",
                    "la provoquer",
                    "la cacher",
                    "l'aggraver volontairement"
                ],
                answer: "réussir à la dépasser"
            },
            {
                type: "choice",
                question: "Quel adjectif signifie « qui peut être surmonté » ?",
                options: [
                    "surmontable",
                    "surmontant",
                    "survenant",
                    "surchargeable"
                ],
                answer: "surmontable"
            },
            {
                type: "choice",
                question: "Quel verbe est proche de surmonter ?",
                options: [
                    "dépasser",
                    "subir",
                    "céder",
                    "ignorer"
                ],
                answer: "dépasser"
            },
            {
                type: "choice",
                question: "« Surmonter sa peur » signifie...",
                options: [
                    "réussir à vaincre sa peur",
                    "augmenter sa peur",
                    "cacher sa peur aux autres",
                    "oublier la peur sans agir"
                ],
                answer: "réussir à vaincre sa peur"
            },
            {
                type: "choice",
                question: "Quel terme représente l'idée opposée à surmonter une épreuve ?",
                options: [
                    "succomber",
                    "triompher",
                    "dépasser",
                    "vaincre"
                ],
                answer: "succomber"
            }
        ]
    },

    /* ============================================================
       08 — S'AVÉRER
    ============================================================ */

    {
        id: "fr_008",
        word: "s'avérer",
        partOfSpeech: "verbe pronominal",
        level: "Avancé",

        definition: {
            fr: "Se révéler vrai, exact ou conforme à la réalité après vérification ou expérience.",
            ar: "يتبين أنه صحيح أو حقيقي أو مطابق للواقع بعد التحقق أو التجربة.",
            english: "To turn out to be, prove to be."
        },

        derivatives: [
            {
                word: "avéré",
                partOfSpeech: "adjectif",
                meaning: "Dont la réalité ou la vérité est établie.",
                ar: "ثابت أو مؤكد."
            },
            {
                word: "vérité avérée",
                partOfSpeech: "locution",
                meaning: "Vérité établie par des faits.",
                ar: "حقيقة مثبتة بالوقائع."
            }
        ],

        synonyms: [
            {
                word: "se révéler",
                ar: "يتبين"
            },
            {
                word: "se montrer",
                ar: "يتضح"
            },
            {
                word: "se confirmer",
                ar: "يتأكد"
            }
        ],

        antonyms: [
            {
                word: "se démentir",
                ar: "يتبين أنه خاطئ"
            },
            {
                word: "s'infirmer",
                ar: "يفقد صحته أو يتبين بطلانه"
            }
        ],

        dialogue: [
            {
                speaker: "Hugo",
                fr: "Le projet s'est-il avéré rentable ?",
                ar: "هل تبين أن المشروع مربح؟"
            },
            {
                speaker: "Emma",
                fr: "Oui, il s'est avéré plus rentable que prévu.",
                ar: "نعم، تبين أنه أكثر ربحية مما كان متوقعًا."
            },
            {
                speaker: "Hugo",
                fr: "Les premières estimations étaient donc prudentes.",
                ar: "إذن كانت التقديرات الأولى حذرة."
            },
            {
                speaker: "Emma",
                fr: "Exactement, certaines hypothèses se sont avérées trop pessimistes.",
                ar: "بالضبط، تبين أن بعض الافتراضات كانت متشائمة جدًا."
            },
            {
                speaker: "Hugo",
                fr: "Et le risque initial ?",
                ar: "وماذا عن الخطر الأولي؟"
            },
            {
                speaker: "Emma",
                fr: "Il s'est avéré moins important que nous le pensions.",
                ar: "تبين أنه أقل أهمية مما كنا نعتقد."
            },
            {
                speaker: "Hugo",
                fr: "C'est une bonne surprise.",
                ar: "إنها مفاجأة جيدة."
            },
            {
                speaker: "Emma",
                fr: "Oui, mais il faut attendre davantage de données pour confirmer cette tendance.",
                ar: "نعم، لكن يجب انتظار المزيد من البيانات لتأكيد هذا الاتجاه."
            }
        ],

        contexts: [
            {
                title: "Résultat",
                example: "La solution s'est avérée efficace.",
                ar: "تبين أن الحل فعال."
            },
            {
                title: "Hypothèse",
                example: "Son hypothèse s'est avérée exacte.",
                ar: "تبين أن فرضيته صحيحة."
            },
            {
                title: "Risque",
                example: "Le risque s'est avéré moins élevé que prévu.",
                ar: "تبين أن الخطر أقل مما كان متوقعًا."
            },
            {
                title: "Personne",
                example: "Il s'est avéré être un excellent négociateur.",
                ar: "تبين أنه مفاوض ممتاز."
            },
            {
                title: "Projet",
                example: "Cette stratégie s'est avérée difficile à appliquer.",
                ar: "تبين أن تطبيق هذه الاستراتيجية صعب."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "« S'avérer efficace » signifie...",
                options: [
                    "se révéler efficace",
                    "devenir inutile immédiatement",
                    "être interdit",
                    "être ignoré"
                ],
                answer: "se révéler efficace"
            },
            {
                type: "choice",
                question: "Quel adjectif appartient à la même famille ?",
                options: [
                    "avéré",
                    "avancé",
                    "averti",
                    "avisé"
                ],
                answer: "avéré"
            },
            {
                type: "choice",
                question: "Quelle phrase est correcte ?",
                options: [
                    "La méthode s'est avérée efficace.",
                    "La méthode a avéré efficace.",
                    "La méthode s'est avérée une efficacité.",
                    "La méthode avérée s'est efficacement."
                ],
                answer: "La méthode s'est avérée efficace."
            },
            {
                type: "choice",
                question: "Un fait avéré est un fait...",
                options: [
                    "établi comme vrai",
                    "totalement imaginaire",
                    "encore impossible à vérifier",
                    "volontairement caché"
                ],
                answer: "établi comme vrai"
            },
            {
                type: "choice",
                question: "Quel verbe exprime une idée opposée à « s'avérer exact » ?",
                options: [
                    "se démentir",
                    "se confirmer",
                    "se révéler",
                    "se montrer"
                ],
                answer: "se démentir"
            }
        ]
    },

    /* ============================================================
       09 — DISSIPER
    ============================================================ */

    {
        id: "fr_009",
        word: "dissiper",
        partOfSpeech: "verbe",
        level: "Avancé",

        definition: {
            fr: "Faire disparaître progressivement quelque chose, notamment un doute, une inquiétude, une confusion ou un nuage.",
            ar: "يبدد أو يزيل تدريجيًا شيئًا مثل الشك أو القلق أو الارتباك أو السحاب.",
            english: "To dispel, dissipate or make something gradually disappear."
        },

        derivatives: [
            {
                word: "dissipation",
                partOfSpeech: "nom féminin",
                meaning: "Action de faire disparaître ou de se disperser.",
                ar: "تبديد أو تشتت."
            },
            {
                word: "dissipé",
                partOfSpeech: "adjectif",
                meaning: "Qui a disparu ou qui est très dispersé.",
                ar: "متبدد أو مشتت."
            }
        ],

        synonyms: [
            {
                word: "disperser",
                ar: "يشتت، يبدد"
            },
            {
                word: "écarter",
                ar: "يبعد، يزيل"
            },
            {
                word: "éclaircir",
                ar: "يوضح، يزيل الغموض"
            }
        ],

        antonyms: [
            {
                word: "accumuler",
                ar: "يراكم"
            },
            {
                word: "renforcer",
                ar: "يقوي"
            },
            {
                word: "entretenir",
                ar: "يحافظ على"
            }
        ],

        dialogue: [
            {
                speaker: "Amine",
                fr: "Cette explication a-t-elle dissipé tes doutes ?",
                ar: "هل أزال هذا الشرح شكوكك؟"
            },
            {
                speaker: "Lucie",
                fr: "Oui, elle a dissipé une grande partie de mes inquiétudes.",
                ar: "نعم، لقد بدد جزءًا كبيرًا من مخاوفي."
            },
            {
                speaker: "Amine",
                fr: "Il restait pourtant plusieurs zones d'ombre.",
                ar: "مع ذلك، بقيت عدة نقاط غامضة."
            },
            {
                speaker: "Lucie",
                fr: "La deuxième réunion devrait les dissiper.",
                ar: "ينبغي أن تزيلها الجلسة الثانية."
            },
            {
                speaker: "Amine",
                fr: "J'espère surtout qu'elle dissipera la confusion.",
                ar: "آمل خصوصًا أن تزيل الالتباس."
            },
            {
                speaker: "Lucie",
                fr: "Avec les nouvelles informations, ce sera probablement le cas.",
                ar: "مع المعلومات الجديدة، سيكون الأمر كذلك على الأرجح."
            },
            {
                speaker: "Amine",
                fr: "Même le brouillard commence à se dissiper.",
                ar: "حتى الضباب بدأ يتبدد."
            },
            {
                speaker: "Lucie",
                fr: "La situation devient donc plus claire à tous les niveaux.",
                ar: "إذن الوضع يصبح أوضح على جميع المستويات."
            }
        ],

        contexts: [
            {
                title: "Doute",
                example: "Les preuves ont dissipé les derniers doutes.",
                ar: "الأدلة بددت آخر الشكوك."
            },
            {
                title: "Inquiétude",
                example: "Son appel a dissipé mon inquiétude.",
                ar: "مكالمته أزالت قلقي."
            },
            {
                title: "Brouillard",
                example: "Le vent a dissipé le brouillard.",
                ar: "الرياح بددت الضباب."
            },
            {
                title: "Confusion",
                example: "Une explication claire peut dissiper la confusion.",
                ar: "يمكن لشرح واضح أن يزيل الالتباس."
            },
            {
                title: "Rumeur",
                example: "Le communiqué a dissipé les rumeurs.",
                ar: "البيان بدد الشائعات."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "Dissiper un doute signifie...",
                options: [
                    "faire disparaître le doute",
                    "augmenter le doute",
                    "cacher le doute",
                    "inventer le doute"
                ],
                answer: "faire disparaître le doute"
            },
            {
                type: "choice",
                question: "Quel mot appartient à la famille de dissiper ?",
                options: [
                    "dissipation",
                    "dispersionner",
                    "discussion",
                    "distinction"
                ],
                answer: "dissipation"
            },
            {
                type: "choice",
                question: "Quel verbe est proche de dissiper dans « dissiper une confusion » ?",
                options: [
                    "éclaircir",
                    "renforcer",
                    "accumuler",
                    "entretenir"
                ],
                answer: "éclaircir"
            },
            {
                type: "choice",
                question: "Que peut-on naturellement dissiper ?",
                options: [
                    "un doute",
                    "une chaise",
                    "une adresse",
                    "un nombre"
                ],
                answer: "un doute"
            },
            {
                type: "choice",
                question: "Quel terme exprime une idée opposée à dissiper une inquiétude ?",
                options: [
                    "entretenir l'inquiétude",
                    "écarter l'inquiétude",
                    "dissiper l'inquiétude",
                    "éclaircir l'inquiétude"
                ],
                answer: "entretenir l'inquiétude"
            }
        ]
    },

    /* ============================================================
       10 — PRÉCONISER
    ============================================================ */

    {
        id: "fr_010",
        word: "préconiser",
        partOfSpeech: "verbe",
        level: "Très avancé",

        definition: {
            fr: "Recommander officiellement ou avec insistance une méthode, une solution ou une conduite jugée appropriée.",
            ar: "يوصي بشكل رسمي أو مؤكد بطريقة أو حل أو سلوك يُعتبر مناسبًا.",
            english: "To recommend, advocate or advise a particular solution."
        },

        derivatives: [
            {
                word: "préconisation",
                partOfSpeech: "nom féminin",
                meaning: "Recommandation formulée à l'issue d'une analyse.",
                ar: "توصية أو اقتراح رسمي."
            },
            {
                word: "préconisé",
                partOfSpeech: "adjectif",
                meaning: "Qui a été recommandé.",
                ar: "موصى به."
            }
        ],

        synonyms: [
            {
                word: "recommander",
                ar: "يوصي"
            },
            {
                word: "conseiller",
                ar: "ينصح"
            },
            {
                word: "proposer",
                ar: "يقترح"
            }
        ],

        antonyms: [
            {
                word: "déconseiller",
                ar: "ينصح بعدم القيام بـ"
            },
            {
                word: "proscrire",
                ar: "يحظر، يمنع"
            }
        ],

        dialogue: [
            {
                speaker: "Sophie",
                fr: "Quelle solution préconisez-vous pour réduire les coûts ?",
                ar: "ما الحل الذي توصي به لخفض التكاليف؟"
            },
            {
                speaker: "Expert",
                fr: "Je préconise d'abord une analyse détaillée des dépenses.",
                ar: "أوصي أولًا بتحليل مفصل للنفقات."
            },
            {
                speaker: "Sophie",
                fr: "Vous préconisez donc une approche progressive ?",
                ar: "إذن توصي بنهج تدريجي؟"
            },
            {
                speaker: "Expert",
                fr: "Oui, une réduction brutale pourrait être contre-productive.",
                ar: "نعم، قد يكون التخفيض المفاجئ عكسيًا."
            },
            {
                speaker: "Sophie",
                fr: "Votre rapport contient-il plusieurs préconisations ?",
                ar: "هل يحتوي تقريرك على عدة توصيات؟"
            },
            {
                speaker: "Expert",
                fr: "Oui, elles sont classées selon leur niveau de priorité.",
                ar: "نعم، وهي مرتبة حسب مستوى الأولوية."
            },
            {
                speaker: "Sophie",
                fr: "La direction suivra-t-elle ces recommandations ?",
                ar: "هل ستتبع الإدارة هذه التوصيات؟"
            },
            {
                speaker: "Expert",
                fr: "Je l'espère, car elles reposent sur des données solides.",
                ar: "آمل ذلك، لأنها تستند إلى بيانات قوية."
            }
        ],

        contexts: [
            {
                title: "Médecine",
                example: "Le médecin préconise davantage de repos.",
                ar: "يوصي الطبيب بمزيد من الراحة."
            },
            {
                title: "Entreprise",
                example: "Le consultant préconise une réorganisation.",
                ar: "يوصي المستشار بإعادة تنظيم."
            },
            {
                title: "Éducation",
                example: "Les enseignants préconisent une lecture régulière.",
                ar: "يوصي المعلمون بالقراءة المنتظمة."
            },
            {
                title: "Politique publique",
                example: "Le rapport préconise plusieurs mesures.",
                ar: "يوصي التقرير بعدة إجراءات."
            },
            {
                title: "Technique",
                example: "Le fabricant préconise cette méthode d'installation.",
                ar: "توصي الشركة المصنعة بطريقة التثبيت هذه."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "Préconiser signifie principalement...",
                options: [
                    "recommander fortement",
                    "interdire systématiquement",
                    "oublier volontairement",
                    "refuser toute solution"
                ],
                answer: "recommander fortement"
            },
            {
                type: "choice",
                question: "Quel nom correspond à préconiser ?",
                options: [
                    "préconisation",
                    "préparation",
                    "précaution",
                    "prévision"
                ],
                answer: "préconisation"
            },
            {
                type: "choice",
                question: "Quel verbe est proche de préconiser ?",
                options: [
                    "recommander",
                    "proscrire",
                    "négliger",
                    "dissiper"
                ],
                answer: "recommander"
            },
            {
                type: "choice",
                question: "« Le rapport préconise plusieurs mesures » signifie que le rapport...",
                options: [
                    "recommande plusieurs mesures",
                    "supprime plusieurs mesures",
                    "interdit plusieurs mesures",
                    "ignore plusieurs mesures"
                ],
                answer: "recommande plusieurs mesures"
            },
            {
                type: "choice",
                question: "Quel verbe exprime plutôt l'opposé de préconiser ?",
                options: [
                    "déconseiller",
                    "recommander",
                    "proposer",
                    "conseiller"
                ],
                answer: "déconseiller"
            }
        ]
    },

    /* ============================================================
       11 — ENTRAVER
    ============================================================ */

    {
        id: "fr_011",
        word: "entraver",
        partOfSpeech: "verbe",
        level: "Très avancé",

        definition: {
            fr: "Empêcher ou ralentir le développement, le mouvement ou la réalisation de quelque chose.",
            ar: "يعرقل أو يمنع أو يبطئ تطور شيء أو حركته أو تحقيقه.",
            english: "To hinder, impede or obstruct."
        },

        derivatives: [
            {
                word: "entrave",
                partOfSpeech: "nom féminin",
                meaning: "Obstacle ou élément qui empêche une action.",
                ar: "عائق أو عرقلة."
            },
            {
                word: "entravé",
                partOfSpeech: "adjectif",
                meaning: "Qui est empêché ou limité.",
                ar: "مُعرقل أو مقيّد."
            }
        ],

        synonyms: [
            {
                word: "entraver",
                ar: "يعرقل"
            },
            {
                word: "freiner",
                ar: "يُبطئ، يعرقل"
            },
            {
                word: "faire obstacle à",
                ar: "يقف عائقًا أمام"
            }
        ],

        antonyms: [
            {
                word: "faciliter",
                ar: "يسهّل"
            },
            {
                word: "favoriser",
                ar: "يعزز، يشجع"
            },
            {
                word: "accélérer",
                ar: "يسرّع"
            }
        ],

        dialogue: [
            {
                speaker: "David",
                fr: "Qu'est-ce qui entrave actuellement le projet ?",
                ar: "ما الذي يعرقل المشروع حاليًا؟"
            },
            {
                speaker: "Maya",
                fr: "Principalement le manque de ressources humaines.",
                ar: "بشكل رئيسي نقص الموارد البشرية."
            },
            {
                speaker: "David",
                fr: "Cette contrainte entrave donc notre progression.",
                ar: "إذن هذا القيد يعرقل تقدمنا."
            },
            {
                speaker: "Maya",
                fr: "Oui, et elle ralentit également les décisions.",
                ar: "نعم، كما أنه يبطئ القرارات أيضًا."
            },
            {
                speaker: "David",
                fr: "Peut-on supprimer cette entrave ?",
                ar: "هل يمكن إزالة هذا العائق؟"
            },
            {
                speaker: "Maya",
                fr: "Nous pouvons au moins en réduire l'impact.",
                ar: "يمكننا على الأقل تقليل تأثيره."
            },
            {
                speaker: "David",
                fr: "Cela faciliterait certainement la mise en œuvre.",
                ar: "هذا سيسهل بالتأكيد التنفيذ."
            },
            {
                speaker: "Maya",
                fr: "Et le projet avancerait beaucoup plus rapidement.",
                ar: "وسيتقدم المشروع بسرعة أكبر بكثير."
            }
        ],

        contexts: [
            {
                title: "Projet",
                example: "Les retards administratifs entravent le projet.",
                ar: "التأخيرات الإدارية تعرقل المشروع."
            },
            {
                title: "Liberté",
                example: "Cette règle entrave la liberté d'action.",
                ar: "هذه القاعدة تعرقل حرية التصرف."
            },
            {
                title: "Économie",
                example: "Le manque de financement entrave la croissance.",
                ar: "نقص التمويل يعرقل النمو."
            },
            {
                title: "Mouvement",
                example: "Le terrain accidenté entrave la progression.",
                ar: "الأرض الوعرة تعرقل التقدم."
            },
            {
                title: "Communication",
                example: "Les malentendus entravent le dialogue.",
                ar: "سوء الفهم يعرقل الحوار."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "Entraver signifie...",
                options: [
                    "empêcher ou ralentir",
                    "accélérer fortement",
                    "récompenser",
                    "simplifier"
                ],
                answer: "empêcher ou ralentir"
            },
            {
                type: "choice",
                question: "Quel nom vient de entraver ?",
                options: [
                    "entrave",
                    "entrée",
                    "entraînement",
                    "entente"
                ],
                answer: "entrave"
            },
            {
                type: "choice",
                question: "Quel verbe est proche de entraver ?",
                options: [
                    "freiner",
                    "favoriser",
                    "faciliter",
                    "accélérer"
                ],
                answer: "freiner"
            },
            {
                type: "choice",
                question: "Quel terme exprime l'idée opposée à entraver ?",
                options: [
                    "faciliter",
                    "empêcher",
                    "bloquer",
                    "freiner"
                ],
                answer: "faciliter"
            },
            {
                type: "choice",
                question: "« Les obstacles entravent le développement » signifie qu'ils...",
                options: [
                    "le ralentissent ou l'empêchent",
                    "le rendent automatiquement plus rapide",
                    "le financent",
                    "le remplacent"
                ],
                answer: "le ralentissent ou l'empêchent"
            }
        ]
    },

    /* ============================================================
       12 — ÉTAYER
    ============================================================ */

    {
        id: "fr_012",
        word: "étayer",
        partOfSpeech: "verbe",
        level: "Très avancé",

        definition: {
            fr: "Renforcer une idée, une affirmation ou une argumentation en lui apportant des preuves ou des éléments solides.",
            ar: "يدعم فكرة أو ادعاء أو حجة من خلال تقديم أدلة أو عناصر قوية.",
            english: "To support an argument or claim with evidence."
        },

        derivatives: [
            {
                word: "étai",
                partOfSpeech: "nom masculin",
                meaning: "Support matériel ou, au figuré, élément qui renforce une idée.",
                ar: "دعامة مادية أو معنوية."
            },
            {
                word: "étayé",
                partOfSpeech: "adjectif",
                meaning: "Soutenu par des preuves ou des arguments.",
                ar: "مدعوم بالأدلة أو الحجج."
            },
            {
                word: "étayage",
                partOfSpeech: "nom masculin",
                meaning: "Action de soutenir ou de renforcer.",
                ar: "عملية التدعيم أو الدعم."
            }
        ],

        synonyms: [
            {
                word: "soutenir",
                ar: "يدعم"
            },
            {
                word: "justifier",
                ar: "يبرر"
            },
            {
                word: "corroborer",
                ar: "يؤكد بالأدلة"
            }
        ],

        antonyms: [
            {
                word: "réfuter",
                ar: "يدحض"
            },
            {
                word: "affaiblir",
                ar: "يضعف"
            }
        ],

        dialogue: [
            {
                speaker: "Éric",
                fr: "Ton argument est intéressant, mais peux-tu l'étayer ?",
                ar: "حجتك مثيرة للاهتمام، لكن هل يمكنك دعمها؟"
            },
            {
                speaker: "Julie",
                fr: "Oui, j'ai plusieurs études qui vont dans ce sens.",
                ar: "نعم، لدي عدة دراسات تدعم هذا الاتجاه."
            },
            {
                speaker: "Éric",
                fr: "Elles permettront d'étayer ton hypothèse.",
                ar: "ستسمح بدعم فرضيتك."
            },
            {
                speaker: "Julie",
                fr: "J'ai également des données statistiques.",
                ar: "لدي أيضًا بيانات إحصائية."
            },
            {
                speaker: "Éric",
                fr: "C'est important dans un travail académique.",
                ar: "هذا مهم في العمل الأكاديمي."
            },
            {
                speaker: "Julie",
                fr: "Une affirmation non étayée reste fragile.",
                ar: "يبقى الادعاء غير المدعوم هشًا."
            },
            {
                speaker: "Éric",
                fr: "Tout à fait, surtout lorsqu'elle est controversée.",
                ar: "بالتأكيد، خصوصًا عندما يكون مثيرًا للجدل."
            },
            {
                speaker: "Julie",
                fr: "Je vais donc renforcer chaque point avec une source.",
                ar: "إذن سأدعم كل نقطة بمصدر."
            }
        ],

        contexts: [
            {
                title: "Argument",
                example: "Il faut étayer cette affirmation par des preuves.",
                ar: "يجب دعم هذا الادعاء بالأدلة."
            },
            {
                title: "Recherche",
                example: "Les résultats étayent l'hypothèse initiale.",
                ar: "النتائج تدعم الفرضية الأولية."
            },
            {
                title: "Débat",
                example: "Son opinion est solidement étayée.",
                ar: "رأيه مدعوم بقوة."
            },
            {
                title: "Rapport",
                example: "Le rapport étaye ses conclusions avec des statistiques.",
                ar: "يدعم التقرير استنتاجاته بالإحصاءات."
            },
            {
                title: "Construction",
                example: "Les ouvriers étayent le mur avant les travaux.",
                ar: "يدعم العمال الجدار بالدعائم قبل الأشغال.",
                note: "Sens concret : soutenir physiquement."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "Dans un texte académique, étayer une idée signifie...",
                options: [
                    "la soutenir avec des preuves",
                    "la supprimer",
                    "la cacher",
                    "la contredire sans argument"
                ],
                answer: "la soutenir avec des preuves"
            },
            {
                type: "choice",
                question: "Quel adjectif signifie « soutenu par des preuves » ?",
                options: [
                    "étayé",
                    "étendu",
                    "étalé",
                    "étouffé"
                ],
                answer: "étayé"
            },
            {
                type: "choice",
                question: "Quel verbe est proche de étayer ?",
                options: [
                    "corroborer",
                    "réfuter",
                    "affaiblir",
                    "nier"
                ],
                answer: "corroborer"
            },
            {
                type: "choice",
                question: "Une affirmation non étayée est généralement...",
                options: [
                    "fragile",
                    "démontrée",
                    "confirmée",
                    "établie"
                ],
                answer: "fragile"
            },
            {
                type: "choice",
                question: "Quel sens concret existe aussi pour étayer ?",
                options: [
                    "soutenir physiquement une structure",
                    "détruire une structure",
                    "peindre une structure",
                    "déplacer une structure"
                ],
                answer: "soutenir physiquement une structure"
            }
        ]
    },

    /* ============================================================
       13 — INHÉRENT
    ============================================================ */

    {
        id: "fr_013",
        word: "inhérent",
        partOfSpeech: "adjectif",
        level: "Très avancé",

        definition: {
            fr: "Qui appartient naturellement et de manière indissociable à quelque chose.",
            ar: "متأصل في الشيء وينتمي إليه بصورة طبيعية ولا تنفصل عنه.",
            english: "Inherent, intrinsic, naturally belonging to something."
        },

        derivatives: [
            {
                word: "inhérence",
                partOfSpeech: "nom féminin",
                meaning: "Caractère de ce qui est inhérent.",
                ar: "صفة الشيء المتأصل."
            },
            {
                word: "intrinsèque",
                partOfSpeech: "adjectif",
                meaning: "Qui appartient à la nature profonde d'une chose.",
                ar: "جوهري، متأصل في طبيعة الشيء."
            }
        ],

        synonyms: [
            {
                word: "intrinsèque",
                ar: "جوهري، متأصل"
            },
            {
                word: "indissociable",
                ar: "غير قابل للفصل"
            },
            {
                word: "naturel",
                ar: "طبيعي"
            }
        ],

        antonyms: [
            {
                word: "extérieur",
                ar: "خارجي"
            },
            {
                word: "accidentel",
                ar: "عرضي"
            },
            {
                word: "extrinsèque",
                ar: "خارجي، غير جوهري"
            }
        ],

        dialogue: [
            {
                speaker: "Paul",
                fr: "Le risque est-il inhérent à cette activité ?",
                ar: "هل الخطر متأصل في هذا النشاط؟"
            },
            {
                speaker: "Nina",
                fr: "Oui, certains risques sont inhérents à toute activité industrielle.",
                ar: "نعم، بعض المخاطر متأصلة في كل نشاط صناعي."
            },
            {
                speaker: "Paul",
                fr: "Cela signifie qu'on ne peut pas tous les supprimer.",
                ar: "هذا يعني أنه لا يمكن إزالة جميع المخاطر."
            },
            {
                speaker: "Nina",
                fr: "Exactement, mais on peut réduire leur probabilité.",
                ar: "بالضبط، لكن يمكن تقليل احتمال حدوثها."
            },
            {
                speaker: "Paul",
                fr: "Le problème est donc inhérent au système lui-même.",
                ar: "إذن المشكلة متأصلة في النظام نفسه."
            },
            {
                speaker: "Nina",
                fr: "Dans une certaine mesure, oui.",
                ar: "إلى حد معين، نعم."
            },
            {
                speaker: "Paul",
                fr: "Il faut alors distinguer les risques inhérents des risques accidentels.",
                ar: "إذن يجب التمييز بين المخاطر المتأصلة والمخاطر العرضية."
            },
            {
                speaker: "Nina",
                fr: "Cette distinction est essentielle pour l'analyse.",
                ar: "هذا التمييز أساسي للتحليل."
            }
        ],

        contexts: [
            {
                title: "Risque",
                example: "Le risque est inhérent à cette profession.",
                ar: "الخطر متأصل في هذه المهنة."
            },
            {
                title: "Nature",
                example: "Cette propriété est inhérente au matériau.",
                ar: "هذه الخاصية متأصلة في المادة."
            },
            {
                title: "Système",
                example: "La complexité est inhérente au système.",
                ar: "التعقيد متأصل في النظام."
            },
            {
                title: "Problème",
                example: "Cette difficulté est inhérente à la méthode.",
                ar: "هذه الصعوبة متأصلة في الطريقة."
            },
            {
                title: "Droit",
                example: "Certains droits sont inhérents à la personne humaine.",
                ar: "بعض الحقوق ملازمة للإنسان."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "Inhérent signifie...",
                options: [
                    "naturellement lié à quelque chose",
                    "totalement extérieur",
                    "temporairement ajouté",
                    "accidentellement découvert"
                ],
                answer: "naturellement lié à quelque chose"
            },
            {
                type: "choice",
                question: "Quel mot est proche de inhérent ?",
                options: [
                    "intrinsèque",
                    "extérieur",
                    "accidentel",
                    "séparé"
                ],
                answer: "intrinsèque"
            },
            {
                type: "choice",
                question: "Quel est un antonyme de inhérent ?",
                options: [
                    "extrinsèque",
                    "intrinsèque",
                    "indissociable",
                    "naturel"
                ],
                answer: "extrinsèque"
            },
            {
                type: "choice",
                question: "« Un risque inhérent au métier » signifie que le risque...",
                options: [
                    "fait naturellement partie du métier",
                    "n'a aucun rapport avec le métier",
                    "est impossible dans ce métier",
                    "a été créé hier"
                ],
                answer: "fait naturellement partie du métier"
            },
            {
                type: "choice",
                question: "Quel nom correspond à inhérent ?",
                options: [
                    "inhérence",
                    "inhabitude",
                    "influence",
                    "insertion"
                ],
                answer: "inhérence"
            }
        ]
    },

    /* ============================================================
       14 — DÉFAVORABLE
    ============================================================ */

    {
        id: "fr_014",
        word: "défavorable",
        partOfSpeech: "adjectif",
        level: "Avancé",

        definition: {
            fr: "Qui présente des conditions négatives, nuisibles ou peu avantageuses pour quelqu'un ou quelque chose.",
            ar: "غير مواتٍ أو سلبي أو غير مفيد لشخص أو شيء.",
            english: "Unfavorable, adverse, disadvantageous."
        },

        derivatives: [
            {
                word: "favorable",
                partOfSpeech: "adjectif",
                meaning: "Qui présente des conditions positives.",
                ar: "مواتٍ، إيجابي."
            },
            {
                word: "défavorablement",
                partOfSpeech: "adverbe",
                meaning: "D'une manière négative ou peu avantageuse.",
                ar: "بشكل سلبي أو غير مواتٍ."
            }
        ],

        synonyms: [
            {
                word: "adverse",
                ar: "معاكس، سلبي"
            },
            {
                word: "négatif",
                ar: "سلبي"
            },
            {
                word: "préjudiciable",
                ar: "ضار"
            }
        ],

        antonyms: [
            {
                word: "favorable",
                ar: "مواتٍ"
            },
            {
                word: "avantageux",
                ar: "مفيد، مربح"
            },
            {
                word: "propice",
                ar: "ملائم"
            }
        ],

        dialogue: [
            {
                speaker: "Romain",
                fr: "Les conditions économiques sont-elles défavorables ?",
                ar: "هل الظروف الاقتصادية غير مواتية؟"
            },
            {
                speaker: "Anna",
                fr: "Elles sont moins favorables qu'auparavant.",
                ar: "إنها أقل ملاءمة مما كانت عليه سابقًا."
            },
            {
                speaker: "Romain",
                fr: "Cela pourrait avoir des conséquences importantes.",
                ar: "قد تكون لذلك عواقب مهمة."
            },
            {
                speaker: "Anna",
                fr: "Oui, surtout pour les petites entreprises.",
                ar: "نعم، خصوصًا بالنسبة للشركات الصغيرة."
            },
            {
                speaker: "Romain",
                fr: "Le contexte actuel leur est donc défavorable.",
                ar: "إذن السياق الحالي غير مواتٍ لها."
            },
            {
                speaker: "Anna",
                fr: "Malgré cela, certaines entreprises restent performantes.",
                ar: "رغم ذلك، تظل بعض الشركات ذات أداء جيد."
            },
            {
                speaker: "Romain",
                fr: "Elles ont probablement trouvé des stratégies avantageuses.",
                ar: "ربما وجدت استراتيجيات مفيدة."
            },
            {
                speaker: "Anna",
                fr: "Exactement, elles transforment certaines contraintes en opportunités.",
                ar: "بالضبط، تحول بعض القيود إلى فرص."
            }
        ],

        contexts: [
            {
                title: "Économie",
                example: "Le contexte économique est défavorable.",
                ar: "الظروف الاقتصادية غير مواتية."
            },
            {
                title: "Météo",
                example: "Les conditions météorologiques sont défavorables.",
                ar: "الظروف الجوية غير مواتية."
            },
            {
                title: "Jugement",
                example: "Le tribunal a rendu une décision défavorable.",
                ar: "أصدرت المحكمة قرارًا غير مواتٍ."
            },
            {
                title: "Opinion",
                example: "L'enquête révèle une opinion défavorable au projet.",
                ar: "يكشف الاستطلاع عن رأي سلبي تجاه المشروع."
            },
            {
                title: "Négociation",
                example: "Nous sommes dans une position défavorable.",
                ar: "نحن في موقف غير مواتٍ."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "Défavorable signifie...",
                options: [
                    "peu avantageux ou négatif",
                    "très avantageux",
                    "totalement neutre",
                    "certain et définitif"
                ],
                answer: "peu avantageux ou négatif"
            },
            {
                type: "choice",
                question: "Quel est l'antonyme direct de défavorable ?",
                options: [
                    "favorable",
                    "adverse",
                    "préjudiciable",
                    "négatif"
                ],
                answer: "favorable"
            },
            {
                type: "choice",
                question: "Quel mot est proche de défavorable ?",
                options: [
                    "adverse",
                    "propice",
                    "avantageux",
                    "favorable"
                ],
                answer: "adverse"
            },
            {
                type: "choice",
                question: "Une décision défavorable est une décision...",
                options: [
                    "qui ne bénéficie pas à la personne concernée",
                    "qui est toujours avantageuse",
                    "qui est automatiquement annulée",
                    "qui est sans conséquence"
                ],
                answer: "qui ne bénéficie pas à la personne concernée"
            },
            {
                type: "choice",
                question: "Quel adverbe appartient à la même famille ?",
                options: [
                    "défavorablement",
                    "favorablement",
                    "finalement",
                    "directement"
                ],
                answer: "défavorablement"
            }
        ]
    },

    /* ============================================================
       15 — DÉCOUler variant — CONCILIER
    ============================================================ */

    {
        id: "fr_015",
        word: "concilier",
        partOfSpeech: "verbe",
        level: "Avancé",

        definition: {
            fr: "Faire coexister des éléments qui semblent opposés ; parvenir à un accord entre des personnes ou des intérêts différents.",
            ar: "يوفق بين عناصر تبدو متعارضة؛ أو يصل إلى اتفاق بين أشخاص أو مصالح مختلفة.",
            english: "To reconcile, harmonize or make conflicting elements coexist."
        },

        derivatives: [
            {
                word: "conciliation",
                partOfSpeech: "nom féminin",
                meaning: "Action de rapprocher des positions opposées.",
                ar: "التوفيق بين مواقف متعارضة."
            },
            {
                word: "conciliable",
                partOfSpeech: "adjectif",
                meaning: "Qui peut être rendu compatible.",
                ar: "قابل للتوفيق."
            },
            {
                word: "conciliateur",
                partOfSpeech: "nom",
                meaning: "Personne qui cherche à rapprocher des parties opposées.",
                ar: "شخص يعمل على التوفيق بين الأطراف."
            }
        ],

        synonyms: [
            {
                word: "réconcilier",
                ar: "يصالح، يوفق"
            },
            {
                word: "harmoniser",
                ar: "ينسق"
            },
            {
                word: "accorder",
                ar: "يوفق، ينسق"
            }
        ],

        antonyms: [
            {
                word: "opposer",
                ar: "يعارض"
            },
            {
                word: "diviser",
                ar: "يقسم"
            },
            {
                word: "confronter",
                ar: "يواجه"
            }
        ],

        dialogue: [
            {
                speaker: "Meriem",
                fr: "Comment concilier travail et vie personnelle ?",
                ar: "كيف يمكن التوفيق بين العمل والحياة الشخصية؟"
            },
            {
                speaker: "Louis",
                fr: "Il faut probablement mieux organiser son temps.",
                ar: "ربما يجب تنظيم الوقت بشكل أفضل."
            },
            {
                speaker: "Meriem",
                fr: "Mais certaines périodes rendent cet équilibre difficile.",
                ar: "لكن بعض الفترات تجعل هذا التوازن صعبًا."
            },
            {
                speaker: "Louis",
                fr: "C'est vrai, pourtant les deux objectifs peuvent être conciliables.",
                ar: "صحيح، ومع ذلك يمكن التوفيق بين الهدفين."
            },
            {
                speaker: "Meriem",
                fr: "Il faut donc accepter certains compromis.",
                ar: "إذن يجب قبول بعض التنازلات."
            },
            {
                speaker: "Louis",
                fr: "Exactement, la conciliation demande de la flexibilité.",
                ar: "بالضبط، التوفيق يتطلب المرونة."
            },
            {
                speaker: "Meriem",
                fr: "Cette logique fonctionne aussi dans les négociations.",
                ar: "هذا المنطق يعمل أيضًا في المفاوضات."
            },
            {
                speaker: "Louis",
                fr: "Oui, surtout lorsqu'il faut concilier plusieurs intérêts.",
                ar: "نعم، خصوصًا عندما يجب التوفيق بين عدة مصالح."
            }
        ],

        contexts: [
            {
                title: "Travail / vie privée",
                example: "Elle cherche à concilier sa carrière et sa famille.",
                ar: "تحاول التوفيق بين حياتها المهنية وأسرتها."
            },
            {
                title: "Intérêts",
                example: "Il faut concilier les intérêts des différentes parties.",
                ar: "يجب التوفيق بين مصالح الأطراف المختلفة."
            },
            {
                title: "Opinions",
                example: "Les deux points de vue semblent difficiles à concilier.",
                ar: "يبدو من الصعب التوفيق بين وجهتي النظر."
            },
            {
                title: "Style",
                example: "Cette solution concilie simplicité et efficacité.",
                ar: "هذا الحل يجمع بين البساطة والفعالية."
            },
            {
                title: "Négociation",
                example: "Les médiateurs tentent de concilier les deux camps.",
                ar: "يحاول الوسطاء التوفيق بين الطرفين."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "Concilier signifie...",
                options: [
                    "faire coexister ou rapprocher des éléments différents",
                    "séparer définitivement",
                    "ignorer les deux côtés",
                    "aggraver un conflit"
                ],
                answer: "faire coexister ou rapprocher des éléments différents"
            },
            {
                type: "choice",
                question: "Quel nom correspond à concilier ?",
                options: [
                    "conciliation",
                    "conclusion",
                    "concentration",
                    "concession"
                ],
                answer: "conciliation"
            },
            {
                type: "choice",
                question: "Quel adjectif signifie « qui peut être concilié » ?",
                options: [
                    "conciliable",
                    "conciliante",
                    "concluant",
                    "concentré"
                ],
                answer: "conciliable"
            },
            {
                type: "choice",
                question: "Quel verbe exprime une idée opposée à concilier ?",
                options: [
                    "diviser",
                    "harmoniser",
                    "accorder",
                    "réconcilier"
                ],
                answer: "diviser"
            },
            {
                type: "choice",
                question: "« Concilier efficacité et simplicité » signifie...",
                options: [
                    "obtenir les deux simultanément",
                    "sacrifier totalement l'efficacité",
                    "refuser la simplicité",
                    "opposer les deux notions"
                ],
                answer: "obtenir les deux simultanément"
            }
        ]
    },

    /* ============================================================
       16 — NUANCER
    ============================================================ */

    {
        id: "fr_016",
        word: "nuancer",
        partOfSpeech: "verbe",
        level: "Avancé",

        definition: {
            fr: "Apporter des distinctions ou des différences subtiles afin d'éviter une présentation trop simplifiée ou catégorique.",
            ar: "يضيف فروقًا دقيقة وتمييزات لتجنب تقديم شيء بصورة مبسطة أو قطعية أكثر من اللازم.",
            english: "To qualify, nuance or make distinctions in an argument."
        },

        derivatives: [
            {
                word: "nuance",
                partOfSpeech: "nom féminin",
                meaning: "Différence légère ou subtile entre deux idées, couleurs ou significations.",
                ar: "فارق دقيق أو طفيف."
            },
            {
                word: "nuancé",
                partOfSpeech: "adjectif",
                meaning: "Qui présente des distinctions et évite les jugements simplistes.",
                ar: "دقيق ومتوازن ويعرض الفروق."
            },
            {
                word: "nuancement",
                partOfSpeech: "nom masculin",
                meaning: "Action de rendre un propos plus nuancé.",
                ar: "عملية إضافة الدقة والفروق إلى الكلام."
            }
        ],

        synonyms: [
            {
                word: "qualifier",
                ar: "يقيّد أو يوضح"
            },
            {
                word: "préciser",
                ar: "يوضح ويدقق"
            },
            {
                word: "moduler",
                ar: "يعدّل، ينوع"
            }
        ],

        antonyms: [
            {
                word: "simplifier",
                ar: "يبسط"
            },
            {
                word: "généraliser",
                ar: "يعمم"
            },
            {
                word: "caricaturer",
                ar: "يشوه الصورة بالتبسيط"
            }
        ],

        dialogue: [
            {
                speaker: "Yanis",
                fr: "Ton analyse semble un peu trop catégorique.",
                ar: "يبدو تحليلك قطعيًا أكثر من اللازم."
            },
            {
                speaker: "Julie",
                fr: "Tu as raison, je devrais davantage la nuancer.",
                ar: "أنت محق، ينبغي أن أجعله أكثر دقة."
            },
            {
                speaker: "Yanis",
                fr: "Il existe sûrement des exceptions.",
                ar: "هناك بالتأكيد استثناءات."
            },
            {
                speaker: "Julie",
                fr: "Oui, et certaines nuances changent complètement l'interprétation.",
                ar: "نعم، وبعض الفروق الدقيقة تغير التفسير بالكامل."
            },
            {
                speaker: "Yanis",
                fr: "Une conclusion nuancée serait donc préférable.",
                ar: "إذن سيكون الاستنتاج المتوازن أفضل."
            },
            {
                speaker: "Julie",
                fr: "Je vais distinguer les tendances générales des cas particuliers.",
                ar: "سأميز الاتجاهات العامة عن الحالات الخاصة."
            },
            {
                speaker: "Yanis",
                fr: "Cela rendra ton argumentation plus solide.",
                ar: "هذا سيجعل حجتك أكثر قوة."
            },
            {
                speaker: "Julie",
                fr: "Et surtout, moins simpliste.",
                ar: "وفوق كل ذلك، أقل تبسيطًا."
            }
        ],

        contexts: [
            {
                title: "Opinion",
                example: "Il faut nuancer cette affirmation.",
                ar: "يجب تدقيق هذا الادعاء وإضافة الفروق إليه."
            },
            {
                title: "Débat",
                example: "Son analyse est beaucoup plus nuancée.",
                ar: "تحليله أكثر دقة وتوازنًا بكثير."
            },
            {
                title: "Couleur",
                example: "Le peintre nuance progressivement les tons.",
                ar: "ينوع الرسام درجات الألوان تدريجيًا.",
                note: "Sens artistique."
            },
            {
                title: "Écriture",
                example: "L'auteur nuance son jugement au fil du texte.",
                ar: "يدقق الكاتب حكمه على امتداد النص."
            },
            {
                title: "Politique / société",
                example: "Cette question mérite une analyse nuancée.",
                ar: "تستحق هذه المسألة تحليلًا دقيقًا ومتوازنًا."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "Nuancer une affirmation signifie...",
                options: [
                    "lui apporter des distinctions et des limites",
                    "la rendre absolument catégorique",
                    "la supprimer",
                    "la répéter sans modification"
                ],
                answer: "lui apporter des distinctions et des limites"
            },
            {
                type: "choice",
                question: "Quel nom vient de nuancer ?",
                options: [
                    "nuance",
                    "nouveauté",
                    "nuisance",
                    "notation"
                ],
                answer: "nuance"
            },
            {
                type: "choice",
                question: "Quel verbe peut être proche de nuancer ?",
                options: [
                    "préciser",
                    "généraliser",
                    "simplifier",
                    "caricaturer"
                ],
                answer: "préciser"
            },
            {
                type: "choice",
                question: "Une analyse nuancée est généralement...",
                options: [
                    "attentive aux différences et aux exceptions",
                    "très simpliste",
                    "totalement catégorique",
                    "sans aucune distinction"
                ],
                answer: "attentive aux différences et aux exceptions"
            },
            {
                type: "choice",
                question: "Quel verbe exprime une idée opposée à nuancer un jugement ?",
                options: [
                    "généraliser",
                    "préciser",
                    "qualifier",
                    "moduler"
                ],
                answer: "généraliser"
            }
        ]
    },

    /* ============================================================
       17 — PRÉSUPPOSER
    ============================================================ */

    {
        id: "fr_017",
        word: "présupposer",
        partOfSpeech: "verbe",
        level: "Très avancé",

        definition: {
            fr: "Considérer implicitement qu'une chose est vraie ou nécessaire avant même de la démontrer ou de l'établir.",
            ar: "يفترض ضمنيًا أن شيئًا ما صحيح أو ضروري قبل إثباته أو التحقق منه.",
            english: "To presuppose, assume implicitly."
        },

        derivatives: [
            {
                word: "présupposition",
                partOfSpeech: "nom féminin",
                meaning: "Idée implicite considérée comme acquise.",
                ar: "افتراض ضمني."
            },
            {
                word: "présupposé",
                partOfSpeech: "nom/adjectif",
                meaning: "Élément supposé vrai avant l'analyse.",
                ar: "أمر مفترض مسبقًا."
            }
        ],

        synonyms: [
            {
                word: "supposer",
                ar: "يفترض"
            },
            {
                word: "admettre",
                ar: "يفترض أو يقبل"
            },
            {
                word: "tenir pour acquis",
                ar: "يعتبره أمرًا مسلمًا به"
            }
        ],

        antonyms: [
            {
                word: "démontrer",
                ar: "يثبت"
            },
            {
                word: "vérifier",
                ar: "يتحقق"
            },
            {
                word: "établir",
                ar: "يثبت ويقرر"
            }
        ],

        dialogue: [
            {
                speaker: "Nabil",
                fr: "Ton argument présuppose que tout le monde partage la même information.",
                ar: "حجتك تفترض ضمنيًا أن الجميع يمتلك المعلومات نفسها."
            },
            {
                speaker: "Claire",
                fr: "Tu as raison, je n'avais pas pensé à cette présupposition.",
                ar: "أنت محق، لم أفكر في هذا الافتراض المسبق."
            },
            {
                speaker: "Nabil",
                fr: "C'est fréquent dans les raisonnements complexes.",
                ar: "هذا شائع في الاستدلالات المعقدة."
            },
            {
                speaker: "Claire",
                fr: "Il faut donc identifier les présupposés.",
                ar: "إذن يجب تحديد الافتراضات المسبقة."
            },
            {
                speaker: "Nabil",
                fr: "Exactement, surtout avant de tirer une conclusion.",
                ar: "بالضبط، خصوصًا قبل استخلاص نتيجة."
            },
            {
                speaker: "Claire",
                fr: "Une hypothèse n'est pas nécessairement un fait établi.",
                ar: "الفرضية ليست بالضرورة حقيقة مثبتة."
            },
            {
                speaker: "Nabil",
                fr: "Voilà pourquoi il faut parfois vérifier ce qu'on présuppose.",
                ar: "لهذا يجب أحيانًا التحقق مما نفترضه."
            },
            {
                speaker: "Claire",
                fr: "Cela rend l'analyse beaucoup plus rigoureuse.",
                ar: "هذا يجعل التحليل أكثر صرامة بكثير."
            }
        ],

        contexts: [
            {
                title: "Argumentation",
                example: "Cette conclusion présuppose plusieurs conditions.",
                ar: "هذا الاستنتاج يفترض عدة شروط مسبقًا."
            },
            {
                title: "Conversation",
                example: "Ta question présuppose que je connais déjà la réponse.",
                ar: "سؤالك يفترض أنني أعرف الإجابة مسبقًا."
            },
            {
                title: "Philosophie",
                example: "Cette théorie présuppose une conception particulière de la liberté.",
                ar: "تفترض هذه النظرية تصورًا معينًا للحرية."
            },
            {
                title: "Linguistique",
                example: "Le verbe présuppose l'existence d'un événement antérieur.",
                ar: "يفترض الفعل وجود حدث سابق."
            },
            {
                title: "Recherche",
                example: "L'étude ne doit pas présupposer le résultat.",
                ar: "يجب ألا تفترض الدراسة النتيجة مسبقًا."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "Présupposer signifie...",
                options: [
                    "considérer implicitement quelque chose comme acquis",
                    "démontrer complètement quelque chose",
                    "réfuter systématiquement quelque chose",
                    "oublier volontairement quelque chose"
                ],
                answer: "considérer implicitement quelque chose comme acquis"
            },
            {
                type: "choice",
                question: "Quel nom correspond à présupposer ?",
                options: [
                    "présupposition",
                    "préposition",
                    "présentation",
                    "prévention"
                ],
                answer: "présupposition"
            },
            {
                type: "choice",
                question: "Quel verbe est proche de présupposer ?",
                options: [
                    "supposer",
                    "démontrer",
                    "vérifier",
                    "établir"
                ],
                answer: "supposer"
            },
            {
                type: "choice",
                question: "Une présupposition est généralement...",
                options: [
                    "une idée implicite considérée comme acquise",
                    "une preuve définitive",
                    "une conclusion vérifiée",
                    "une réfutation"
                ],
                answer: "une idée implicite considérée comme acquise"
            },
            {
                type: "choice",
                question: "Pourquoi faut-il parfois vérifier ce que l'on présuppose ?",
                options: [
                    "Parce qu'un présupposé peut être faux.",
                    "Parce qu'un présupposé est toujours une preuve.",
                    "Parce qu'un présupposé ne peut jamais être discuté.",
                    "Parce qu'il n'existe aucune hypothèse."
                ],
                answer: "Parce qu'un présupposé peut être faux."
            }
        ]
    },

    /* ============================================================
       18 — SUBSIDIAIRE
    ============================================================ */

    {
        id: "fr_018",
        word: "subsidiaire",
        partOfSpeech: "adjectif",
        level: "Très avancé",

        definition: {
            fr: "Qui vient en complément de quelque chose de principal ou qui intervient seulement si l'élément principal ne suffit pas.",
            ar: "إضافي أو ثانوي؛ يُستخدم عند عدم كفاية العنصر الأساسي أو يأتي مكملًا له.",
            english: "Subsidiary, secondary, additional or fallback."
        },

        derivatives: [
            {
                word: "subsidiairement",
                partOfSpeech: "adverbe",
                meaning: "À titre secondaire ou complémentaire.",
                ar: "بصفة ثانوية أو إضافية."
            },
            {
                word: "subside",
                partOfSpeech: "nom",
                meaning: "Aide financière accordée dans certains contextes.",
                ar: "إعانة أو دعم مالي."
            }
        ],

        synonyms: [
            {
                word: "secondaire",
                ar: "ثانوي"
            },
            {
                word: "complémentaire",
                ar: "تكميلي"
            },
            {
                word: "accessoire",
                ar: "إضافي، ثانوي"
            }
        ],

        antonyms: [
            {
                word: "principal",
                ar: "رئيسي"
            },
            {
                word: "essentiel",
                ar: "أساسي"
            },
            {
                word: "central",
                ar: "محوري"
            }
        ],

        dialogue: [
            {
                speaker: "Omar",
                fr: "Avons-nous prévu une solution subsidiaire ?",
                ar: "هل وضعنا حلًا بديلًا أو احتياطيًا؟"
            },
            {
                speaker: "Luc",
                fr: "Oui, au cas où le plan principal échouerait.",
                ar: "نعم، في حال فشلت الخطة الأساسية."
            },
            {
                speaker: "Omar",
                fr: "Cette solution serait donc seulement subsidiaire.",
                ar: "إذن هذا الحل سيكون ثانويًا أو احتياطيًا فقط."
            },
            {
                speaker: "Luc",
                fr: "Exactement, mais elle doit être suffisamment solide.",
                ar: "بالضبط، لكن يجب أن تكون قوية بما يكفي."
            },
            {
                speaker: "Omar",
                fr: "Et si le premier scénario fonctionne ?",
                ar: "وماذا لو نجح السيناريو الأول؟"
            },
            {
                speaker: "Luc",
                fr: "La solution subsidiaire ne sera pas utilisée.",
                ar: "لن يتم استخدام الحل الاحتياطي."
            },
            {
                speaker: "Omar",
                fr: "Il est tout de même prudent de la préparer.",
                ar: "من الحكمة مع ذلك إعدادها."
            },
            {
                speaker: "Luc",
                fr: "Tout à fait, surtout lorsque les risques sont importants.",
                ar: "بالتأكيد، خصوصًا عندما تكون المخاطر كبيرة."
            }
        ],

        contexts: [
            {
                title: "Solution",
                example: "Nous avons prévu une solution subsidiaire.",
                ar: "وضعنا حلًا احتياطيًا."
            },
            {
                title: "Droit",
                example: "La demande subsidiaire sera examinée ensuite.",
                ar: "سيتم النظر في الطلب الاحتياطي لاحقًا."
            },
            {
                title: "Argument",
                example: "À titre subsidiaire, nous proposons une seconde hypothèse.",
                ar: "على سبيل الاحتياط، نقترح فرضية ثانية."
            },
            {
                title: "Organisation",
                example: "Cette procédure est subsidiaire par rapport à la procédure principale.",
                ar: "هذا الإجراء ثانوي مقارنة بالإجراء الرئيسي."
            },
            {
                title: "Finance",
                example: "Le financement subsidiaire complète le financement principal.",
                ar: "التمويل الإضافي يكمل التمويل الأساسي."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "Subsidiaire signifie généralement...",
                options: [
                    "secondaire ou complémentaire",
                    "principal et indispensable",
                    "totalement indépendant",
                    "inutile dans tous les cas"
                ],
                answer: "secondaire ou complémentaire"
            },
            {
                type: "choice",
                question: "Quel est l'antonyme de subsidiaire ?",
                options: [
                    "principal",
                    "secondaire",
                    "accessoire",
                    "complémentaire"
                ],
                answer: "principal"
            },
            {
                type: "choice",
                question: "« À titre subsidiaire » signifie...",
                options: [
                    "à titre secondaire ou en solution de repli",
                    "à titre obligatoire",
                    "à titre définitif",
                    "à titre principal"
                ],
                answer: "à titre secondaire ou en solution de repli"
            },
            {
                type: "choice",
                question: "Quel mot est proche de subsidiaire ?",
                options: [
                    "complémentaire",
                    "central",
                    "essentiel",
                    "principal"
                ],
                answer: "complémentaire"
            },
            {
                type: "choice",
                question: "Une solution subsidiaire est souvent prévue...",
                options: [
                    "si la solution principale ne fonctionne pas",
                    "pour remplacer immédiatement toute solution",
                    "uniquement lorsqu'il n'y a aucun risque",
                    "pour supprimer la solution principale"
                ],
                answer: "si la solution principale ne fonctionne pas"
            }
        ]
    },

    /* ============================================================
       19 — PRÉCARITÉ
    ============================================================ */

    {
        id: "fr_019",
        word: "précarité",
        partOfSpeech: "nom féminin",
        level: "Avancé",

        definition: {
            fr: "Situation caractérisée par l'instabilité, l'incertitude ou l'absence de garanties durables, notamment sur le plan social ou professionnel.",
            ar: "وضعية تتميز بعدم الاستقرار أو عدم اليقين أو غياب الضمانات المستدامة، خصوصًا اجتماعيًا أو مهنيًا.",
            english: "Precariousness, insecurity, unstable conditions."
        },

        derivatives: [
            {
                word: "précaire",
                partOfSpeech: "adjectif",
                meaning: "Qui est instable et susceptible de disparaître rapidement.",
                ar: "هش، غير مستقر."
            },
            {
                word: "précariser",
                partOfSpeech: "verbe",
                meaning: "Rendre une situation plus instable ou moins sécurisée.",
                ar: "يجعل الوضع أكثر هشاشة أو عدم استقرار."
            },
            {
                word: "précarisation",
                partOfSpeech: "nom féminin",
                meaning: "Processus par lequel une situation devient plus précaire.",
                ar: "عملية زيادة الهشاشة وعدم الاستقرار."
            }
        ],

        synonyms: [
            {
                word: "instabilité",
                ar: "عدم الاستقرار"
            },
            {
                word: "insécurité",
                ar: "انعدام الأمان"
            },
            {
                word: "fragilité",
                ar: "هشاشة"
            }
        ],

        antonyms: [
            {
                word: "stabilité",
                ar: "استقرار"
            },
            {
                word: "sécurité",
                ar: "أمان"
            },
            {
                word: "durabilité",
                ar: "استدامة"
            }
        ],

        dialogue: [
            {
                speaker: "Sarah",
                fr: "La précarité professionnelle touche beaucoup de jeunes.",
                ar: "الهشاشة المهنية تؤثر في كثير من الشباب."
            },
            {
                speaker: "Mehdi",
                fr: "Oui, surtout lorsque les contrats sont très courts.",
                ar: "نعم، خصوصًا عندما تكون العقود قصيرة جدًا."
            },
            {
                speaker: "Sarah",
                fr: "Cette situation rend les projets personnels difficiles.",
                ar: "هذا الوضع يجعل المشاريع الشخصية صعبة."
            },
            {
                speaker: "Mehdi",
                fr: "L'instabilité financière augmente aussi le sentiment d'insécurité.",
                ar: "كما يزيد عدم الاستقرار المالي الشعور بانعدام الأمان."
            },
            {
                speaker: "Sarah",
                fr: "Certaines politiques cherchent justement à réduire cette précarité.",
                ar: "تحاول بعض السياسات تحديدًا تقليل هذه الهشاشة."
            },
            {
                speaker: "Mehdi",
                fr: "La stabilité de l'emploi joue un rôle important.",
                ar: "استقرار العمل يؤدي دورًا مهمًا."
            },
            {
                speaker: "Sarah",
                fr: "Mais la précarité peut aussi concerner le logement.",
                ar: "لكن الهشاشة يمكن أن تشمل السكن أيضًا."
            },
            {
                speaker: "Mehdi",
                fr: "Oui, le phénomène est donc beaucoup plus large que l'emploi.",
                ar: "نعم، إذن الظاهرة أوسع بكثير من العمل."
            }
        ],

        contexts: [
            {
                title: "Emploi",
                example: "La précarité de l'emploi inquiète les travailleurs.",
                ar: "هشاشة العمل تقلق العمال."
            },
            {
                title: "Logement",
                example: "Certaines familles vivent dans une grande précarité.",
                ar: "تعيش بعض الأسر في هشاشة كبيرة."
            },
            {
                title: "Situation financière",
                example: "La précarité financière limite ses possibilités.",
                ar: "الهشاشة المالية تحد من إمكانياته."
            },
            {
                title: "Contrat",
                example: "Le contrat précaire ne garantit pas une stabilité durable.",
                ar: "العقد الهش لا يضمن استقرارًا دائمًا."
            },
            {
                title: "Situation sociale",
                example: "La précarité sociale peut avoir plusieurs causes.",
                ar: "يمكن أن تكون للهشاشة الاجتماعية أسباب متعددة."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "La précarité désigne principalement...",
                options: [
                    "une situation instable et incertaine",
                    "une stabilité parfaite",
                    "une sécurité absolue",
                    "une situation définitivement réglée"
                ],
                answer: "une situation instable et incertaine"
            },
            {
                type: "choice",
                question: "Quel adjectif correspond à précarité ?",
                options: [
                    "précaire",
                    "précis",
                    "prévisible",
                    "prudent"
                ],
                answer: "précaire"
            },
            {
                type: "choice",
                question: "Quel est l'antonyme de précarité ?",
                options: [
                    "stabilité",
                    "fragilité",
                    "insécurité",
                    "instabilité"
                ],
                answer: "stabilité"
            },
            {
                type: "choice",
                question: "Précariser signifie...",
                options: [
                    "rendre une situation plus instable",
                    "rendre une situation parfaitement stable",
                    "supprimer tout risque",
                    "garantir un emploi à vie"
                ],
                answer: "rendre une situation plus instable"
            },
            {
                type: "choice",
                question: "La précarité peut concerner...",
                options: [
                    "l'emploi, le logement ou les finances",
                    "uniquement les études",
                    "uniquement la météo",
                    "uniquement la technologie"
                ],
                answer: "l'emploi, le logement ou les finances"
            }
        ]
    },

    /* ============================================================
       20 — PERTINENT
    ============================================================ */

    {
        id: "fr_020",
        word: "pertinent",
        partOfSpeech: "adjectif",
        level: "Avancé",

        definition: {
            fr: "Qui est particulièrement adapté à une question, un problème ou une situation et qui apporte une information utile et appropriée.",
            ar: "مناسب وذو صلة مباشرة بالسؤال أو المشكلة أو الوضع، ويقدم معلومة مفيدة وملائمة.",
            english: "Relevant, appropriate, well-founded and useful in context."
        },

        derivatives: [
            {
                word: "pertinence",
                partOfSpeech: "nom féminin",
                meaning: "Qualité de ce qui est pertinent.",
                ar: "مدى الصلة أو الملاءمة."
            },
            {
                word: "pertinemment",
                partOfSpeech: "adverbe",
                meaning: "D'une manière pertinente et appropriée.",
                ar: "بشكل مناسب وذي صلة."
            }
        ],

        synonyms: [
            {
                word: "approprié",
                ar: "مناسب"
            },
            {
                word: "adéquat",
                ar: "ملائم"
            },
            {
                word: "judicieux",
                ar: "سديد، حكيم"
            },
            {
                word: "à propos",
                ar: "في محله، مناسب"
            }
        ],

        antonyms: [
            {
                word: "inapproprié",
                ar: "غير مناسب"
            },
            {
                word: "hors sujet",
                ar: "خارج الموضوع"
            },
            {
                word: "irrelevant",
                ar: "غير ذي صلة"
            }
        ],

        dialogue: [
            {
                speaker: "Lina",
                fr: "Tu trouves mon argument pertinent ?",
                ar: "هل تجد حجتي مناسبة وذات صلة؟"
            },
            {
                speaker: "Adam",
                fr: "Oui, il répond directement à la question.",
                ar: "نعم، إنها تجيب مباشرة عن السؤال."
            },
            {
                speaker: "Lina",
                fr: "J'avais peur d'être un peu hors sujet.",
                ar: "كنت أخشى أن أكون خارج الموضوع قليلًا."
            },
            {
                speaker: "Adam",
                fr: "Non, au contraire, ta remarque est très pertinente.",
                ar: "لا، على العكس، ملاحظتك مناسبة جدًا."
            },
            {
                speaker: "Lina",
                fr: "Et les données que j'ai ajoutées ?",
                ar: "وماذا عن البيانات التي أضفتها؟"
            },
            {
                speaker: "Adam",
                fr: "Elles renforcent la pertinence de ton analyse.",
                ar: "إنها تعزز وجاهة تحليلك."
            },
            {
                speaker: "Lina",
                fr: "Il faudrait peut-être supprimer deux exemples.",
                ar: "ربما ينبغي حذف مثالين."
            },
            {
                speaker: "Adam",
                fr: "Oui, ils sont intéressants mais moins pertinents pour notre question.",
                ar: "نعم، هما مثيران للاهتمام لكنهما أقل صلة بسؤالنا."
            }
        ],

        contexts: [
            {
                title: "Argument",
                example: "C'est un argument particulièrement pertinent.",
                ar: "هذه حجة مناسبة وذات صلة بشكل خاص."
            },
            {
                title: "Question",
                example: "Posez uniquement les questions pertinentes.",
                ar: "اطرح فقط الأسئلة ذات الصلة."
            },
            {
                title: "Donnée",
                example: "Cette donnée est pertinente pour notre analyse.",
                ar: "هذه البيانات ذات صلة بتحليلنا."
            },
            {
                title: "Décision",
                example: "Nous devons recueillir les informations pertinentes avant de décider.",
                ar: "يجب جمع المعلومات ذات الصلة قبل اتخاذ القرار."
            },
            {
                title: "Personne",
                example: "Elle a apporté une remarque pertinente au débat.",
                ar: "قدمت ملاحظة وجيهة وذات صلة بالنقاش."
            }
        ],

        quiz: [
            {
                type: "choice",
                question: "Pertinent signifie principalement...",
                options: [
                    "approprié et directement lié au sujet",
                    "totalement hors sujet",
                    "faux dans tous les cas",
                    "inutile par définition"
                ],
                answer: "approprié et directement lié au sujet"
            },
            {
                type: "choice",
                question: "Quel nom vient de pertinent ?",
                options: [
                    "pertinence",
                    "permission",
                    "permanence",
                    "performance"
                ],
                answer: "pertinence"
            },
            {
                type: "choice",
                question: "Quel mot est proche de pertinent ?",
                options: [
                    "adéquat",
                    "inapproprié",
                    "hors sujet",
                    "irrelevant"
                ],
                answer: "adéquat"
            },
            {
                type: "choice",
                question: "Quel est un antonyme de pertinent ?",
                options: [
                    "inapproprié",
                    "judicieux",
                    "adéquat",
                    "approprié"
                ],
                answer: "inapproprié"
            },
            {
                type: "choice",
                question: "Une information pertinente est une information...",
                options: [
                    "utile et directement liée à la question",
                    "sans aucun rapport",
                    "toujours très longue",
                    "nécessairement négative"
                ],
                answer: "utile et directement liée à la question"
            }
        ]
    }

];

/*
    ================================================================
    END OF DATABASE
    ================================================================

    Exactly 20 initial Main Cards are provided above.

    To add more default cards manually:
    1. Copy one complete object.
    2. Give it a unique id.
    3. Change its content.
    4. Add it before the closing ];

    User-created cards do not need to be added here because the
    application's editor stores them in LocalStorage.
*/