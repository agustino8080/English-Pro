/* ============================================================
   ENGLISH PRO — Curso de inglés para adultos
   6 niveles MCER: A1 · A2 · B1 · B1+ · B2 · C1
   6 áreas: Vida Diaria · Trabajo · Viajes · Salud · Tecnología · Sociedad
   Cada módulo: vocab · pron · grammar · phrases · dialogue · writing · quiz
   ============================================================ */

const COURSE = {
  levels: [
    /* ==================== A1 — PRINCIPIANTE ==================== */
    {
      id: "a1",
      cefr: "A1",
      title: "Principiante",
      subtitle: "Supervivencia: presentarte y lo esencial",
      color: "#22b8cf",
      icon: "🌱",
      areas: [
        {
          id: "a1-daily",
          area: "Vida Diaria",
          areaEn: "Daily Life",
          icon: "☀️",
          color: "#22b8cf",
          intro: "Presentarte, saludar y hablar de tu rutina básica.",
          vocab: [
            { en: "Hello", es: "Hola", fon: "je-LÓU", emoji: "👋" },
            { en: "Good morning", es: "Buenos días", fon: "gud MÓR-ning", emoji: "🌅" },
            { en: "My name is...", es: "Me llamo...", fon: "mai NEIM is", emoji: "🙋" },
            { en: "Nice to meet you", es: "Mucho gusto", fon: "nais tu MÍT yu", emoji: "🤝" },
            { en: "Thank you", es: "Gracias", fon: "ZANK yu", emoji: "🙏" },
            { en: "Goodbye", es: "Adiós", fon: "gud-BÁI", emoji: "👋" },
            { en: "Please", es: "Por favor", fon: "pliz", emoji: "🥺" },
            { en: "Sorry", es: "Perdón / Lo siento", fon: "SÓ-ri", emoji: "😔" }
          ],
          pron: [
            { en: "Hello", es: "Hola", fon: "je-LÓU", tip: "La 'h' se pronuncia como una 'j' muy suave, casi aspirada.", emoji: "👋" },
            { en: "Thank you", es: "Gracias", fon: "ZANK yu", tip: "La 'th' se hace con la lengua entre los dientes, suena como 'z'.", emoji: "🙏" },
            { en: "Nice to meet you", es: "Mucho gusto", fon: "nais tu MÍT yu", tip: "Une las palabras: 'nais-tu-mít-yu'. La 'ee' suena como 'i' larga.", emoji: "🤝" }
          ],
          grammar: {
            title: "El verbo TO BE (ser/estar)",
            rule: "En inglés todo se construye con TO BE. Se conjuga: I am / You are / He-She-It is / We are / They are. Se puede contraer: I'm, you're, he's, we're, they're.",
            examples: [
              { en: "I am a teacher.", es: "Soy profesor/a." },
              { en: "You are from Mexico.", es: "Eres de México." },
              { en: "She is my friend.", es: "Ella es mi amiga." },
              { en: "We are at home.", es: "Estamos en casa." }
            ]
          },
          phrases: [
            { en: "How are you?", es: "¿Cómo estás?", fon: "jau ar yu" },
            { en: "I'm fine, thanks.", es: "Estoy bien, gracias.", fon: "aim FÁIN zanks" },
            { en: "What's your name?", es: "¿Cómo te llamas?", fon: "uáts yor NEIM" },
            { en: "Where are you from?", es: "¿De dónde eres?", fon: "uér ar yu from" },
            { en: "See you later!", es: "¡Hasta luego!", fon: "si yu LÉI-ter" }
          ],
          dialogue: {
            title: "Conociendo a alguien",
            context: "Estás en una fiesta y conoces a una persona nueva.",
            lines: [
              { speaker: "Anna", en: "Hello! How are you?", es: "¡Hola! ¿Cómo estás?" },
              { speaker: "You", choices: [
                { en: "Hi! I'm fine, thanks. And you?", es: "¡Hola! Estoy bien, gracias. ¿Y tú?", ok: true },
                { en: "Goodbye!", es: "¡Adiós!", ok: false, why: "Acabas de conocerla, no te despidas." },
                { en: "Sorry, no English.", es: "Perdón, no hablo inglés.", ok: false, why: "¡Estás practicando! Inténtalo." }
              ]},
              { speaker: "Anna", en: "I'm fine too. What's your name?", es: "Yo también estoy bien. ¿Cómo te llamas?" },
              { speaker: "You", choices: [
                { en: "My name is Carlos. Nice to meet you.", es: "Me llamo Carlos. Mucho gusto.", ok: true },
                { en: "Yes, please.", es: "Sí, por favor.", ok: false, why: "No responde a la pregunta." },
                { en: "I am from Spain.", es: "Soy de España.", ok: false, why: "Te preguntó el nombre, no el origen." }
              ]},
              { speaker: "Anna", en: "Nice to meet you too, Carlos!", es: "¡Mucho gusto también, Carlos!" }
            ]
          },
          writing: [
            { task: "Completa: I ___ from Mexico. (verbo TO BE)", answer: ["am", "'m"], hint: "Con 'I' siempre se usa..." },
            { task: "Completa: She ___ my sister. (verbo TO BE)", answer: ["is", "'s"], hint: "Con he/she/it se usa..." }
          ],
          quiz: [
            { q: "¿Qué significa 'Good morning'?", opts: ["Buenas noches", "Buenos días", "Buenas tardes", "Hasta luego"], a: 1 },
            { q: "Completa: They ___ students.", opts: ["is", "am", "are", "be"], a: 2 },
            { q: "¿Cómo se dice 'Mucho gusto'?", opts: ["Thank you", "Sorry", "Nice to meet you", "Goodbye"], a: 2 },
            { q: "Completa: I ___ a doctor.", opts: ["is", "am", "are", "be"], a: 1 },
            { q: "¿Qué significa 'Please'?", opts: ["Gracias", "Perdón", "Por favor", "Adiós"], a: 2 },
            { q: "Completa: He ___ my friend.", opts: ["are", "am", "is", "be"], a: 2 }
          ]
        },
        {
          id: "a1-work",
          area: "Trabajo",
          areaEn: "Work",
          icon: "💼",
          color: "#4dabf7",
          intro: "Hablar de tu trabajo y profesión.",
          vocab: [
            { en: "Job", es: "Trabajo / Empleo", fon: "yob", emoji: "💼" },
            { en: "Office", es: "Oficina", fon: "Ó-fis", emoji: "🏢" },
            { en: "Boss", es: "Jefe", fon: "bos", emoji: "👔" },
            { en: "Colleague", es: "Colega", fon: "KÓ-lig", emoji: "👥" },
            { en: "Salary", es: "Salario", fon: "SÁ-la-ri", emoji: "💰" },
            { en: "Meeting", es: "Reunión", fon: "MÍ-ting", emoji: "📅" },
            { en: "Company", es: "Empresa", fon: "KÓM-pa-ni", emoji: "🏭" },
            { en: "Engineer", es: "Ingeniero", fon: "en-yi-NÍR", emoji: "👷" }
          ],
          pron: [
            { en: "Job", es: "Trabajo", fon: "yob", tip: "La 'j' suena como 'y' fuerte, no como en español.", emoji: "💼" },
            { en: "Colleague", es: "Colega", fon: "KÓ-lig", tip: "Se dice en 2 sílabas: 'KOL-ig'. La 'ue' final casi no se oye.", emoji: "👥" },
            { en: "Engineer", es: "Ingeniero", fon: "en-yi-NÍR", tip: "Acento al final. La 'g' suena como 'y' suave.", emoji: "👷" }
          ],
          grammar: {
            title: "Artículos A / AN",
            rule: "Usamos 'a' antes de palabras que empiezan con sonido de consonante (a job, a boss) y 'an' antes de sonido de vocal (an office, an engineer). Es para cosas singulares y no específicas.",
            examples: [
              { en: "I have a job.", es: "Tengo un trabajo." },
              { en: "She works in an office.", es: "Ella trabaja en una oficina." },
              { en: "He is an engineer.", es: "Él es ingeniero." },
              { en: "We need a meeting.", es: "Necesitamos una reunión." }
            ]
          },
          phrases: [
            { en: "What do you do?", es: "¿A qué te dedicas?", fon: "uát du yu DU" },
            { en: "I work in an office.", es: "Trabajo en una oficina.", fon: "ai uérk in an Ó-fis" },
            { en: "I'm a teacher.", es: "Soy profesor/a.", fon: "aim a TÍ-cher" },
            { en: "I have a meeting.", es: "Tengo una reunión.", fon: "ai jav a MÍ-ting" },
            { en: "My boss is very nice.", es: "Mi jefe es muy amable.", fon: "mai bos is VÉ-ri nais" }
          ],
          dialogue: {
            title: "En una entrevista simple",
            context: "Estás en una entrevista de trabajo básica.",
            lines: [
              { speaker: "Interviewer", en: "Hello. What's your name?", es: "Hola. ¿Cómo se llama?" },
              { speaker: "You", choices: [
                { en: "Hello. My name is Laura.", es: "Hola. Me llamo Laura.", ok: true },
                { en: "I'm fine.", es: "Estoy bien.", ok: false, why: "Te preguntó el nombre, no cómo estás." },
                { en: "Goodbye.", es: "Adiós.", ok: false, why: "La entrevista acaba de empezar." }
              ]},
              { speaker: "Interviewer", en: "What do you do?", es: "¿A qué se dedica?" },
              { speaker: "You", choices: [
                { en: "I'm an engineer. I work in an office.", es: "Soy ingeniera. Trabajo en una oficina.", ok: true },
                { en: "I am 30 years old.", es: "Tengo 30 años.", ok: false, why: "Te preguntó por tu trabajo." },
                { en: "Yes, please.", es: "Sí, por favor.", ok: false, why: "No responde la pregunta." }
              ]},
              { speaker: "Interviewer", en: "Great! Welcome to the company.", es: "¡Genial! Bienvenida a la empresa." }
            ]
          },
          writing: [
            { task: "Completa: I work in ___ office. (a / an)", answer: ["an"], hint: "'office' empieza con vocal..." },
            { task: "Completa: She is ___ engineer. (a / an)", answer: ["an"], hint: "'engineer' empieza con vocal..." }
          ],
          quiz: [
            { q: "¿Qué significa 'Boss'?", opts: ["Colega", "Jefe", "Oficina", "Salario"], a: 1 },
            { q: "Completa: He is ___ doctor.", opts: ["a", "an", "the", "-"], a: 0 },
            { q: "¿Cómo se dice 'Reunión'?", opts: ["Salary", "Meeting", "Company", "Job"], a: 1 },
            { q: "Completa: I work in ___ office.", opts: ["a", "an", "the", "-"], a: 1 },
            { q: "¿Qué significa 'Colleague'?", opts: ["Jefe", "Colega", "Salario", "Empresa"], a: 1 },
            { q: "¿Cómo se pregunta '¿A qué te dedicas?'", opts: ["How are you?", "What do you do?", "Where are you?", "Who are you?"], a: 1 }
          ]
        },
        {
          id: "a1-travel",
          area: "Viajes",
          areaEn: "Travel",
          icon: "✈️",
          color: "#f783ac",
          intro: "En el aeropuerto, hotel y pedir ayuda.",
          vocab: [
            { en: "Airport", es: "Aeropuerto", fon: "ÉR-port", emoji: "✈️" },
            { en: "Ticket", es: "Billete", fon: "TÍ-kit", emoji: "🎫" },
            { en: "Hotel", es: "Hotel", fon: "jo-TÉL", emoji: "🏨" },
            { en: "Passport", es: "Pasaporte", fon: "PÁS-port", emoji: "🛂" },
            { en: "Luggage", es: "Equipaje", fon: "LÁ-gich", emoji: "🧳" },
            { en: "Flight", es: "Vuelo", fon: "flait", emoji: "🛫" },
            { en: "Taxi", es: "Taxi", fon: "TÁK-si", emoji: "🚕" },
            { en: "Map", es: "Mapa", fon: "map", emoji: "🗺️" }
          ],
          pron: [
            { en: "Airport", es: "Aeropuerto", fon: "ÉR-port", tip: "La 'air' suena como 'er'. Acento en la primera sílaba.", emoji: "✈️" },
            { en: "Hotel", es: "Hotel", fon: "jo-TÉL", tip: "¡Ojo! La 'h' se pronuncia como 'j' suave: 'jo-TEL'.", emoji: "🏨" },
            { en: "Luggage", es: "Equipaje", fon: "LÁ-gich", tip: "La 'gg' suena como 'g' y la 'age' como 'ich'.", emoji: "🧳" }
          ],
          grammar: {
            title: "THIS / THAT / THESE / THOSE",
            rule: "THIS = esto (cerca, singular). THAT = eso (lejos, singular). THESE = estos (cerca, plural). THOSE = esos (lejos, plural).",
            examples: [
              { en: "This is my ticket.", es: "Este es mi billete." },
              { en: "That is the airport.", es: "Ese es el aeropuerto." },
              { en: "These are my bags.", es: "Estas son mis maletas." },
              { en: "Those are the taxis.", es: "Esos son los taxis." }
            ]
          },
          phrases: [
            { en: "Where is the hotel?", es: "¿Dónde está el hotel?", fon: "uér is ze jo-TÉL" },
            { en: "How much is it?", es: "¿Cuánto cuesta?", fon: "jau mach is it" },
            { en: "I need a taxi.", es: "Necesito un taxi.", fon: "ai nid a TÁK-si" },
            { en: "Here is my passport.", es: "Aquí está mi pasaporte.", fon: "jir is mai PÁS-port" },
            { en: "Can you help me?", es: "¿Puede ayudarme?", fon: "can yu jelp mi" }
          ],
          dialogue: {
            title: "En el aeropuerto",
            context: "Estás en el mostrador de facturación del aeropuerto.",
            lines: [
              { speaker: "Agent", en: "Good morning. Can I see your passport?", es: "Buenos días. ¿Puedo ver su pasaporte?" },
              { speaker: "You", choices: [
                { en: "Good morning. Here is my passport.", es: "Buenos días. Aquí está mi pasaporte.", ok: true },
                { en: "Where is the hotel?", es: "¿Dónde está el hotel?", ok: false, why: "Estás en el aeropuerto, no buscando hotel." },
                { en: "Thank you.", es: "Gracias.", ok: false, why: "No entregas el pasaporte." }
              ]},
              { speaker: "Agent", en: "Thank you. How many bags do you have?", es: "Gracias. ¿Cuántas maletas tiene?" },
              { speaker: "You", choices: [
                { en: "I have one bag.", es: "Tengo una maleta.", ok: true },
                { en: "Yes, please.", es: "Sí, por favor.", ok: false, why: "Te preguntó cuántas, no sí o no." },
                { en: "I'm fine.", es: "Estoy bien.", ok: false, why: "No responde la pregunta." }
              ]},
              { speaker: "Agent", en: "Perfect. Have a good flight!", es: "Perfecto. ¡Buen vuelo!" }
            ]
          },
          writing: [
            { task: "Completa: ___ is my ticket. (cerca, singular)", answer: ["this"], hint: "Cerca y singular..." },
            { task: "Completa: ___ are my bags. (cerca, plural)", answer: ["these"], hint: "Cerca y plural..." }
          ],
          quiz: [
            { q: "¿Qué significa 'Luggage'?", opts: ["Pasaporte", "Equipaje", "Billete", "Vuelo"], a: 1 },
            { q: "Completa: ___ are my bags. (cerca)", opts: ["This", "That", "These", "Those"], a: 2 },
            { q: "¿Cómo se dice '¿Dónde está el hotel?'", opts: ["How much is it?", "Where is the hotel?", "What is this?", "Who is he?"], a: 1 },
            { q: "Completa: ___ is the airport. (lejos)", opts: ["This", "That", "These", "Those"], a: 1 },
            { q: "¿Qué significa 'Ticket'?", opts: ["Hotel", "Billete", "Taxi", "Mapa"], a: 1 },
            { q: "¿Cómo se dice '¿Cuánto cuesta?'", opts: ["Where is it?", "How much is it?", "What is it?", "How are you?"], a: 1 }
          ]
        },
        {
          id: "a1-health",
          area: "Salud",
          areaEn: "Health",
          icon: "🩺",
          color: "#51cf66",
          intro: "En el médico: partes del cuerpo y síntomas básicos.",
          vocab: [
            { en: "Doctor", es: "Médico", fon: "DÓK-tor", emoji: "👨‍⚕️" },
            { en: "Head", es: "Cabeza", fon: "jed", emoji: "🧠" },
            { en: "Stomach", es: "Estómago", fon: "STÁ-mak", emoji: "🫃" },
            { en: "Pain", es: "Dolor", fon: "pein", emoji: "😖" },
            { en: "Sick", es: "Enfermo", fon: "sik", emoji: "🤒" },
            { en: "Medicine", es: "Medicina", fon: "MÉ-di-sin", emoji: "💊" },
            { en: "Hospital", es: "Hospital", fon: "JÓS-pi-tal", emoji: "🏥" },
            { en: "Help", es: "Ayuda", fon: "jelp", emoji: "🆘" }
          ],
          pron: [
            { en: "Head", es: "Cabeza", fon: "jed", tip: "La 'h' suena como 'j' suave y la 'ea' como 'e'.", emoji: "🧠" },
            { en: "Stomach", es: "Estómago", fon: "STÁ-mak", tip: "La 'ch' aquí suena como 'k'.", emoji: "🫃" },
            { en: "Medicine", es: "Medicina", fon: "MÉ-di-sin", tip: "Se dice en 3 sílabas: 'MED-i-sin'.", emoji: "💊" }
          ],
          grammar: {
            title: "I HAVE (tener) + síntomas",
            rule: "Para decir qué te pasa usamos 'I have' (tengo) + el síntoma. Ejemplo: I have a headache (tengo dolor de cabeza). Para negar: I don't have.",
            examples: [
              { en: "I have a headache.", es: "Tengo dolor de cabeza." },
              { en: "I have a stomachache.", es: "Tengo dolor de estómago." },
              { en: "I don't have a fever.", es: "No tengo fiebre." },
              { en: "She has a cold.", es: "Ella está resfriada." }
            ]
          },
          phrases: [
            { en: "I don't feel well.", es: "No me siento bien.", fon: "ai dont fil uél" },
            { en: "I have a headache.", es: "Tengo dolor de cabeza.", fon: "ai jav a JÉ-deik" },
            { en: "I need a doctor.", es: "Necesito un médico.", fon: "ai nid a DÓK-tor" },
            { en: "Where is the hospital?", es: "¿Dónde está el hospital?", fon: "uér is ze JÓS-pi-tal" },
            { en: "It hurts here.", es: "Me duele aquí.", fon: "it jerts jir" }
          ],
          dialogue: {
            title: "En la consulta del médico",
            context: "Te sientes mal y visitas al médico.",
            lines: [
              { speaker: "Doctor", en: "Hello. What's the problem?", es: "Hola. ¿Cuál es el problema?" },
              { speaker: "You", choices: [
                { en: "I don't feel well. I have a headache.", es: "No me siento bien. Tengo dolor de cabeza.", ok: true },
                { en: "I'm fine, thank you.", es: "Estoy bien, gracias.", ok: false, why: "Viniste al médico porque no estás bien." },
                { en: "Where is the airport?", es: "¿Dónde está el aeropuerto?", ok: false, why: "Estás en el médico." }
              ]},
              { speaker: "Doctor", en: "I see. Do you have a fever?", es: "Ya veo. ¿Tiene fiebre?" },
              { speaker: "You", choices: [
                { en: "No, I don't. But I have a stomachache.", es: "No. Pero tengo dolor de estómago.", ok: true },
                { en: "Yes, I am a doctor.", es: "Sí, soy médico.", ok: false, why: "No responde a la pregunta de la fiebre." },
                { en: "Good morning.", es: "Buenos días.", ok: false, why: "Ya lo saludaste al entrar." }
              ]},
              { speaker: "Doctor", en: "Take this medicine. You will feel better.", es: "Tome esta medicina. Se sentirá mejor." }
            ]
          },
          writing: [
            { task: "Completa: I ___ a headache. (tener)", answer: ["have"], hint: "Verbo tener con 'I'..." },
            { task: "Completa: I don't ___ well. (sentirse)", answer: ["feel"], hint: "No me siento bien = I don't ___ well." }
          ],
          quiz: [
            { q: "¿Qué significa 'Head'?", opts: ["Estómago", "Cabeza", "Dolor", "Medicina"], a: 1 },
            { q: "Completa: I ___ a stomachache.", opts: ["am", "is", "have", "has"], a: 2 },
            { q: "¿Cómo se dice 'No me siento bien'?", opts: ["I'm fine", "I don't feel well", "I have a doctor", "I need help"], a: 1 },
            { q: "¿Qué significa 'Pain'?", opts: ["Dolor", "Cabeza", "Enfermo", "Ayuda"], a: 0 },
            { q: "Completa: She ___ a cold.", opts: ["have", "has", "is", "am"], a: 1 },
            { q: "¿Cómo se dice 'Necesito un médico'?", opts: ["I need a doctor", "I have a doctor", "I am a doctor", "Where is the doctor"], a: 0 }
          ]
        },
        {
          id: "a1-tech",
          area: "Tecnología",
          areaEn: "Technology",
          icon: "📱",
          color: "#b197fc",
          intro: "Tu teléfono, internet y contraseñas.",
          vocab: [
            { en: "Phone", es: "Teléfono", fon: "foun", emoji: "📱" },
            { en: "Computer", es: "Computadora", fon: "kom-PIÚ-ter", emoji: "💻" },
            { en: "Internet", es: "Internet", fon: "ÍN-ter-net", emoji: "🌐" },
            { en: "Password", es: "Contraseña", fon: "PÁS-uerd", emoji: "🔑" },
            { en: "Email", es: "Correo electrónico", fon: "Í-meil", emoji: "📧" },
            { en: "Screen", es: "Pantalla", fon: "skrin", emoji: "🖥️" },
            { en: "Charger", es: "Cargador", fon: "CHÁR-yer", emoji: "🔌" },
            { en: "Battery", es: "Batería", fon: "BÁ-te-ri", emoji: "🔋" }
          ],
          pron: [
            { en: "Phone", es: "Teléfono", fon: "foun", tip: "La 'ph' suena como 'f' y la 'o' como 'ou'.", emoji: "📱" },
            { en: "Password", es: "Contraseña", fon: "PÁS-uerd", tip: "Palabra compuesta: 'pass' + 'word'. Acento en 'PAS'.", emoji: "🔑" },
            { en: "Charger", es: "Cargador", fon: "CHÁR-yer", tip: "La 'ch' suena como en español y la 'g' como 'y' suave.", emoji: "🔌" }
          ],
          grammar: {
            title: "CAN / CAN'T (poder)",
            rule: "CAN significa 'poder'. Es igual para todas las personas: I can, you can, he can. La negativa es CAN'T (cannot). No se usa 'to' después: I can swim (no 'to swim').",
            examples: [
              { en: "I can use the computer.", es: "Puedo usar la computadora." },
              { en: "Can you help me?", es: "¿Puedes ayudarme?" },
              { en: "I can't find my password.", es: "No encuentro mi contraseña." },
              { en: "My phone can take photos.", es: "Mi teléfono puede tomar fotos." }
            ]
          },
          phrases: [
            { en: "What's the password?", es: "¿Cuál es la contraseña?", fon: "uáts ze PÁS-uerd" },
            { en: "My phone is dead.", es: "Mi teléfono está sin batería.", fon: "mai foun is ded" },
            { en: "I need a charger.", es: "Necesito un cargador.", fon: "ai nid a CHÁR-yer" },
            { en: "Can you help me?", es: "¿Puedes ayudarme?", fon: "can yu jelp mi" },
            { en: "I can't connect to the internet.", es: "No puedo conectarme a internet.", fon: "ai cant ko-NÉKT tu ze ÍN-ter-net" }
          ],
          dialogue: {
            title: "Problema con el teléfono",
            context: "Tu teléfono no funciona y pides ayuda.",
            lines: [
              { speaker: "Friend", en: "What's wrong?", es: "¿Qué pasa?" },
              { speaker: "You", choices: [
                { en: "My phone is dead. I need a charger.", es: "Mi teléfono está sin batería. Necesito un cargador.", ok: true },
                { en: "I have a headache.", es: "Tengo dolor de cabeza.", ok: false, why: "El problema es el teléfono." },
                { en: "Nice to meet you.", es: "Mucho gusto.", ok: false, why: "No es una presentación." }
              ]},
              { speaker: "Friend", en: "I have a charger. Can you use it?", es: "Tengo un cargador. ¿Puedes usarlo?" },
              { speaker: "You", choices: [
                { en: "Yes, I can. Thank you very much!", es: "Sí, puedo. ¡Muchas gracias!", ok: true },
                { en: "No, I don't have a phone.", es: "No, no tengo teléfono.", ok: false, why: "Acabas de decir que tu teléfono está sin batería." },
                { en: "Where is the hotel?", es: "¿Dónde está el hotel?", ok: false, why: "Fuera de contexto." }
              ]},
              { speaker: "Friend", en: "Here you go. No problem!", es: "Aquí tienes. ¡No hay problema!" }
            ]
          },
          writing: [
            { task: "Completa: I ___ use the computer. (poder)", answer: ["can"], hint: "Verbo poder..." },
            { task: "Completa: I ___ find my password. (no poder)", answer: ["can't", "cannot"], hint: "Negativa de can..." }
          ],
          quiz: [
            { q: "¿Qué significa 'Password'?", opts: ["Pantalla", "Contraseña", "Cargador", "Batería"], a: 1 },
            { q: "Completa: I ___ use the internet.", opts: ["can", "am", "have", "is"], a: 0 },
            { q: "¿Cómo se dice 'Mi teléfono está sin batería'?", opts: ["My phone is dead", "My phone is new", "My phone is big", "My phone is red"], a: 0 },
            { q: "Completa: She ___ swim. (no poder)", opts: ["can", "can't", "is", "have"], a: 1 },
            { q: "¿Qué significa 'Charger'?", opts: ["Cargador", "Pantalla", "Correo", "Computadora"], a: 0 },
            { q: "¿Cómo se dice '¿Puedes ayudarme?'", opts: ["Can you help me?", "Do you help me?", "Are you help me?", "Have you help me?"], a: 0 }
          ]
        },
        {
          id: "a1-society",
          area: "Sociedad",
          areaEn: "Society",
          icon: "🌍",
          color: "#ffa94d",
          intro: "Números, días, horas y datos personales.",
          vocab: [
            { en: "Today", es: "Hoy", fon: "tu-DÉI", emoji: "📅" },
            { en: "Tomorrow", es: "Mañana", fon: "tu-MÓ-rou", emoji: "🌅" },
            { en: "Week", es: "Semana", fon: "uik", emoji: "📆" },
            { en: "Year", es: "Año", fon: "yir", emoji: "🗓️" },
            { en: "Country", es: "País", fon: "KÁN-tri", emoji: "🌍" },
            { en: "City", es: "Ciudad", fon: "SÍ-ti", emoji: "🏙️" },
            { en: "Language", es: "Idioma", fon: "LÁN-guich", emoji: "🗣️" },
            { en: "People", es: "Gente / Personas", fon: "PÍ-pol", emoji: "👥" }
          ],
          pron: [
            { en: "Today", es: "Hoy", fon: "tu-DÉI", tip: "Acento al final: 'tu-DEI'.", emoji: "📅" },
            { en: "Country", es: "País", fon: "KÁN-tri", tip: "La 'ou' suena como 'a' corta.", emoji: "🌍" },
            { en: "Language", es: "Idioma", fon: "LÁN-guich", tip: "La 'gu' suena como 'g' y la 'age' como 'ich'.", emoji: "🗣️" }
          ],
          grammar: {
            title: "Preguntas con WH- (qué, dónde, cuándo...)",
            rule: "Para preguntar usamos: WHAT (qué), WHERE (dónde), WHEN (cuándo), WHO (quién), WHY (por qué), HOW (cómo). El orden es: WH- + verbo + sujeto.",
            examples: [
              { en: "Where are you from?", es: "¿De dónde eres?" },
              { en: "What is your name?", es: "¿Cuál es tu nombre?" },
              { en: "When is your birthday?", es: "¿Cuándo es tu cumpleaños?" },
              { en: "How old are you?", es: "¿Cuántos años tienes?" }
            ]
          },
          phrases: [
            { en: "How old are you?", es: "¿Cuántos años tienes?", fon: "jau old ar yu" },
            { en: "Where are you from?", es: "¿De dónde eres?", fon: "uér ar yu from" },
            { en: "What language do you speak?", es: "¿Qué idioma hablas?", fon: "uát LÁN-guich du yu spik" },
            { en: "I am from Spain.", es: "Soy de España.", fon: "ai am from spein" },
            { en: "Today is Monday.", es: "Hoy es lunes.", fon: "tu-DÉI is MÁN-dei" }
          ],
          dialogue: {
            title: "Hablando de tu país",
            context: "Alguien te pregunta sobre ti y tu país.",
            lines: [
              { speaker: "Maria", en: "Where are you from?", es: "¿De dónde eres?" },
              { speaker: "You", choices: [
                { en: "I'm from Argentina. I live in Buenos Aires.", es: "Soy de Argentina. Vivo en Buenos Aires.", ok: true },
                { en: "I'm fine, thanks.", es: "Estoy bien, gracias.", ok: false, why: "Te preguntó el origen." },
                { en: "I have a headache.", es: "Tengo dolor de cabeza.", ok: false, why: "Fuera de contexto." }
              ]},
              { speaker: "Maria", en: "Nice! What language do you speak?", es: "¡Qué bien! ¿Qué idioma hablas?" },
              { speaker: "You", choices: [
                { en: "I speak Spanish and a little English.", es: "Hablo español y un poco de inglés.", ok: true },
                { en: "I am 25 years old.", es: "Tengo 25 años.", ok: false, why: "Te preguntó el idioma, no la edad." },
                { en: "Goodbye!", es: "¡Adiós!", ok: false, why: "La conversación continúa." }
              ]},
              { speaker: "Maria", en: "That's great! Your English is good.", es: "¡Genial! Tu inglés es bueno." }
            ]
          },
          writing: [
            { task: "Completa: ___ are you from? (dónde)", answer: ["where"], hint: "Pregunta de lugar..." },
            { task: "Completa: ___ old are you? (cuántos)", answer: ["how"], hint: "Pregunta de edad: How ___ are you?" }
          ],
          quiz: [
            { q: "¿Qué significa 'Tomorrow'?", opts: ["Hoy", "Ayer", "Mañana", "Semana"], a: 2 },
            { q: "Completa: ___ is your name?", opts: ["Where", "What", "When", "Who"], a: 1 },
            { q: "¿Cómo se dice '¿De dónde eres?'", opts: ["What are you from?", "Where are you from?", "When are you from?", "Who are you from?"], a: 1 },
            { q: "¿Qué significa 'Language'?", opts: ["País", "Ciudad", "Idioma", "Gente"], a: 2 },
            { q: "Completa: ___ old are you?", opts: ["What", "Where", "How", "Who"], a: 2 },
            { q: "¿Cómo se dice 'Hoy es lunes'?", opts: ["Today is Monday", "Tomorrow is Monday", "Today is Sunday", "Today is Friday"], a: 0 }
          ]
        }
      ]
    },

    /* ==================== A2 — ELEMENTAL ==================== */
    {
      id: "a2",
      cefr: "A2",
      title: "Elemental",
      subtitle: "Rutinas, pasado simple y planes",
      color: "#4dabf7",
      icon: "🌤️",
      areas: [
        {
          id: "a2-daily",
          area: "Vida Diaria",
          areaEn: "Daily Life",
          icon: "☀️",
          color: "#22b8cf",
          intro: "Describe tu rutina diaria y tu casa.",
          vocab: [
            { en: "Wake up", es: "Despertarse", fon: "uéik ap", emoji: "⏰" },
            { en: "Breakfast", es: "Desayuno", fon: "BRÉK-fast", emoji: "🥞" },
            { en: "Commute", es: "Viaje al trabajo", fon: "ko-MIÚT", emoji: "🚇" },
            { en: "Laundry", es: "Lavandería / Ropa sucia", fon: "LÓN-dri", emoji: "🧺" },
            { en: "Neighborhood", es: "Vecindario", fon: "NÉI-bor-jud", emoji: "🏘️" },
            { en: "Routine", es: "Rutina", fon: "ru-TÍN", emoji: "🔁" },
            { en: "Tidy up", es: "Ordenar", fon: "TÁI-di ap", emoji: "🧹" },
            { en: "Relax", es: "Relajarse", fon: "ri-LÁKS", emoji: "😌" }
          ],
          pron: [
            { en: "Wake up", es: "Despertarse", fon: "uéik ap", tip: "La 'a' suena como 'ei'. Se dice junto: 'ueikap'.", emoji: "⏰" },
            { en: "Neighborhood", es: "Vecindario", fon: "NÉI-bor-jud", tip: "La 'gh' no se pronuncia. Acento en 'NEI'.", emoji: "🏘️" },
            { en: "Routine", es: "Rutina", fon: "ru-TÍN", tip: "Acento al final: 'ru-TIN'.", emoji: "🔁" }
          ],
          grammar: {
            title: "Presente simple + adverbios de frecuencia",
            rule: "Usamos el presente simple para rutinas. Con he/she/it el verbo añade -s (works, eats). Los adverbios van antes del verbo: always (100%), usually (90%), often (70%), sometimes (50%), never (0%).",
            examples: [
              { en: "I usually wake up at 7.", es: "Normalmente me despierto a las 7." },
              { en: "She always has breakfast.", es: "Ella siempre desayuna." },
              { en: "We sometimes relax at home.", es: "A veces descansamos en casa." },
              { en: "He never does the laundry.", es: "Él nunca lava la ropa." }
            ]
          },
          phrases: [
            { en: "I usually wake up at 7.", es: "Normalmente me despierto a las 7.", fon: "ai YÚ-yu-a-li uéik ap at SÉ-ven" },
            { en: "What time do you start work?", es: "¿A qué hora empiezas a trabajar?", fon: "uát taim du yu start uérk" },
            { en: "I'm always busy in the morning.", es: "Siempre estoy ocupado por la mañana.", fon: "aim ÓL-ueis BÍ-si in ze MÓR-ning" },
            { en: "How often do you go to the gym?", es: "¿Con qué frecuencia vas al gimnasio?", fon: "jau Ó-fen du yu gou tu ze yim" },
            { en: "I relax in the evening.", es: "Me relajo por la noche.", fon: "ai ri-LÁKS in ze ÍV-ning" }
          ],
          dialogue: {
            title: "Hablando de rutinas",
            context: "Un compañero te pregunta sobre tu día.",
            lines: [
              { speaker: "Tom", en: "What time do you usually wake up?", es: "¿A qué hora sueles despertarte?" },
              { speaker: "You", choices: [
                { en: "I usually wake up at 6:30. Then I have breakfast.", es: "Normalmente me despierto a las 6:30. Luego desayuno.", ok: true },
                { en: "I woke up yesterday.", es: "Me desperté ayer.", ok: false, why: "Te preguntó por tu rutina habitual, no ayer." },
                { en: "I like pizza.", es: "Me gusta la pizza.", ok: false, why: "Fuera de contexto." }
              ]},
              { speaker: "Tom", en: "Do you go to the gym?", es: "¿Vas al gimnasio?" },
              { speaker: "You", choices: [
                { en: "Yes, I sometimes go after work.", es: "Sí, a veces voy después del trabajo.", ok: true },
                { en: "Yes, I am a gym.", es: "Sí, soy un gimnasio.", ok: false, why: "Gramática incorrecta." },
                { en: "I have a dog.", es: "Tengo un perro.", ok: false, why: "No responde." }
              ]},
              { speaker: "Tom", en: "Nice! I never go to the gym. I'm too lazy!", es: "¡Qué bien! Yo nunca voy. ¡Soy muy vago!" }
            ]
          },
          writing: [
            { task: "Completa: She always ___ (have) breakfast.", answer: ["has"], hint: "Con 'she' el verbo añade -s: have → ..." },
            { task: "Completa: I ___ wake up at 7. (normalmente)", answer: ["usually"], hint: "Adverbio del 90%..." }
          ],
          quiz: [
            { q: "¿Qué significa 'Wake up'?", opts: ["Dormir", "Despertarse", "Desayunar", "Relajarse"], a: 1 },
            { q: "Completa: He ___ (work) in an office.", opts: ["work", "works", "working", "worked"], a: 1 },
            { q: "¿Cómo se dice 'Siempre'?", opts: ["Never", "Sometimes", "Always", "Often"], a: 2 },
            { q: "Completa: She ___ (have) breakfast at 8.", opts: ["have", "has", "having", "haves"], a: 1 },
            { q: "¿Qué significa 'Neighborhood'?", opts: ["Rutina", "Vecindario", "Lavandería", "Desayuno"], a: 1 },
            { q: "Completa: They ___ (go) to work by bus.", opts: ["goes", "go", "going", "went"], a: 1 }
          ]
        },
        {
          id: "a2-work",
          area: "Trabajo",
          areaEn: "Work",
          icon: "💼",
          color: "#4dabf7",
          intro: "Emails, llamadas y tareas de oficina.",
          vocab: [
            { en: "Deadline", es: "Fecha límite", fon: "DÉD-lain", emoji: "⏳" },
            { en: "Report", es: "Informe", fon: "ri-PÓRT", emoji: "📊" },
            { en: "Schedule", es: "Horario", fon: "SKÉ-yul", emoji: "📅" },
            { en: "Task", es: "Tarea", fon: "task", emoji: "✅" },
            { en: "Client", es: "Cliente", fon: "KLÁI-ent", emoji: "🤝" },
            { en: "Team", es: "Equipo", fon: "tim", emoji: "👥" },
            { en: "Overtime", es: "Horas extra", fon: "Ó-ver-taim", emoji: "🕐" },
            { en: "Promotion", es: "Ascenso", fon: "pro-MÓ-shon", emoji: "📈" }
          ],
          pron: [
            { en: "Deadline", es: "Fecha límite", fon: "DÉD-lain", tip: "Palabra compuesta: 'dead' + 'line'. Acento en 'DED'.", emoji: "⏳" },
            { en: "Schedule", es: "Horario", fon: "SKÉ-yul", tip: "La 'ch' suena como 'k' y la 'ule' como 'yul'.", emoji: "📅" },
            { en: "Promotion", es: "Ascenso", fon: "pro-MÓ-shon", tip: "Acento en 'MO'. La 'tion' suena como 'shon'.", emoji: "📈" }
          ],
          grammar: {
            title: "Pasado simple (verbos regulares)",
            rule: "Para hablar del pasado, los verbos regulares añaden -ed: work → worked, call → called, finish → finished. La negativa es didn't + verbo base: I didn't work.",
            examples: [
              { en: "I finished the report yesterday.", es: "Terminé el informe ayer." },
              { en: "She called the client.", es: "Ella llamó al cliente." },
              { en: "We worked overtime.", es: "Trabajamos horas extra." },
              { en: "I didn't check my email.", es: "No revisé mi correo." }
            ]
          },
          phrases: [
            { en: "Can we have a meeting?", es: "¿Podemos tener una reunión?", fon: "can ui jav a MÍ-ting" },
            { en: "I'll send you the report.", es: "Te envío el informe.", fon: "ail send yu ze ri-PÓRT" },
            { en: "What's the deadline?", es: "¿Cuál es la fecha límite?", fon: "uáts ze DÉD-lain" },
            { en: "I'm working on it.", es: "Estoy trabajando en ello.", fon: "aim UÉR-king on it" },
            { en: "Could you help me with this task?", es: "¿Podrías ayudarme con esta tarea?", fon: "cud yu jelp mi uiz zis task" }
          ],
          dialogue: {
            title: "Revisando tareas con el jefe",
            context: "Tu jefe te pregunta por el estado de un proyecto.",
            lines: [
              { speaker: "Manager", en: "Did you finish the report?", es: "¿Terminaste el informe?" },
              { speaker: "You", choices: [
                { en: "Yes, I finished it yesterday. I sent it by email.", es: "Sí, lo terminé ayer. Lo envié por correo.", ok: true },
                { en: "I finish it tomorrow.", es: "Lo termino mañana.", ok: false, why: "Te preguntó en pasado; y mezcla tiempos." },
                { en: "I'm fine, thanks.", es: "Estoy bien, gracias.", ok: false, why: "No responde la pregunta." }
              ]},
              { speaker: "Manager", en: "Great. When is the next deadline?", es: "Genial. ¿Cuándo es la próxima fecha límite?" },
              { speaker: "You", choices: [
                { en: "The deadline is next Friday.", es: "La fecha límite es el próximo viernes.", ok: true },
                { en: "Yes, I did.", es: "Sí, lo hice.", ok: false, why: "Te preguntó cuándo, no sí o no." },
                { en: "I have a team.", es: "Tengo un equipo.", ok: false, why: "No responde la pregunta." }
              ]},
              { speaker: "Manager", en: "Perfect. Good job!", es: "Perfecto. ¡Buen trabajo!" }
            ]
          },
          writing: [
            { task: "Completa: I ___ (finish) the report yesterday.", answer: ["finished"], hint: "Pasado de finish..." },
            { task: "Completa: She ___ (call) the client.", answer: ["called"], hint: "Pasado de call..." }
          ],
          quiz: [
            { q: "¿Qué significa 'Deadline'?", opts: ["Informe", "Fecha límite", "Horario", "Ascenso"], a: 1 },
            { q: "Completa: I ___ (work) late yesterday.", opts: ["work", "works", "worked", "working"], a: 2 },
            { q: "¿Cómo se dice 'Informe'?", opts: ["Report", "Task", "Team", "Client"], a: 0 },
            { q: "Completa: She ___ (finish) the task.", opts: ["finish", "finishes", "finished", "finishing"], a: 2 },
            { q: "¿Qué significa 'Promotion'?", opts: ["Horario", "Ascenso", "Cliente", "Equipo"], a: 1 },
            { q: "Completa: I ___ (not / check) my email.", opts: ["didn't check", "don't check", "not checked", "didn't checked"], a: 0 }
          ]
        },
        {
          id: "a2-travel",
          area: "Viajes",
          areaEn: "Travel",
          icon: "✈️",
          color: "#f783ac",
          intro: "Reservar hotel y moverse por la ciudad.",
          vocab: [
            { en: "Book", es: "Reservar", fon: "buk", emoji: "📖" },
            { en: "Reservation", es: "Reserva", fon: "re-ser-VÉI-shon", emoji: "📝" },
            { en: "Check in", es: "Registrarse (hotel)", fon: "chek in", emoji: "🔑" },
            { en: "Check out", es: "Dejar la habitación", fon: "chek aut", emoji: "🚪" },
            { en: "Sightseeing", es: "Turismo", fon: "SÁIT-si-ing", emoji: "📸" },
            { en: "Souvenir", es: "Recuerdo (souvenir)", fon: "su-ve-NÍR", emoji: "🎁" },
            { en: "Currency", es: "Moneda", fon: "KÉ-ren-si", emoji: "💱" },
            { en: "Round trip", es: "Ida y vuelta", fon: "raund trip", emoji: "🔁" }
          ],
          pron: [
            { en: "Reservation", es: "Reserva", fon: "re-ser-VÉI-shon", tip: "Acento en 'VEI'. La 'tion' suena como 'shon'.", emoji: "📝" },
            { en: "Souvenir", es: "Recuerdo", fon: "su-ve-NÍR", tip: "Acento al final: 'su-ve-NIR'.", emoji: "🎁" },
            { en: "Currency", es: "Moneda", fon: "KÉ-ren-si", tip: "La 'rr' suena como 'r' suave y la 'cy' como 'si'.", emoji: "💱" }
          ],
          grammar: {
            title: "GOING TO (planes futuros)",
            rule: "Para hablar de planes usamos 'going to' + verbo: I'm going to travel (voy a viajar). Es diferente de WILL, que se usa para decisiones espontáneas.",
            examples: [
              { en: "I'm going to book a hotel.", es: "Voy a reservar un hotel." },
              { en: "We're going to travel to Italy.", es: "Vamos a viajar a Italia." },
              { en: "She's going to do sightseeing.", es: "Ella va a hacer turismo." },
              { en: "Are you going to buy souvenirs?", es: "¿Vas a comprar recuerdos?" }
            ]
          },
          phrases: [
            { en: "I have a reservation.", es: "Tengo una reserva.", fon: "ai jav a re-ser-VÉI-shon" },
            { en: "What time is check-out?", es: "¿A qué hora es la salida?", fon: "uát taim is CHÉK-aut" },
            { en: "How do I get to the center?", es: "¿Cómo llego al centro?", fon: "jau du ai get tu ze SÉN-ter" },
            { en: "I'd like to book a room.", es: "Me gustaría reservar una habitación.", fon: "aid laik tu buk a rum" },
            { en: "Is breakfast included?", es: "¿Está incluido el desayuno?", fon: "is BRÉK-fast in-KLÚ-ded" }
          ],
          dialogue: {
            title: "Reservando una habitación",
            context: "Llamas a un hotel para reservar.",
            lines: [
              { speaker: "Receptionist", en: "Good afternoon. How can I help you?", es: "Buenas tardes. ¿Cómo puedo ayudarle?" },
              { speaker: "You", choices: [
                { en: "Hi, I'd like to book a room for two nights.", es: "Hola, me gustaría reservar una habitación por dos noches.", ok: true },
                { en: "I'm fine, thanks.", es: "Estoy bien, gracias.", ok: false, why: "Te preguntó cómo ayudar." },
                { en: "Where is the airport?", es: "¿Dónde está el aeropuerto?", ok: false, why: "Estás reservando un hotel." }
              ]},
              { speaker: "Receptionist", en: "Of course. Is breakfast included?", es: "Por supuesto. ¿Está incluido el desayuno?" },
              { speaker: "You", choices: [
                { en: "Yes, please. How much is it?", es: "Sí, por favor. ¿Cuánto cuesta?", ok: true },
                { en: "No, I don't have breakfast.", es: "No, no desayuno.", ok: false, why: "La pregunta es si quieres el servicio incluido." },
                { en: "Thank you, goodbye.", es: "Gracias, adiós.", ok: false, why: "Aún no terminaste la reserva." }
              ]},
              { speaker: "Receptionist", en: "It's 80 euros per night. Your reservation is confirmed.", es: "Son 80 euros por noche. Su reserva está confirmada." }
            ]
          },
          writing: [
            { task: "Completa: I'm ___ to book a hotel. (going)", answer: ["going"], hint: "Planes: going ___ + verbo." },
            { task: "Completa: We ___ going to travel. (verbo TO BE)", answer: ["are"], hint: "Con 'we' el verbo TO BE es..." }
          ],
          quiz: [
            { q: "¿Qué significa 'Book' (verbo)?", opts: ["Libro", "Reservar", "Leer", "Escribir"], a: 1 },
            { q: "Completa: I'm ___ to travel. (planes)", opts: ["go", "going", "went", "gone"], a: 1 },
            { q: "¿Cómo se dice 'Tengo una reserva'?", opts: ["I have a reservation", "I am a reservation", "I book a hotel", "I want a room"], a: 0 },
            { q: "¿Qué significa 'Check out'?", opts: ["Entrar", "Dejar la habitación", "Reservar", "Pagar"], a: 1 },
            { q: "Completa: She ___ going to buy souvenirs.", opts: ["am", "is", "are", "be"], a: 1 },
            { q: "¿Cómo se dice '¿Está incluido el desayuno?'", opts: ["Is breakfast included?", "Do you have breakfast?", "Where is breakfast?", "What is breakfast?"], a: 0 }
          ]
        },
        {
          id: "a2-health",
          area: "Salud",
          areaEn: "Health",
          icon: "🩺",
          color: "#51cf66",
          intro: "Farmacia, citas médicas y hábitos saludables.",
          vocab: [
            { en: "Pharmacy", es: "Farmacia", fon: "FÁR-ma-si", emoji: "💊" },
            { en: "Appointment", es: "Cita", fon: "a-PÓINT-ment", emoji: "📅" },
            { en: "Prescription", es: "Receta médica", fon: "pri-SKRÍP-shon", emoji: "📋" },
            { en: "Fever", es: "Fiebre", fon: "FÍ-ver", emoji: "🤒" },
            { en: "Cough", es: "Tos", fon: "kof", emoji: "😷" },
            { en: "Injury", es: "Lesión", fon: "ÍN-yu-ri", emoji: "🩹" },
            { en: "Allergy", es: "Alergia", fon: "Á-ler-yi", emoji: "🤧" },
            { en: "Recover", es: "Recuperarse", fon: "ri-KÁ-ver", emoji: "💪" }
          ],
          pron: [
            { en: "Pharmacy", es: "Farmacia", fon: "FÁR-ma-si", tip: "La 'ph' suena como 'f'. Acento en 'FAR'.", emoji: "💊" },
            { en: "Prescription", es: "Receta médica", fon: "pri-SKRÍP-shon", tip: "La 'tion' suena como 'shon'.", emoji: "📋" },
            { en: "Cough", es: "Tos", fon: "kof", tip: "La 'ough' suena como 'of'. ¡No se dice 'cog'!", emoji: "😷" }
          ],
          grammar: {
            title: "SHOULD / SHOULDN'T (consejos)",
            rule: "SHOULD significa 'deberías'. Se usa para dar consejos. SHOULDN'T es la negativa. No lleva 'to': You should rest (no 'to rest').",
            examples: [
              { en: "You should see a doctor.", es: "Deberías ver a un médico." },
              { en: "You shouldn't work so much.", es: "No deberías trabajar tanto." },
              { en: "You should rest and drink water.", es: "Deberías descansar y beber agua." },
              { en: "He should take his medicine.", es: "Él debería tomar su medicina." }
            ]
          },
          phrases: [
            { en: "I'd like to make an appointment.", es: "Me gustaría pedir una cita.", fon: "aid laik tu meik an a-PÓINT-ment" },
            { en: "I have a fever and a cough.", es: "Tengo fiebre y tos.", fon: "ai jav a FÍ-ver and a kof" },
            { en: "Do you have this medicine?", es: "¿Tiene esta medicina?", fon: "du yu jav zis MÉ-di-sin" },
            { en: "I'm allergic to penicillin.", es: "Soy alérgico a la penicilina.", fon: "aim a-LÉR-yik tu pe-ni-SÍ-lin" },
            { en: "I feel much better now.", es: "Me siento mucho mejor ahora.", fon: "ai fil mach BÉ-ter nau" }
          ],
          dialogue: {
            title: "En la farmacia",
            context: "Vas a la farmacia a comprar medicina.",
            lines: [
              { speaker: "Pharmacist", en: "Hello. Can I help you?", es: "Hola. ¿Puedo ayudarle?" },
              { speaker: "You", choices: [
                { en: "Yes, I have a cough. Do you have something for it?", es: "Sí, tengo tos. ¿Tiene algo para eso?", ok: true },
                { en: "I'd like a coffee, please.", es: "Quisiera un café, por favor.", ok: false, why: "Estás en una farmacia." },
                { en: "Where is the beach?", es: "¿Dónde está la playa?", ok: false, why: "Fuera de contexto." }
              ]},
              { speaker: "Pharmacist", en: "Yes, this syrup is good. Are you allergic to anything?", es: "Sí, este jarabe es bueno. ¿Es alérgico a algo?" },
              { speaker: "You", choices: [
                { en: "No, I'm not allergic to anything.", es: "No, no soy alérgico a nada.", ok: true },
                { en: "Yes, I have a cough.", es: "Sí, tengo tos.", ok: false, why: "Te preguntó por alergias, no por la tos." },
                { en: "I am a pharmacist.", es: "Soy farmacéutico.", ok: false, why: "No responde." }
              ]},
              { speaker: "Pharmacist", en: "Perfect. Take it twice a day. You should rest.", es: "Perfecto. Tómelo dos veces al día. Debería descansar." }
            ]
          },
          writing: [
            { task: "Completa: You ___ rest. (deberías)", answer: ["should"], hint: "Consejo con SHOULD..." },
            { task: "Completa: You ___ work so much. (no deberías)", answer: ["shouldn't", "should not"], hint: "Consejo negativo..." }
          ],
          quiz: [
            { q: "¿Qué significa 'Fever'?", opts: ["Tos", "Fiebre", "Alergia", "Lesión"], a: 1 },
            { q: "Completa: You ___ see a doctor.", opts: ["should", "are", "have", "do"], a: 0 },
            { q: "¿Cómo se dice 'Farmacia'?", opts: ["Hospital", "Pharmacy", "Doctor", "Medicine"], a: 1 },
            { q: "Completa: You ___ smoke. (no deberías)", opts: ["should", "shouldn't", "don't", "aren't"], a: 1 },
            { q: "¿Qué significa 'Appointment'?", opts: ["Receta", "Cita", "Fiebre", "Tos"], a: 1 },
            { q: "¿Cómo se dice 'Soy alérgico a la penicilina'?", opts: ["I have penicillin", "I'm allergic to penicillin", "I need penicillin", "I am penicillin"], a: 1 }
          ]
        },
        {
          id: "a2-tech",
          area: "Tecnología",
          areaEn: "Technology",
          icon: "📱",
          color: "#b197fc",
          intro: "Redes sociales, apps y compras online.",
          vocab: [
            { en: "Download", es: "Descargar", fon: "DAUN-loud", emoji: "⬇️" },
            { en: "Upload", es: "Subir", fon: "ÁP-loud", emoji: "⬆️" },
            { en: "Account", es: "Cuenta", fon: "a-KÁUNT", emoji: "👤" },
            { en: "App", es: "Aplicación", fon: "ap", emoji: "📲" },
            { en: "Online shopping", es: "Compras en línea", fon: "ON-lain SHÓ-ping", emoji: "🛒" },
            { en: "Update", es: "Actualizar", fon: "AP-deit", emoji: "🔄" },
            { en: "Backup", es: "Copia de seguridad", fon: "BÁK-ap", emoji: "💾" },
            { en: "Notification", es: "Notificación", fon: "nou-ti-fi-KÉI-shon", emoji: "🔔" }
          ],
          pron: [
            { en: "Download", es: "Descargar", fon: "DAUN-loud", tip: "Compuesta: 'down' + 'load'. Acento en 'DAUN'.", emoji: "⬇️" },
            { en: "Account", es: "Cuenta", fon: "a-KÁUNT", tip: "Acento en 'KAUNT'. La 'ou' suena como 'au'.", emoji: "👤" },
            { en: "Notification", es: "Notificación", fon: "nou-ti-fi-KÉI-shon", tip: "Acento en 'KEI'. La 'tion' suena como 'shon'.", emoji: "🔔" }
          ],
          grammar: {
            title: "Presente continuo (acciones ahora)",
            rule: "Para acciones que ocurren ahora: am/is/are + verbo-ing. Ejemplo: I am downloading (estoy descargando). Se usa también para planes futuros cercanos.",
            examples: [
              { en: "I'm downloading a new app.", es: "Estoy descargando una app nueva." },
              { en: "She's updating her profile.", es: "Ella está actualizando su perfil." },
              { en: "We're shopping online.", es: "Estamos comprando en línea." },
              { en: "Are you using the internet?", es: "¿Estás usando internet?" }
            ]
          },
          phrases: [
            { en: "I can't log in to my account.", es: "No puedo iniciar sesión en mi cuenta.", fon: "ai cant log in tu mai a-KÁUNT" },
            { en: "How do I download the app?", es: "¿Cómo descargo la app?", fon: "jau du ai DAUN-loud ze ap" },
            { en: "My phone needs an update.", es: "Mi teléfono necesita una actualización.", fon: "mai foun nidz an AP-deit" },
            { en: "Did you get my email?", es: "¿Recibiste mi correo?", fon: "did yu get mai Í-meil" },
            { en: "I always back up my files.", es: "Siempre hago copia de seguridad de mis archivos.", fon: "ai ÓL-ueis bák ap mai failz" }
          ],
          dialogue: {
            title: "Ayuda con una cuenta online",
            context: "No puedes entrar a tu cuenta y llamas a soporte.",
            lines: [
              { speaker: "Support", en: "Hello, technical support. How can I help?", es: "Hola, soporte técnico. ¿Cómo puedo ayudar?" },
              { speaker: "You", choices: [
                { en: "Hi, I can't log in to my account.", es: "Hola, no puedo iniciar sesión en mi cuenta.", ok: true },
                { en: "I'm downloading a movie.", es: "Estoy descargando una película.", ok: false, why: "El problema es que no puedes entrar." },
                { en: "I want to buy shoes.", es: "Quiero comprar zapatos.", ok: false, why: "Fuera de contexto." }
              ]},
              { speaker: "Support", en: "Did you forget your password?", es: "¿Olvidó su contraseña?" },
              { speaker: "You", choices: [
                { en: "Yes, I think so. Can you help me reset it?", es: "Sí, creo que sí. ¿Puede ayudarme a restablecerla?", ok: true },
                { en: "No, I have a new phone.", es: "No, tengo un teléfono nuevo.", ok: false, why: "No responde bien a la pregunta." },
                { en: "Thank you, goodbye.", es: "Gracias, adiós.", ok: false, why: "Aún necesitas ayuda." }
              ]},
              { speaker: "Support", en: "No problem. I'll send you a link to reset it.", es: "No hay problema. Le enviaré un enlace para restablecerla." }
            ]
          },
          writing: [
            { task: "Completa: I'm ___ (download) a new app.", answer: ["downloading"], hint: "Presente continuo: verbo + ing..." },
            { task: "Completa: She is ___ (update) her profile.", answer: ["updating"], hint: "update + ing..." }
          ],
          quiz: [
            { q: "¿Qué significa 'Download'?", opts: ["Subir", "Descargar", "Actualizar", "Cuenta"], a: 1 },
            { q: "Completa: I'm ___ (use) the internet.", opts: ["use", "uses", "using", "used"], a: 2 },
            { q: "¿Cómo se dice 'Cuenta'?", opts: ["App", "Account", "Backup", "Update"], a: 1 },
            { q: "Completa: She is ___ (shop) online.", opts: ["shop", "shops", "shopping", "shopped"], a: 2 },
            { q: "¿Qué significa 'Notification'?", opts: ["Notificación", "Copia de seguridad", "Actualización", "Cuenta"], a: 0 },
            { q: "¿Cómo se dice 'No puedo iniciar sesión'?", opts: ["I can't log in", "I don't log in", "I'm not log in", "I not log in"], a: 0 }
          ]
        },
        {
          id: "a2-society",
          area: "Sociedad",
          areaEn: "Society",
          icon: "🌍",
          color: "#ffa94d",
          intro: "Hablar de tu ciudad, costumbres y planes.",
          vocab: [
            { en: "Culture", es: "Cultura", fon: "KÁL-cher", emoji: "🎭" },
            { en: "Tradition", es: "Tradición", fon: "tra-DÍ-shon", emoji: "🎉" },
            { en: "Festival", es: "Festival", fon: "FÉS-ti-val", emoji: "🎊" },
            { en: "Public transport", es: "Transporte público", fon: "PÁ-blik TRÁNS-port", emoji: "🚌" },
            { en: "Population", es: "Población", fon: "po-piu-LÉI-shon", emoji: "👥" },
            { en: "Local", es: "Local", fon: "LÓU-kol", emoji: "📍" },
            { en: "Weather", es: "Clima / Tiempo", fon: "UÉ-der", emoji: "🌦️" },
            { en: "Plan", es: "Planear", fon: "plan", emoji: "📋" }
          ],
          pron: [
            { en: "Culture", es: "Cultura", fon: "KÁL-cher", tip: "La 'ture' suena como 'cher'.", emoji: "🎭" },
            { en: "Tradition", es: "Tradición", fon: "tra-DÍ-shon", tip: "Acento en 'DI'. La 'tion' suena como 'shon'.", emoji: "🎉" },
            { en: "Weather", es: "Clima", fon: "UÉ-der", tip: "La 'w' suena como 'u' y la 'th' como 'd' suave.", emoji: "🌦️" }
          ],
          grammar: {
            title: "Comparativos y superlativos",
            rule: "Para comparar: adjetivo corto + -er (bigger) o more + adjetivo largo (more interesting). Para el superlativo: the + -est (the biggest) o the most + adjetivo.",
            examples: [
              { en: "My city is bigger than yours.", es: "Mi ciudad es más grande que la tuya." },
              { en: "This festival is more popular.", es: "Este festival es más popular." },
              { en: "It's the best restaurant in town.", es: "Es el mejor restaurante de la ciudad." },
              { en: "Public transport is cheaper than taxis.", es: "El transporte público es más barato que los taxis." }
            ]
          },
          phrases: [
            { en: "What's the weather like?", es: "¿Cómo está el clima?", fon: "uáts ze UÉ-der laik" },
            { en: "There is a big festival here.", es: "Hay un gran festival aquí.", fon: "zer is a big FÉS-ti-val jir" },
            { en: "What are you planning to do?", es: "¿Qué planeas hacer?", fon: "uát ar yu PLÁ-ning tu du" },
            { en: "My city is bigger than yours.", es: "Mi ciudad es más grande que la tuya.", fon: "mai SÍ-ti is BÍ-ger zan yorz" },
            { en: "It's the most beautiful place.", es: "Es el lugar más hermoso.", fon: "its ze moust BIÚ-ti-ful pleis" }
          ],
          dialogue: {
            title: "Comparando ciudades",
            context: "Hablas con un amigo sobre tu ciudad natal.",
            lines: [
              { speaker: "Lucy", en: "What's your city like?", es: "¿Cómo es tu ciudad?" },
              { speaker: "You", choices: [
                { en: "It's big and very busy. There are many festivals.", es: "Es grande y muy ajetreada. Hay muchos festivales.", ok: true },
                { en: "It's fine, thanks.", es: "Está bien, gracias.", ok: false, why: "Te preguntó cómo es la ciudad." },
                { en: "I'm from Spain.", es: "Soy de España.", ok: false, why: "Parcialmente responde, pero no describe." }
              ]},
              { speaker: "Lucy", en: "Is it bigger than my city?", es: "¿Es más grande que mi ciudad?" },
              { speaker: "You", choices: [
                { en: "Yes, it's much bigger. But yours is quieter.", es: "Sí, es mucho más grande. Pero la tuya es más tranquila.", ok: true },
                { en: "Yes, I have a car.", es: "Sí, tengo un coche.", ok: false, why: "No responde a la comparación." },
                { en: "Goodbye!", es: "¡Adiós!", ok: false, why: "La conversación continúa." }
              ]},
              { speaker: "Lucy", en: "That's true! I love quiet cities.", es: "¡Es verdad! Me encantan las ciudades tranquilas." }
            ]
          },
          writing: [
            { task: "Completa: My city is ___ (big) than yours.", answer: ["bigger"], hint: "Comparativo de 'big'..." },
            { task: "Completa: It's the ___ (beautiful) place.", answer: ["most beautiful"], hint: "Superlativo de adjetivo largo..." }
          ],
          quiz: [
            { q: "¿Qué significa 'Weather'?", opts: ["Cultura", "Clima", "Festival", "Población"], a: 1 },
            { q: "Completa: My city is ___ (big) than yours.", opts: ["big", "bigger", "biggest", "more big"], a: 1 },
            { q: "¿Cómo se dice 'Tradición'?", opts: ["Culture", "Tradition", "Festival", "Local"], a: 1 },
            { q: "Completa: It's the ___ (good) restaurant.", opts: ["good", "better", "best", "most good"], a: 2 },
            { q: "¿Qué significa 'Public transport'?", opts: ["Población", "Transporte público", "Clima", "Cultura"], a: 1 },
            { q: "Completa: This festival is ___ (popular) than that one.", opts: ["popularer", "more popular", "most popular", "popular"], a: 1 }
          ]
        }
      ]
    },
/* ==================== B1 — INTERMEDIO ==================== */
  {
    id: "b1",
    cefr: "B1",
    title: "Intermedio",
    subtitle: "Experiencias, opiniones y situaciones cotidianas",
    color: "#845ef7",
    icon: "🚀",
    areas: [
      {
        id: "b1-daily",
        area: "Vida Diaria",
        areaEn: "Daily Life",
        icon: "☀️",
        color: "#22b8cf",
        intro: "Contar experiencias y hablar de cambios en tu vida.",
        vocab: [
          { en: "Lifestyle", es: "Estilo de vida", fon: "LÁIF-stail", emoji: "🏃" },
          { en: "Balance", es: "Equilibrio", fon: "BÁ-lans", emoji: "⚖️" },
          { en: "Habit", es: "Hábito", fon: "JÁ-bit", emoji: "🔁" },
          { en: "Overwhelmed", es: "Abrumado", fon: "ou-ver-UÉLMD", emoji: "😵" },
          { en: "Prioritize", es: "Priorizar", fon: "prai-Ó-ri-taiz", emoji: "🎯" },
          { en: "Neighborhood", es: "Vecindario", fon: "NÉI-bor-jud", emoji: "🏘️" },
          { en: "Commute", es: "Trayecto al trabajo", fon: "ko-MIÚT", emoji: "🚇" },
          { en: "Free time", es: "Tiempo libre", fon: "fri taim", emoji: "🛋️" }
        ],
        pron: [
          { en: "Overwhelmed", es: "Abrumado", fon: "ou-ver-UÉLMD", tip: "Acento en 'UELMD'. Termina con sonido 'md'.", emoji: "😵" },
          { en: "Prioritize", es: "Priorizar", fon: "prai-Ó-ri-taiz", tip: "Acento en 'O'. Termina en 'taiz'.", emoji: "🎯" },
          { en: "Lifestyle", es: "Estilo de vida", fon: "LÁIF-stail", tip: "Compuesta de 'life' + 'style'. Acento en 'LAIF'.", emoji: "🏃" }
        ],
        grammar: {
          title: "Present perfect (experiencias)",
          rule: "Usamos have/has + participio pasado para experiencias sin tiempo específico. I have lived (he vivido). Con 'ever/never/just/already/yet'.",
          examples: [
            { en: "I have lived in three countries.", es: "He vivido en tres países." },
            { en: "Have you ever tried yoga?", es: "¿Alguna vez has probado el yoga?" },
            { en: "She has just changed her lifestyle.", es: "Ella acaba de cambiar su estilo de vida." },
            { en: "I haven't found a good balance yet.", es: "Todavía no he encontrado un buen equilibrio." }
          ]
        },
        phrases: [
          { en: "I've been really busy lately.", es: "He estado muy ocupado últimamente.", fon: "aiv bin RÍ-li BÍ-si LÉIT-li" },
          { en: "I'm trying to find a better balance.", es: "Estoy intentando encontrar un mejor equilibrio.", fon: "aim TRÁI-ing tu faind a BÉ-ter BÁ-lans" },
          { en: "Have you ever lived abroad?", es: "¿Alguna vez has vivido en el extranjero?", fon: "jav yu É-ver livd a-BRÓD" },
          { en: "It has changed a lot.", es: "Ha cambiado mucho.", fon: "it jaz CHEINYD a lot" },
          { en: "I need to prioritize my free time.", es: "Necesito priorizar mi tiempo libre.", fon: "ai nid tu prai-Ó-ri-taiz mai fri taim" }
        ],
        dialogue: {
          title: "Hablando de cambios de vida",
          context: "Un amigo te cuenta que cambió de trabajo.",
          lines: [
            { speaker: "Alex", en: "I've just changed jobs. I feel much better now.", es: "Acabo de cambiar de trabajo. Me siento mucho mejor ahora." },
            { speaker: "You", choices: [
              { en: "That's great! Have you found a better balance?", es: "¡Qué bien! ¿Has encontrado un mejor equilibrio?", ok: true },
              { en: "I changed jobs yesterday.", es: "Cambié de trabajo ayer.", ok: false, why: "No reaccionas a su noticia; hablas de ti." },
              { en: "Where is the office?", es: "¿Dónde está la oficina?", ok: false, why: "Fuera de contexto." }
            ]},
            { speaker: "Alex", en: "Yes! I have more free time and I'm less overwhelmed.", es: "¡Sí! Tengo más tiempo libre y estoy menos abrumado." },
            { speaker: "You", choices: [
              { en: "I'm happy for you. I should prioritize my time too.", es: "Me alegro por ti. Yo también debería priorizar mi tiempo.", ok: true },
              { en: "I have a headache.", es: "Tengo dolor de cabeza.", ok: false, why: "Fuera de contexto." },
              { en: "Goodbye!", es: "¡Adiós!", ok: false, why: "Cortas la conversación sin motivo." }
            ]},
            { speaker: "Alex", en: "Exactly! It's all about balance.", es: "¡Exacto! Todo es cuestión de equilibrio." }
          ]
        },
        writing: [
          { task: "Completa: I have ___ (live) in three countries.", answer: ["lived"], hint: "Participio de live..." },
          { task: "Completa: She has ___ (change) her lifestyle.", answer: ["changed"], hint: "Participio de change..." }
        ],
        quiz: [
          { q: "¿Qué significa 'Overwhelmed'?", opts: ["Relajado", "Abrumado", "Ocupado", "Feliz"], a: 1 },
          { q: "Completa: I have ___ (be) very busy.", opts: ["be", "been", "was", "being"], a: 1 },
          { q: "¿Cómo se dice 'Estilo de vida'?", opts: ["Free time", "Habit", "Lifestyle", "Balance"], a: 2 },
          { q: "Completa: Have you ever ___ (try) yoga?", opts: ["try", "tried", "trying", "tries"], a: 1 },
          { q: "¿Qué significa 'Prioritize'?", opts: ["Priorizar", "Equilibrio", "Hábito", "Vecindario"], a: 0 },
          { q: "Completa: She ___ just changed her job.", opts: ["have", "has", "is", "was"], a: 1 }
        ]
      },
      {
        id: "b1-work",
        area: "Trabajo",
        areaEn: "Work",
        icon: "💼",
        color: "#4dabf7",
        intro: "Reuniones, negociación y describir tu experiencia.",
        vocab: [
          { en: "Negotiate", es: "Negociar", fon: "ni-GÓU-shi-eit", emoji: "🤝" },
          { en: "Proposal", es: "Propuesta", fon: "pro-PÓU-sol", emoji: "📄" },
          { en: "Feedback", es: "Comentarios / Retroalimentación", fon: "FÍD-bak", emoji: "💬" },
          { en: "Responsibility", es: "Responsabilidad", fon: "ri-spon-si-BÍ-li-ti", emoji: "✅" },
          { en: "Achieve", es: "Lograr", fon: "a-CHÍV", emoji: "🏆" },
          { en: "Colleague", es: "Colega", fon: "KÓ-lig", emoji: "👥" },
          { en: "Workload", es: "Carga de trabajo", fon: "UÉRK-loud", emoji: "📚" },
          { en: "Promote", es: "Ascender / Promocionar", fon: "pro-MÓUT", emoji: "📈" }
        ],
        pron: [
          { en: "Negotiate", es: "Negociar", fon: "ni-GÓU-shi-eit", tip: "4 sílabas: 'ni-GOU-shi-eit'. Acento en 'GOU'.", emoji: "🤝" },
          { en: "Proposal", es: "Propuesta", fon: "pro-PÓU-sol", tip: "Acento en 'POU'. Termina suave en 'sol'.", emoji: "📄" },
          { en: "Achieve", es: "Lograr", fon: "a-CHÍV", tip: "La 'chieve' suena como 'chiv'.", emoji: "🏆" }
        ],
        grammar: {
          title: "Pasado simple vs Present perfect",
          rule: "Pasado simple: acción terminada con tiempo específico (I worked yesterday). Present perfect: experiencia o conexión con el presente (I have worked here for 3 years).",
          examples: [
            { en: "I negotiated the contract last week.", es: "Negocié el contrato la semana pasada." },
            { en: "I have worked here for three years.", es: "He trabajado aquí durante tres años." },
            { en: "She achieved her goals in 2024.", es: "Ella logró sus metas en 2024." },
            { en: "We have just received your proposal.", es: "Acabamos de recibir su propuesta." }
          ]
        },
        phrases: [
          { en: "Let's discuss the proposal.", es: "Analicemos la propuesta.", fon: "lets dis-KÁS ze pro-PÓU-sol" },
          { en: "Could you give me some feedback?", es: "¿Podrías darme tu opinión?", fon: "cud yu giv mi sam FÍD-bak" },
          { en: "I have five years of experience.", es: "Tengo cinco años de experiencia.", fon: "ai jav fáiv yirz ov eks-PÍ-ri-ens" },
          { en: "We need to negotiate the deadline.", es: "Necesitamos negociar la fecha límite.", fon: "ui nid tu ni-GÓU-shi-eit ze DÉD-lain" },
          { en: "My workload is too heavy.", es: "Mi carga de trabajo es demasiado pesada.", fon: "mai UÉRK-loud is tu JÉ-vi" }
        ],
        dialogue: {
          title: "Reunión de negociación",
          context: "Negocias una fecha límite con un cliente.",
          lines: [
            { speaker: "Client", en: "We need the project by Friday.", es: "Necesitamos el proyecto para el viernes." },
            { speaker: "You", choices: [
              { en: "I understand, but my workload is heavy. Could we negotiate the deadline?", es: "Entiendo, pero mi carga de trabajo es pesada. ¿Podríamos negociar la fecha límite?", ok: true },
              { en: "No, I'm fine.", es: "No, estoy bien.", ok: false, why: "No responde a la petición." },
              { en: "Where is the meeting?", es: "¿Dónde es la reunión?", ok: false, why: "Ya estás en la reunión." }
            ]},
            { speaker: "Client", en: "What date do you suggest?", es: "¿Qué fecha sugieres?" },
            { speaker: "You", choices: [
              { en: "I can send the proposal by Monday. Is that okay?", es: "Puedo enviar la propuesta el lunes. ¿Está bien?", ok: true },
              { en: "I have five years of experience.", es: "Tengo cinco años de experiencia.", ok: false, why: "No responde a la fecha." },
              { en: "Thank you, goodbye.", es: "Gracias, adiós.", ok: false, why: "La negociación no ha terminado." }
            ]},
            { speaker: "Client", en: "Monday works. Thank you for your flexibility.", es: "El lunes funciona. Gracias por su flexibilidad." }
          ]
        },
        writing: [
          { task: "Completa: I have ___ (work) here for three years.", answer: ["worked"], hint: "Present perfect: have + participio..." },
          { task: "Completa: She ___ (achieve) her goals last year.", answer: ["achieved"], hint: "Pasado simple de achieve..." }
        ],
        quiz: [
          { q: "¿Qué significa 'Feedback'?", opts: ["Propuesta", "Comentarios", "Colega", "Responsabilidad"], a: 1 },
          { q: "Completa: I have ___ (work) here for 3 years.", opts: ["work", "worked", "working", "works"], a: 1 },
          { q: "¿Cómo se dice 'Negociar'?", opts: ["Negotiate", "Propose", "Achieve", "Promote"], a: 0 },
          { q: "Completa: She ___ (negotiate) the contract last week.", opts: ["have negotiated", "negotiated", "negotiate", "negotiating"], a: 1 },
          { q: "¿Qué significa 'Workload'?", opts: ["Carga de trabajo", "Propuesta", "Ascenso", "Experiencia"], a: 0 },
          { q: "Completa: We have ___ (receive) your proposal.", opts: ["receive", "received", "receiving", "receives"], a: 1 }
        ]
      },
      {
        id: "b1-travel",
        area: "Viajes",
        areaEn: "Travel",
        icon: "✈️",
        color: "#f783ac",
        intro: "Problemas de viaje y hablar de experiencias.",
        vocab: [
          { en: "Delay", es: "Retraso", fon: "di-LÉI", emoji: "⏰" },
          { en: "Cancel", es: "Cancelar", fon: "KÁN-sel", emoji: "❌" },
          { en: "Lost luggage", es: "Equipaje perdido", fon: "lost LÁ-gich", emoji: "🧳" },
          { en: "Destination", es: "Destino", fon: "des-ti-NÉI-shon", emoji: "📍" },
          { en: "Itinerary", es: "Itinerario", fon: "ai-TÍ-ne-ra-ri", emoji: "🗺️" },
          { en: "Accommodation", es: "Alojamiento", fon: "a-ko-mo-DÉI-shon", emoji: "🏨" },
          { en: "Budget", es: "Presupuesto", fon: "BÁ-yet", emoji: "💰" },
          { en: "Experience", es: "Experiencia", fon: "eks-PÍ-ri-ens", emoji: "🌟" }
        ],
        pron: [
          { en: "Delay", es: "Retraso", fon: "di-LÉI", tip: "Acento en 'LEI'. La 'ay' suena como 'ei'.", emoji: "⏰" },
          { en: "Itinerary", es: "Itinerario", fon: "ai-TÍ-ne-ra-ri", tip: "5 sílabas: 'ai-TI-ne-ra-ri'. Acento en 'TI'.", emoji: "🗺️" },
          { en: "Accommodation", es: "Alojamiento", fon: "a-ko-mo-DÉI-shon", tip: "5 sílabas. Acento en 'DEI'. Doble 'm'.", emoji: "🏨" }
        ],
        grammar: {
          title: "Preguntas indirectas (más educadas)",
          rule: "Para sonar más educado: Could you tell me...? / Do you know...? El orden cambia: no se invierte el sujeto y el verbo. Could you tell me where the gate is? (no 'where is the gate').",
          examples: [
            { en: "Could you tell me where the gate is?", es: "¿Podría decirme dónde está la puerta?" },
            { en: "Do you know if the flight is delayed?", es: "¿Sabe si el vuelo está retrasado?" },
            { en: "Could you tell me how much it costs?", es: "¿Podría decirme cuánto cuesta?" },
            { en: "Do you know where I can find a taxi?", es: "¿Sabe dónde puedo encontrar un taxi?" }
          ]
        },
        phrases: [
          { en: "My flight has been delayed.", es: "Mi vuelo ha sido retrasado.", fon: "mai flait jaz bin di-LÉID" },
          { en: "Could you tell me where the gate is?", es: "¿Podría decirme dónde está la puerta?", fon: "cud yu tel mi uér ze gueit is" },
          { en: "My luggage is lost.", es: "Mi equipaje está perdido.", fon: "mai LÁ-gich is lost" },
          { en: "I've never been to this city before.", es: "Nunca he estado en esta ciudad antes.", fon: "aiv NÉ-ver bin tu zis SÍ-ti bi-FÓR" },
          { en: "Do you know if the hotel is far?", es: "¿Sabe si el hotel está lejos?", fon: "du yu nou if ze jo-TÉL is far" }
        ],
        dialogue: {
          title: "Vuelo retrasado",
          context: "Tu vuelo tiene un retraso y hablas con el personal.",
          lines: [
            { speaker: "Staff", en: "Hello. How can I help you?", es: "Hola. ¿Cómo puedo ayudarle?" },
            { speaker: "You", choices: [
              { en: "My flight has been delayed. Could you tell me when it will leave?", es: "Mi vuelo ha sido retrasado. ¿Podría decirme cuándo saldrá?", ok: true },
              { en: "I want a coffee.", es: "Quiero un café.", ok: false, why: "Fuera de contexto." },
              { en: "Nice to meet you.", es: "Mucho gusto.", ok: false, why: "No es una presentación." }
            ]},
            { speaker: "Staff", en: "It's delayed by two hours. Do you know your gate?", es: "Está retrasado dos horas. ¿Sabe cuál es su puerta?" },
            { speaker: "You", choices: [
              { en: "No, I don't. Could you tell me where it is?", es: "No, no lo sé. ¿Podría decirme dónde está?", ok: true },
              { en: "Yes, I have a ticket.", es: "Sí, tengo un billete.", ok: false, why: "No responde a la puerta." },
              { en: "I've never been here.", es: "Nunca he estado aquí.", ok: false, why: "No responde a la pregunta." }
            ]},
            { speaker: "Staff", en: "It's gate B12. Sorry for the delay!", es: "Es la puerta B12. ¡Perdón por el retraso!" }
          ]
        },
        writing: [
          { task: "Completa: Could you tell me where the gate ___? (verbo TO BE)", answer: ["is"], hint: "En preguntas indirectas el verbo va al final..." },
          { task: "Completa: My flight has been ___ (delay).", answer: ["delayed"], hint: "Participio de delay..." }
        ],
        quiz: [
          { q: "¿Qué significa 'Delay'?", opts: ["Cancelación", "Retraso", "Destino", "Presupuesto"], a: 1 },
          { q: "Completa: Could you tell me where the hotel ___?", opts: ["is", "are", "be", "was"], a: 0 },
          { q: "¿Cómo se dice 'Equipaje perdido'?", opts: ["Lost luggage", "Delay", "Destination", "Itinerary"], a: 0 },
          { q: "Completa: I've never ___ (be) to this city.", opts: ["be", "been", "was", "being"], a: 1 },
          { q: "¿Qué significa 'Itinerary'?", opts: ["Alojamiento", "Itinerario", "Retraso", "Presupuesto"], a: 1 },
          { q: "Completa: Do you know if the flight ___ delayed?", opts: ["is", "are", "be", "was"], a: 0 }
        ]
      },
      {
        id: "b1-health",
        area: "Salud",
        areaEn: "Health",
        icon: "🩺",
        color: "#51cf66",
        intro: "Describir síntomas complejos y hablar de bienestar.",
        vocab: [
          { en: "Symptom", es: "Síntoma", fon: "SÍMP-tom", emoji: "🤒" },
          { en: "Treatment", es: "Tratamiento", fon: "TRÍT-ment", emoji: "💉" },
          { en: "Injury", es: "Lesión", fon: "ÍN-yu-ri", emoji: "🩹" },
          { en: "Recovery", es: "Recuperación", fon: "ri-KÁ-ve-ri", emoji: "💪" },
          { en: "Wellbeing", es: "Bienestar", fon: "UÉL-bí-ing", emoji: "🧘" },
          { en: "Stress", es: "Estrés", fon: "stres", emoji: "😰" },
          { en: "Chronic", es: "Crónico", fon: "KRÓ-nik", emoji: "🔄" },
          { en: "Checkup", es: "Revisión médica", fon: "CHÉK-ap", emoji: "🩺" }
        ],
        pron: [
          { en: "Symptom", es: "Síntoma", fon: "SÍMP-tom", tip: "La 'p' es muda: se dice 'SIM-tom'.", emoji: "🤒" },
          { en: "Treatment", es: "Tratamiento", fon: "TRÍT-ment", tip: "La 'ea' suena como 'i'. Acento en 'TRIT'.", emoji: "💉" },
          { en: "Wellbeing", es: "Bienestar", fon: "UÉL-bí-ing", tip: "Compuesta: 'well' + 'being'.", emoji: "🧘" }
        ],
        grammar: {
          title: "Verbos modales de probabilidad",
          rule: "MIGHT (podría), MAY (puede que), MUST (debe de). Se usan sin 'to'. Ejemplo: It might be a cold (podría ser un resfriado).",
          examples: [
            { en: "It might be a cold.", es: "Podría ser un resfriado." },
            { en: "You must see a specialist.", es: "Debes ver a un especialista." },
            { en: "This treatment may help.", es: "Este tratamiento puede ayudar." },
            { en: "You might need more rest.", es: "Podrías necesitar más descanso." }
          ]
        },
        phrases: [
          { en: "I've had this pain for a week.", es: "He tenido este dolor durante una semana.", fon: "aiv jad zis pein for a uik" },
          { en: "It might be an allergy.", es: "Podría ser una alergia.", fon: "it mait bi an Á-ler-yi" },
          { en: "I'm worried about my health.", es: "Estoy preocupado por mi salud.", fon: "aim UÉ-rid a-BÁUT mai jelz" },
          { en: "Could you recommend a treatment?", es: "¿Podría recomendar un tratamiento?", fon: "cud yu re-ko-MÉND a TRÍT-ment" },
          { en: "I feel much better after the checkup.", es: "Me siento mucho mejor después de la revisión.", fon: "ai fil mach BÉ-ter ÁF-ter ze CHÉK-ap" }
        ],
        dialogue: {
          title: "Consulta por un síntoma",
          context: "Explicas un síntoma persistente al médico.",
          lines: [
            { speaker: "Doctor", en: "What seems to be the problem?", es: "¿Cuál parece ser el problema?" },
            { speaker: "You", choices: [
              { en: "I've had a pain in my back for a week. It might be serious.", es: "He tenido un dolor en la espalda durante una semana. Podría ser grave.", ok: true },
              { en: "I have a new phone.", es: "Tengo un teléfono nuevo.", ok: false, why: "Fuera de contexto." },
              { en: "I'm from Spain.", es: "Soy de España.", ok: false, why: "No describe el problema." }
            ]},
            { speaker: "Doctor", en: "I see. Does it hurt when you move?", es: "Ya veo. ¿Le duele cuando se mueve?" },
            { speaker: "You", choices: [
              { en: "Yes, especially in the morning. Should I do a checkup?", es: "Sí, sobre todo por la mañana. ¿Debería hacerme una revisión?", ok: true },
              { en: "Yes, I like mornings.", es: "Sí, me gustan las mañanas.", ok: false, why: "No responde a si duele." },
              { en: "Thank you, goodbye.", es: "Gracias, adiós.", ok: false, why: "El médico no terminó." }
            ]},
            { speaker: "Doctor", en: "Yes, let's do a checkup. It might be a minor injury.", es: "Sí, hagamos una revisión. Podría ser una lesión menor." }
          ]
        },
        writing: [
          { task: "Completa: I've ___ this pain for a week. (tener)", answer: ["had"], hint: "Participio de have..." },
          { task: "Completa: It ___ be an allergy. (podría)", answer: ["might"], hint: "Probabilidad con MIGHT..." }
        ],
        quiz: [
          { q: "¿Qué significa 'Symptom'?", opts: ["Tratamiento", "Síntoma", "Lesión", "Estrés"], a: 1 },
          { q: "Completa: It ___ be a cold. (podría)", opts: ["might", "is", "has", "do"], a: 0 },
          { q: "¿Cómo se dice 'Bienestar'?", opts: ["Wellbeing", "Injury", "Recovery", "Stress"], a: 0 },
          { q: "Completa: I've ___ (have) this pain for a week.", opts: ["have", "had", "having", "has"], a: 1 },
          { q: "¿Qué significa 'Checkup'?", opts: ["Síntoma", "Revisión médica", "Tratamiento", "Lesión"], a: 1 },
          { q: "Completa: You ___ see a specialist. (debes)", opts: ["must", "are", "have", "do"], a: 0 }
        ]
      },
      {
        id: "b1-tech",
        area: "Tecnología",
        areaEn: "Technology",
        icon: "📱",
        color: "#b197fc",
        intro: "Seguridad online, privacidad y trabajo remoto.",
        vocab: [
          { en: "Privacy", es: "Privacidad", fon: "PRÁI-va-si", emoji: "🔒" },
          { en: "Security", es: "Seguridad", fon: "si-KIÚ-ri-ti", emoji: "🛡️" },
          { en: "Remote work", es: "Trabajo remoto", fon: "ri-MÓUT uérk", emoji: "🏠" },
          { en: "Software", es: "Software", fon: "SÓFT-uer", emoji: "💿" },
          { en: "Device", es: "Dispositivo", fon: "di-VÁIS", emoji: "📱" },
          { en: "Data", es: "Datos", fon: "DÉI-ta", emoji: "📊" },
          { en: "Scam", es: "Estafa", fon: "skam", emoji: "⚠️" },
          { en: "Platform", es: "Plataforma", fon: "PLÁT-form", emoji: "🖥️" }
        ],
        pron: [
          { en: "Privacy", es: "Privacidad", fon: "PRÁI-va-si", tip: "Acento en 'PRAI'. La 'cy' suena como 'si'.", emoji: "🔒" },
          { en: "Security", es: "Seguridad", fon: "si-KIÚ-ri-ti", tip: "4 sílabas. Acento en 'KIU'.", emoji: "🛡️" },
          { en: "Device", es: "Dispositivo", fon: "di-VÁIS", tip: "La 'i' final suena como 'ai'.", emoji: "📱" }
        ],
        grammar: {
          title: "Voz pasiva (presente)",
          rule: "Se usa cuando importa la acción, no quién la hace: am/is/are + participio. Ejemplo: My data is protected (mis datos están protegidos).",
          examples: [
            { en: "My data is protected.", es: "Mis datos están protegidos." },
            { en: "Emails are sent every day.", es: "Los correos se envían cada día." },
            { en: "This app is used by millions.", es: "Esta app es usada por millones." },
            { en: "Passwords must be changed often.", es: "Las contraseñas deben cambiarse a menudo." }
          ]
        },
        phrases: [
          { en: "My account was hacked.", es: "Mi cuenta fue hackeada.", fon: "mai a-KÁUNT uas jakt" },
          { en: "I work remotely three days a week.", es: "Trabajo de forma remota tres días a la semana.", fon: "ai uérk ri-MÓUT-li zri deiz a uik" },
          { en: "Be careful with online scams.", es: "Ten cuidado con las estafas online.", fon: "bi KÉR-ful uiz ON-lain skams" },
          { en: "Is my data safe?", es: "¿Están seguros mis datos?", fon: "is mai DÉI-ta seif" },
          { en: "I need to update my software.", es: "Necesito actualizar mi software.", fon: "ai nid tu AP-deit mai SÓFT-uer" }
        ],
        dialogue: {
          title: "Reportando un problema de seguridad",
          context: "Crees que tu cuenta fue hackeada y llamas a soporte.",
          lines: [
            { speaker: "Support", en: "Hello. What's the issue?", es: "Hola. ¿Cuál es el problema?" },
            { speaker: "You", choices: [
              { en: "I think my account was hacked. Is my data safe?", es: "Creo que mi cuenta fue hackeada. ¿Están seguros mis datos?", ok: true },
              { en: "I want to buy a new phone.", es: "Quiero comprar un teléfono nuevo.", ok: false, why: "El problema es la seguridad." },
              { en: "I'm fine, thanks.", es: "Estoy bien, gracias.", ok: false, why: "No describe el problema." }
            ]},
            { speaker: "Support", en: "Don't worry. Was your password changed?", es: "No se preocupe. ¿Se cambió su contraseña?" },
            { speaker: "You", choices: [
              { en: "Yes, and I received a strange email. It might be a scam.", es: "Sí, y recibí un correo extraño. Podría ser una estafa.", ok: true },
              { en: "No, I like my password.", es: "No, me gusta mi contraseña.", ok: false, why: "No responde a la pregunta." },
              { en: "Thank you, goodbye.", es: "Gracias, adiós.", ok: false, why: "Necesitas ayuda todavía." }
            ]},
            { speaker: "Support", en: "I'll help you. Your data will be protected.", es: "Le ayudaré. Sus datos estarán protegidos." }
          ]
        },
        writing: [
          { task: "Completa: My data ___ protected. (verbo TO BE)", answer: ["is"], hint: "Voz pasiva con 'data'..." },
          { task: "Completa: Emails are ___ (send) every day.", answer: ["sent"], hint: "Participio de send..." }
        ],
        quiz: [
          { q: "¿Qué significa 'Privacy'?", opts: ["Seguridad", "Privacidad", "Datos", "Estafa"], a: 1 },
          { q: "Completa: My data ___ protected.", opts: ["is", "are", "be", "was"], a: 0 },
          { q: "¿Cómo se dice 'Trabajo remoto'?", opts: ["Remote work", "Software", "Device", "Platform"], a: 0 },
          { q: "Completa: Emails are ___ (send) every day.", opts: ["send", "sent", "sending", "sends"], a: 1 },
          { q: "¿Qué significa 'Scam'?", opts: ["Estafa", "Seguridad", "Datos", "Privacidad"], a: 0 },
          { q: "Completa: This app ___ used by millions.", opts: ["is", "are", "be", "have"], a: 0 }
        ]
      },
      {
        id: "b1-society",
        area: "Sociedad",
        areaEn: "Society",
        icon: "🌍",
        color: "#ffa94d",
        intro: "Debatir temas sociales y expresar opiniones.",
        vocab: [
          { en: "Opinion", es: "Opinión", fon: "o-PÍN-yon", emoji: "💭" },
          { en: "Society", es: "Sociedad", fon: "so-SÁI-e-ti", emoji: "👥" },
          { en: "Issue", es: "Problema / Tema", fon: "Í-shu", emoji: "❗" },
          { en: "Equality", es: "Igualdad", fon: "i-KUÓ-li-ti", emoji: "⚖️" },
          { en: "Community", es: "Comunidad", fon: "ko-MIÚ-ni-ti", emoji: "🏘️" },
          { en: "Volunteer", es: "Voluntario", fon: "vo-lan-TÍR", emoji: "🙋" },
          { en: "Impact", es: "Impacto", fon: "ÍM-pakt", emoji: "🌍" },
          { en: "Awareness", es: "Conciencia", fon: "a-UÉR-nes", emoji: "💡" }
        ],
        pron: [
          { en: "Opinion", es: "Opinión", fon: "o-PÍN-yon", tip: "Acento en 'PIN'. La 'ion' suena como 'yon'.", emoji: "💭" },
          { en: "Equality", es: "Igualdad", fon: "i-KUÓ-li-ti", tip: "La 'qua' suena como 'kuo'.", emoji: "⚖️" },
          { en: "Awareness", es: "Conciencia", fon: "a-UÉR-nes", tip: "La 'ware' suena como 'uer'.", emoji: "💡" }
        ],
        grammar: {
          title: "Expresar opiniones",
          rule: "Frases útiles: In my opinion (en mi opinión), I think that (creo que), I believe (creo), From my point of view (desde mi punto de vista), I agree/disagree (estoy de acuerdo/en desacuerdo).",
          examples: [
            { en: "In my opinion, education is very important.", es: "En mi opinión, la educación es muy importante." },
            { en: "I think that equality matters.", es: "Creo que la igualdad importa." },
            { en: "I agree with you.", es: "Estoy de acuerdo contigo." },
            { en: "I disagree because it's not fair.", es: "No estoy de acuerdo porque no es justo." }
          ]
        },
        phrases: [
          { en: "In my opinion, this is an important issue.", es: "En mi opinión, este es un tema importante.", fon: "in mai o-PÍN-yon zis is an im-PÓR-tant Í-shu" },
          { en: "I think we need more awareness.", es: "Creo que necesitamos más conciencia.", fon: "ai zink ui nid mor a-UÉR-nes" },
          { en: "I agree with you.", es: "Estoy de acuerdo contigo.", fon: "ai a-GRÍ uiz yu" },
          { en: "From my point of view, volunteering helps the community.", es: "Desde mi punto de vista, el voluntariado ayuda a la comunidad.", fon: "from mai point ov viú vo-lan-TÍ-ring jelps ze ko-MIÚ-ni-ti" },
          { en: "It has a positive impact on society.", es: "Tiene un impacto positivo en la sociedad.", fon: "it jaz a PÓ-si-tiv ÍM-pakt on so-SÁI-e-ti" }
        ],
        dialogue: {
          title: "Debatiendo sobre voluntariado",
          context: "Debates con un amigo sobre ayudar en la comunidad.",
          lines: [
            { speaker: "Sam", en: "I think volunteering is a waste of time. What do you think?", es: "Creo que el voluntariado es una pérdida de tiempo. ¿Tú qué crees?" },
            { speaker: "You", choices: [
              { en: "I disagree. In my opinion, it has a positive impact on society.", es: "No estoy de acuerdo. En mi opinión, tiene un impacto positivo en la sociedad.", ok: true },
              { en: "Yes, I have a car.", es: "Sí, tengo un coche.", ok: false, why: "No responde a la opinión." },
              { en: "Where is the community?", es: "¿Dónde está la comunidad?", ok: false, why: "Fuera de contexto." }
            ]},
            { speaker: "Sam", en: "Really? Why do you think so?", es: "¿De verdad? ¿Por qué lo crees?" },
            { speaker: "You", choices: [
              { en: "Because volunteers create awareness and help people in need.", es: "Porque los voluntarios crean conciencia y ayudan a las personas necesitadas.", ok: true },
              { en: "I don't know.", es: "No lo sé.", ok: false, why: "Debes justificar tu opinión." },
              { en: "Goodbye!", es: "¡Adiós!", ok: false, why: "El debate continúa." }
            ]},
            { speaker: "Sam", en: "That's a good point. Maybe I should try it.", es: "Es un buen argumento. Quizá debería probarlo." }
          ]
        },
        writing: [
          { task: "Completa: In my ___, education is important. (opinión)", answer: ["opinion"], hint: "In my ___ ..." },
          { task: "Completa: I ___ with you. (estoy de acuerdo)", answer: ["agree"], hint: "I ___ with you." }
        ],
        quiz: [
          { q: "¿Qué significa 'Opinion'?", opts: ["Sociedad", "Opinión", "Comunidad", "Impacto"], a: 1 },
          { q: "Completa: In my ___, this is important.", opts: ["opinion", "society", "issue", "impact"], a: 0 },
          { q: "¿Cómo se dice 'Igualdad'?", opts: ["Community", "Equality", "Awareness", "Volunteer"], a: 1 },
          { q: "Completa: I ___ with you. (estar de acuerdo)", opts: ["agree", "agrees", "agreed", "agreeing"], a: 0 },
          { q: "¿Qué significa 'Awareness'?", opts: ["Conciencia", "Impacto", "Sociedad", "Opinión"], a: 0 },
          { q: "Completa: It has a positive ___ on society.", opts: ["impact", "issue", "opinion", "equality"], a: 0 }
        ]
      }
    ]
  },

  /* ==================== B1+ — INTERMEDIO ALTO ==================== */
  {
    id: "b1plus",
    cefr: "B1+",
    title: "Intermedio Alto",
    subtitle: "Argumentar, matizar y desenvolverse con soltura",
    color: "#5c7cfa",
    icon: "🎯",
    areas: [
      {
        id: "b1p-daily",
        area: "Vida Diaria",
        areaEn: "Daily Life",
        icon: "☀️",
        color: "#22b8cf",
        intro: "Hablar de hábitos, decisiones y estilo de vida con matices.",
        vocab: [
          { en: "Commitment", es: "Compromiso", fon: "ko-MÍT-ment", emoji: "🤝" },
          { en: "Consistency", es: "Constancia", fon: "kon-SÍS-ten-si", emoji: "📈" },
          { en: "Trade-off", es: "Compensación / Contrapartida", fon: "TRÉID-of", emoji: "⚖️" },
          { en: "Mindset", es: "Mentalidad", fon: "MÁIND-set", emoji: "🧠" },
          { en: "Overcome", es: "Superar", fon: "ou-ver-KÁM", emoji: "💪" },
          { en: "Sustainable", es: "Sostenible", fon: "sa-STÉI-na-bol", emoji: "♻️" },
          { en: "Distraction", es: "Distracción", fon: "dis-TRÁK-shon", emoji: "📵" },
          { en: "Reflect", es: "Reflexionar", fon: "ri-FLÉKT", emoji: "🤔" }
        ],
        pron: [
          { en: "Commitment", es: "Compromiso", fon: "ko-MÍT-ment", tip: "Acento en 'MIT'. Doble 't' al final suave.", emoji: "🤝" },
          { en: "Trade-off", es: "Contrapartida", fon: "TRÉID-of", tip: "Compuesta: 'trade' + 'off'. Acento en 'TREID'.", emoji: "⚖️" },
          { en: "Consistency", es: "Constancia", fon: "kon-SÍS-ten-si", tip: "4 sílabas. Acento en 'SIS'.", emoji: "📈" }
        ],
        grammar: {
          title: "Condicionales tipo 1 y 2",
          rule: "Tipo 1 (posible): If + presente, will + verbo. If I study, I will pass. Tipo 2 (hipotético): If + pasado, would + verbo. If I had more time, I would travel.",
          examples: [
            { en: "If I wake up early, I will exercise.", es: "Si me despierto temprano, haré ejercicio." },
            { en: "If I had more time, I would read more.", es: "Si tuviera más tiempo, leería más." },
            { en: "I would change my routine if I could.", es: "Cambiaría mi rutina si pudiera." },
            { en: "Unless you commit, you won't see results.", es: "A menos que te comprometas, no verás resultados." }
          ]
        },
        phrases: [
          { en: "It's a trade-off between time and money.", es: "Es una compensación entre tiempo y dinero.", fon: "its a TRÉID-of bi-TUÍN taim and MÁ-ni" },
          { en: "Consistency is more important than perfection.", es: "La constancia es más importante que la perfección.", fon: "kon-SÍS-ten-si is mor im-PÓR-tant zan per-FÉK-shon" },
          { en: "If I had more time, I would cook at home.", es: "Si tuviera más tiempo, cocinaría en casa.", fon: "if ai jad mor taim ai uud kuk at joum" },
          { en: "I need to overcome my distractions.", es: "Necesito superar mis distracciones.", fon: "ai nid tu ou-ver-KÁM mai dis-TRÁK-shons" },
          { en: "I'm trying to build a sustainable routine.", es: "Estoy intentando crear una rutina sostenible.", fon: "aim TRÁI-ing tu bild a sa-STÉI-na-bol ru-TÍN" }
        ],
        dialogue: {
          title: "Conversación sobre hábitos",
          context: "Hablas con un entrenador sobre cómo mejorar tu rutina.",
          lines: [
            { speaker: "Coach", en: "What's your biggest challenge right now?", es: "¿Cuál es tu mayor reto ahora mismo?" },
            { speaker: "You", choices: [
              { en: "I have too many distractions. If I had more discipline, I would be more consistent.", es: "Tengo demasiadas distracciones. Si tuviera más disciplina, sería más constante.", ok: true },
              { en: "I don't know.", es: "No lo sé.", ok: false, why: "Puedes reflexionar sobre tu reto." },
              { en: "Where is the gym?", es: "¿Dónde está el gimnasio?", ok: false, why: "Fuera de contexto." }
            ]},
            { speaker: "Coach", en: "That's common. What would you change?", es: "Es habitual. ¿Qué cambiarías?" },
            { speaker: "You", choices: [
              { en: "If I planned my week, I would avoid distractions. It's a trade-off.", es: "Si planificara mi semana, evitaría distracciones. Es una contrapartida.", ok: true },
              { en: "Yes, I agree.", es: "Sí, estoy de acuerdo.", ok: false, why: "No responde qué cambiarías." },
              { en: "Thank you, goodbye.", es: "Gracias, adiós.", ok: false, why: "La conversación no terminó." }
            ]},
            { speaker: "Coach", en: "Exactly. Small commitments lead to big results.", es: "Exacto. Los pequeños compromisos llevan a grandes resultados." }
          ]
        },
        writing: [
          { task: "Completa: If I ___ more time, I would travel. (tener, pasado)", answer: ["had"], hint: "Condicional 2: If + pasado..." },
          { task: "Completa: If I study, I ___ pass. (futuro)", answer: ["will"], hint: "Condicional 1: will + verbo..." }
        ],
        quiz: [
          { q: "¿Qué significa 'Trade-off'?", opts: ["Compromiso", "Contrapartida", "Mentalidad", "Distracción"], a: 1 },
          { q: "Completa: If I ___ more time, I would travel.", opts: ["have", "had", "will have", "having"], a: 1 },
          { q: "¿Cómo se dice 'Constancia'?", opts: ["Commitment", "Consistency", "Mindset", "Reflect"], a: 1 },
          { q: "Completa: If I study, I ___ pass.", opts: ["would", "will", "had", "am"], a: 1 },
          { q: "¿Qué significa 'Overcome'?", opts: ["Superar", "Reflexionar", "Distracción", "Sostenible"], a: 0 },
          { q: "Completa: Unless you commit, you ___ see results.", opts: ["will", "won't", "would", "wouldn't"], a: 1 }
        ]
      },
      {
        id: "b1p-work",
        area: "Trabajo",
        areaEn: "Work",
        icon: "💼",
        color: "#4dabf7",
        intro: "Liderazgo, conflictos y presentaciones.",
        vocab: [
          { en: "Leadership", es: "Liderazgo", fon: "LÍ-der-ship", emoji: "🧭" },
          { en: "Conflict", es: "Conflicto", fon: "KÓN-flikt", emoji: "⚡" },
          { en: "Delegate", es: "Delegar", fon: "DÉ-le-gueit", emoji: "📤" },
          { en: "Stakeholder", es: "Parte interesada", fon: "STÉIK-joul-der", emoji: "🤝" },
          { en: "Efficiency", es: "Eficiencia", fon: "i-FÍ-shen-si", emoji: "⚙️" },
          { en: "Initiative", es: "Iniciativa", fon: "i-NÍ-shi-a-tiv", emoji: "🚀" },
          { en: "Outcome", es: "Resultado", fon: "ÁUT-kam", emoji: "🎯" },
          { en: "Accountable", es: "Responsable", fon: "a-KÁUN-ta-bol", emoji: "✅" }
        ],
        pron: [
          { en: "Leadership", es: "Liderazgo", fon: "LÍ-der-ship", tip: "La 'ship' suena como 'ship'. Acento en 'LI'.", emoji: "🧭" },
          { en: "Stakeholder", es: "Parte interesada", fon: "STÉIK-joul-der", tip: "Compuesta: 'stake' + 'holder'. Acento en 'STEIK'.", emoji: "🤝" },
          { en: "Accountable", es: "Responsable", fon: "a-KÁUN-ta-bol", tip: "Acento en 'KAUN'. 4 sílabas.", emoji: "✅" }
        ],
        grammar: {
          title: "Reported speech (estilo indirecto)",
          rule: "Para contar lo que alguien dijo: se cambia el tiempo verbal y los pronombres. 'I am busy' → He said he was busy. 'Will' → would, 'can' → could.",
          examples: [
            { en: "She said she was busy.", es: "Ella dijo que estaba ocupada." },
            { en: "He told me he would call.", es: "Él me dijo que llamaría." },
            { en: "They said they could help.", es: "Dijeron que podían ayudar." },
            { en: "The manager explained the outcome.", es: "El gerente explicó el resultado." }
          ]
        },
        phrases: [
          { en: "We need to address this conflict.", es: "Necesitamos abordar este conflicto.", fon: "ui nid tu a-DRÉS zis KÓN-flikt" },
          { en: "I'll delegate this task to my team.", es: "Delegaré esta tarea a mi equipo.", fon: "ail DÉ-le-gueit zis task tu mai tim" },
          { en: "She said she would take the initiative.", es: "Ella dijo que tomaría la iniciativa.", fon: "shi sed shi uud teik ze i-NÍ-shi-a-tiv" },
          { en: "Who is accountable for this outcome?", es: "¿Quién es responsable de este resultado?", fon: "ju is a-KÁUN-ta-bol for zis ÁUT-kam" },
          { en: "We should improve our efficiency.", es: "Deberíamos mejorar nuestra eficiencia.", fon: "ui shud im-PRÚV aur i-FÍ-shen-si" }
        ],
        dialogue: {
          title: "Resolviendo un conflicto en el equipo",
          context: "Dos compañeros tienen un conflicto y tú medias.",
          lines: [
            { speaker: "Colleague", en: "He said the report was wrong. I don't agree.", es: "Él dijo que el informe estaba mal. No estoy de acuerdo." },
            { speaker: "You", choices: [
              { en: "Let's address this conflict calmly. Who is accountable for the outcome?", es: "Abordemos este conflicto con calma. ¿Quién es responsable del resultado?", ok: true },
              { en: "I don't care.", es: "No me importa.", ok: false, why: "Tu rol es mediar." },
              { en: "Where is the report?", es: "¿Dónde está el informe?", ok: false, why: "No resuelve el conflicto." }
            ]},
            { speaker: "Colleague", en: "I think we both made mistakes.", es: "Creo que ambos cometimos errores." },
            { speaker: "You", choices: [
              { en: "Good. I'll delegate the review to both of you. Let's improve efficiency.", es: "Bien. Delegaré la revisión a ambos. Mejoremos la eficiencia.", ok: true },
              { en: "That's not my problem.", es: "Ese no es mi problema.", ok: false, why: "No ayuda a resolver." },
              { en: "Goodbye!", es: "¡Adiós!", ok: false, why: "La reunión sigue." }
            ]},
            { speaker: "Colleague", en: "That's fair. Thank you for your leadership.", es: "Es justo. Gracias por tu liderazgo." }
          ]
        },
        writing: [
          { task: "Completa: She said she ___ busy. (was/is → estilo indirecto)", answer: ["was"], hint: "'I am busy' → she said she ___ busy." },
          { task: "Completa: He told me he ___ call. (will → estilo indirecto)", answer: ["would"], hint: "'I will call' → he said he ___ call." }
        ],
        quiz: [
          { q: "¿Qué significa 'Leadership'?", opts: ["Conflicto", "Liderazgo", "Delegar", "Resultado"], a: 1 },
          { q: "Completa: She said she ___ busy.", opts: ["is", "was", "will", "has"], a: 1 },
          { q: "¿Cómo se dice 'Delegar'?", opts: ["Delegate", "Conflict", "Outcome", "Efficiency"], a: 0 },
          { q: "Completa: He told me he ___ call.", opts: ["will", "would", "is", "has"], a: 1 },
          { q: "¿Qué significa 'Accountable'?", opts: ["Eficiente", "Responsable", "Conflicto", "Iniciativa"], a: 1 },
          { q: "Completa: We need to improve our ___. (eficiencia)", opts: ["efficiency", "conflict", "outcome", "initiative"], a: 0 }
        ]
      },
      {
        id: "b1p-travel",
        area: "Viajes",
        areaEn: "Travel",
        icon: "✈️",
        color: "#f783ac",
        intro: "Reclamaciones, seguros y viajes complicados.",
        vocab: [
          { en: "Claim", es: "Reclamación", fon: "kleim", emoji: "📋" },
          { en: "Compensation", es: "Compensación", fon: "kom-pen-SÉI-shon", emoji: "💸" },
          { en: "Insurance", es: "Seguro", fon: "in-SHÚ-rans", emoji: "🛡️" },
          { en: "Refund", es: "Reembolso", fon: "ri-FÁND", emoji: "↩️" },
          { en: "Overbooked", es: "Sobreventa", fon: "ou-ver-BÚKT", emoji: "🚫" },
          { en: "Connecting flight", es: "Vuelo de conexión", fon: "ko-NÉK-ting flait", emoji: "🔗" },
          { en: "Boarding pass", es: "Tarjeta de embarque", fon: "BÓR-ding pas", emoji: "🎫" },
          { en: "Reschedule", es: "Reprogramar", fon: "ri-SKÉ-yul", emoji: "📅" }
        ],
        pron: [
          { en: "Compensation", es: "Compensación", fon: "kom-pen-SÉI-shon", tip: "Acento en 'SEI'. La 'tion' suena como 'shon'.", emoji: "💸" },
          { en: "Insurance", es: "Seguro", fon: "in-SHÚ-rans", tip: "La 'sur' suena como 'shur'.", emoji: "🛡️" },
          { en: "Overbooked", es: "Sobreventa", fon: "ou-ver-BÚKT", tip: "Compuesta: 'over' + 'booked'.", emoji: "🚫" }
        ],
        grammar: {
          title: "Oraciones con 'in case' y 'as long as'",
          rule: "IN CASE (por si acaso) + presente. AS LONG AS (siempre que) + presente. Ejemplo: Take insurance in case something happens. You can fly as long as you have a passport.",
          examples: [
            { en: "Take insurance in case something happens.", es: "Lleva seguro por si pasa algo." },
            { en: "You can board as long as you have a pass.", es: "Puedes embarcar siempre que tengas una tarjeta." },
            { en: "I'll reschedule in case of a delay.", es: "Reprogramaré por si hay un retraso." },
            { en: "As long as I have my passport, I'm fine.", es: "Siempre que tenga mi pasaporte, estoy bien." }
          ]
        },
        phrases: [
          { en: "I'd like to make a claim.", es: "Me gustaría presentar una reclamación.", fon: "aid laik tu meik a kleim" },
          { en: "My flight was overbooked.", es: "Mi vuelo tenía sobreventa.", fon: "mai flait uas ou-ver-BÚKT" },
          { en: "I missed my connecting flight.", es: "Perdí mi vuelo de conexión.", fon: "ai mist mai ko-NÉK-ting flait" },
          { en: "I'm entitled to compensation.", es: "Tengo derecho a una compensación.", fon: "aim in-TÁI-told tu kom-pen-SÉI-shon" },
          { en: "Can I get a refund?", es: "¿Puedo obtener un reembolso?", fon: "can ai get a ri-FÁND" }
        ],
        dialogue: {
          title: "Reclamación por vuelo cancelado",
          context: "Tu vuelo fue cancelado y pides compensación.",
          lines: [
            { speaker: "Agent", en: "I'm sorry, your flight was cancelled.", es: "Lo siento, su vuelo fue cancelado." },
            { speaker: "You", choices: [
              { en: "I'd like to make a claim. I'm entitled to compensation.", es: "Me gustaría presentar una reclamación. Tengo derecho a una compensación.", ok: true },
              { en: "That's nice, thank you.", es: "Qué bien, gracias.", ok: false, why: "No reclamas nada." },
              { en: "Where is my coffee?", es: "¿Dónde está mi café?", ok: false, why: "Fuera de contexto." }
            ]},
            { speaker: "Agent", en: "Do you have travel insurance?", es: "¿Tiene seguro de viaje?" },
            { speaker: "You", choices: [
              { en: "Yes, I do. I always take insurance in case something happens.", es: "Sí. Siempre llevo seguro por si pasa algo.", ok: true },
              { en: "No, I don't like insurance.", es: "No, no me gusta el seguro.", ok: false, why: "No es una respuesta directa y útil." },
              { en: "Goodbye!", es: "¡Adiós!", ok: false, why: "Necesitas resolver la reclamación." }
            ]},
            { speaker: "Agent", en: "Perfect. We'll process your refund and compensation.", es: "Perfecto. Procesaremos su reembolso y compensación." }
          ]
        },
        writing: [
          { task: "Completa: Take insurance ___ case something happens.", answer: ["in"], hint: "___ case = por si acaso." },
          { task: "Completa: You can fly as ___ as you have a passport.", answer: ["long"], hint: "as ___ as = siempre que." }
        ],
        quiz: [
          { q: "¿Qué significa 'Claim'?", opts: ["Reembolso", "Reclamación", "Seguro", "Vuelo"], a: 1 },
          { q: "Completa: Take insurance ___ case something happens.", opts: ["in", "on", "at", "for"], a: 0 },
          { q: "¿Cómo se dice 'Reembolso'?", opts: ["Claim", "Compensation", "Refund", "Insurance"], a: 2 },
          { q: "Completa: You can fly as ___ as you have a passport.", opts: ["long", "far", "much", "good"], a: 0 },
          { q: "¿Qué significa 'Overbooked'?", opts: ["Sobreventa", "Seguro", "Reclamación", "Reembolso"], a: 0 },
          { q: "Completa: I'm entitled ___ compensation.", opts: ["to", "for", "of", "in"], a: 0 }
        ]
      },
      {
        id: "b1p-health",
        area: "Salud",
        areaEn: "Health",
        icon: "🩺",
        color: "#51cf66",
        intro: "Hablar de salud mental, prevención y hábitos.",
        vocab: [
          { en: "Prevention", es: "Prevención", fon: "pri-VÉN-shon", emoji: "🛡️" },
          { en: "Burnout", es: "Agotamiento", fon: "BÉRN-aut", emoji: "😩" },
          { en: "Anxiety", es: "Ansiedad", fon: "ang-ZÁI-e-ti", emoji: "😟" },
          { en: "Therapy", es: "Terapia", fon: "ZÉ-ra-pi", emoji: "🛋️" },
          { en: "Diagnosis", es: "Diagnóstico", fon: "dai-ag-NÓU-sis", emoji: "📋" },
          { en: "Immunity", es: "Inmunidad", fon: "i-MIÚ-ni-ti", emoji: "🦠" },
          { en: "Hydration", es: "Hidratación", fon: "jai-DRÉI-shon", emoji: "💧" },
          { en: "Mindfulness", es: "Atención plena", fon: "MÁIND-ful-nes", emoji: "🧘" }
        ],
        pron: [
          { en: "Burnout", es: "Agotamiento", fon: "BÉRN-aut", tip: "Compuesta: 'burn' + 'out'. Acento en 'BERN'.", emoji: "😩" },
          { en: "Anxiety", es: "Ansiedad", fon: "ang-ZÁI-e-ti", tip: "4 sílabas. Acento en 'ZAI'.", emoji: "😟" },
          { en: "Diagnosis", es: "Diagnóstico", fon: "dai-ag-NÓU-sis", tip: "Acento en 'NOU'. La 'g' suena como 'g' suave.", emoji: "📋" }
        ],
        grammar: {
          title: "Oraciones con 'despite' y 'although'",
          rule: "ALTHOUGH (aunque) + oración completa. DESPITE (a pesar de) + sustantivo o verbo-ing. Ejemplo: Although I sleep a lot, I feel tired. Despite sleeping a lot, I feel tired.",
          examples: [
            { en: "Although I exercise, I feel stressed.", es: "Aunque hago ejercicio, me siento estresado." },
            { en: "Despite my efforts, I got burnout.", es: "A pesar de mis esfuerzos, tuve agotamiento." },
            { en: "Although it's hard, therapy helps.", es: "Aunque es difícil, la terapia ayuda." },
            { en: "Despite the rain, I go walking.", es: "A pesar de la lluvia, voy a caminar." }
          ]
        },
        phrases: [
          { en: "I think I'm experiencing burnout.", es: "Creo que estoy sufriendo agotamiento.", fon: "ai zink aim eks-PÍ-ri-en-sing BÉRN-aut" },
          { en: "Although I rest, I still feel anxious.", es: "Aunque descanso, sigo sintiéndome ansioso.", fon: "ol-ZÓU ai rest ai stil fil ÁNG-shos" },
          { en: "Prevention is better than cure.", es: "Mejor prevenir que curar.", fon: "pri-VÉN-shon is BÉ-ter zan kiur" },
          { en: "Despite the stress, I practice mindfulness.", es: "A pesar del estrés, practico atención plena.", fon: "di-SPÁIT ze stres ai PRÁK-tis MÁIND-ful-nes" },
          { en: "I'm working on my mental health.", es: "Estoy trabajando en mi salud mental.", fon: "aim UÉR-king on mai MÉN-tal jelz" }
        ],
        dialogue: {
          title: "Hablando de salud mental",
          context: "Hablas con un profesional sobre cómo te sientes.",
          lines: [
            { speaker: "Therapist", en: "How have you been feeling lately?", es: "¿Cómo te has sentido últimamente?" },
            { speaker: "You", choices: [
              { en: "Although I rest, I still feel anxious. I think I'm experiencing burnout.", es: "Aunque descanso, sigo sintiéndome ansioso. Creo que estoy sufriendo agotamiento.", ok: true },
              { en: "I feel great, no problems.", es: "Me siento genial, sin problemas.", ok: false, why: "Viniste a terapia, probablemente hay algo." },
              { en: "Where is the exit?", es: "¿Dónde está la salida?", ok: false, why: "Fuera de contexto." }
            ]},
            { speaker: "Therapist", en: "How do you manage your stress?", es: "¿Cómo gestionas tu estrés?" },
            { speaker: "You", choices: [
              { en: "Despite the stress, I try mindfulness. Prevention is important to me.", es: "A pesar del estrés, intento la atención plena. La prevención es importante para mí.", ok: true },
              { en: "I don't have stress.", es: "No tengo estrés.", ok: false, why: "Contradice lo que dijiste antes." },
              { en: "Goodbye!", es: "¡Adiós!", ok: false, why: "La sesión continúa." }
            ]},
            { speaker: "Therapist", en: "That's a good start. Let's work on your therapy plan.", es: "Es un buen comienzo. Trabajemos en tu plan de terapia." }
          ]
        },
        writing: [
          { task: "Completa: ___ I rest, I still feel tired. (aunque)", answer: ["although"], hint: "___ + oración completa." },
          { task: "Completa: ___ the stress, I practice mindfulness. (a pesar de)", answer: ["despite"], hint: "___ + sustantivo." }
        ],
        quiz: [
          { q: "¿Qué significa 'Burnout'?", opts: ["Ansiedad", "Agotamiento", "Terapia", "Prevención"], a: 1 },
          { q: "Completa: ___ I rest, I still feel tired.", opts: ["Although", "Despite", "Because", "So"], a: 0 },
          { q: "¿Cómo se dice 'Ansiedad'?", opts: ["Burnout", "Anxiety", "Therapy", "Diagnosis"], a: 1 },
          { q: "Completa: ___ the stress, I practice mindfulness.", opts: ["Although", "Despite", "Because", "And"], a: 1 },
          { q: "¿Qué significa 'Prevention'?", opts: ["Prevención", "Terapia", "Inmunidad", "Hidratación"], a: 0 },
          { q: "Completa: Prevention is better than ___. (curar)", opts: ["cure", "curing", "cured", "cures"], a: 0 }
        ]
      },
      {
        id: "b1p-tech",
        area: "Tecnología",
        areaEn: "Technology",
        icon: "📱",
        color: "#b197fc",
        intro: "Inteligencia artificial, automatización y futuro.",
        vocab: [
          { en: "Artificial intelligence", es: "Inteligencia artificial", fon: "ar-ti-FÍ-shol in-TÉ-li-yens", emoji: "🤖" },
          { en: "Automation", es: "Automatización", fon: "o-to-MÉI-shon", emoji: "⚙️" },
          { en: "Algorithm", es: "Algoritmo", fon: "ÁL-go-ri-zom", emoji: "🔢" },
          { en: "Innovation", es: "Innovación", fon: "i-no-VÉI-shon", emoji: "💡" },
          { en: "Efficiency", es: "Eficiencia", fon: "i-FÍ-shen-si", emoji: "📈" },
          { en: "Ethical", es: "Ético", fon: "É-zi-kol", emoji: "⚖️" },
          { en: "Digital divide", es: "Brecha digital", fon: "DÍ-yi-tal di-VÁID", emoji: "🌐" },
          { en: "Adapt", es: "Adaptarse", fon: "a-DÁPT", emoji: "🔄" }
        ],
        pron: [
          { en: "Artificial intelligence", es: "Inteligencia artificial", fon: "ar-ti-FÍ-shol in-TÉ-li-yens", tip: "Acentos en 'FI' y 'TE'.", emoji: "🤖" },
          { en: "Algorithm", es: "Algoritmo", fon: "ÁL-go-ri-zom", tip: "Acento en 'AL'. La 'th' suena como 'z'.", emoji: "🔢" },
          { en: "Ethical", es: "Ético", fon: "É-zi-kol", tip: "La 'th' suena como 'z'. Acento en 'E'.", emoji: "⚖️" }
        ],
        grammar: {
          title: "Futuro con WILL y predicciones",
          rule: "WILL + verbo para predicciones y decisiones futuras. Con 'probably/likely/definitely' para dar matiz. Ejemplo: AI will probably change our jobs.",
          examples: [
            { en: "AI will probably change our jobs.", es: "La IA probablemente cambiará nuestros trabajos." },
            { en: "Automation will likely increase.", es: "La automatización probablemente aumentará." },
            { en: "We will definitely need new skills.", es: "Definitivamente necesitaremos nuevas habilidades." },
            { en: "I think algorithms will improve.", es: "Creo que los algoritmos mejorarán." }
          ]
        },
        phrases: [
          { en: "AI will probably change the job market.", es: "La IA probablemente cambiará el mercado laboral.", fon: "ei-ái uil PRÓ-ba-bli cheiny ze yob MÁR-ket" },
          { en: "We need to adapt to new technology.", es: "Necesitamos adaptarnos a la nueva tecnología.", fon: "ui nid tu a-DÁPT tu niu tek-NÓ-lo-yi" },
          { en: "The digital divide is a serious issue.", es: "La brecha digital es un problema serio.", fon: "ze DÍ-yi-tal di-VÁID is a SÍ-ri-os Í-shu" },
          { en: "It raises ethical questions.", es: "Plantea cuestiones éticas.", fon: "it RÉI-siz É-zi-kol KUÉS-chons" },
          { en: "Automation improves efficiency.", es: "La automatización mejora la eficiencia.", fon: "o-to-MÉI-shon im-PRÚVZ i-FÍ-shen-si" }
        ],
        dialogue: {
          title: "Debate sobre inteligencia artificial",
          context: "Debates con un colega sobre el futuro de la IA.",
          lines: [
            { speaker: "Colleague", en: "Do you think AI will replace our jobs?", es: "¿Crees que la IA reemplazará nuestros trabajos?" },
            { speaker: "You", choices: [
              { en: "It will probably change them, but I think we will adapt. It also raises ethical questions.", es: "Probablemente los cambiará, pero creo que nos adaptaremos. También plantea cuestiones éticas.", ok: true },
              { en: "Yes, robots are bad.", es: "Sí, los robots son malos.", ok: false, why: "Es una opinión simplista y no matizada." },
              { en: "Where is the coffee?", es: "¿Dónde está el café?", ok: false, why: "Fuera de contexto." }
            ]},
            { speaker: "Colleague", en: "What about the digital divide?", es: "¿Y la brecha digital?" },
            { speaker: "You", choices: [
              { en: "It's a serious issue. We need innovation that includes everyone.", es: "Es un problema serio. Necesitamos innovación que incluya a todos.", ok: true },
              { en: "I don't know what that is.", es: "No sé qué es eso.", ok: false, why: "Puedes intentar explicarlo." },
              { en: "Goodbye!", es: "¡Adiós!", ok: false, why: "El debate continúa." }
            ]},
            { speaker: "Colleague", en: "I agree. Efficiency shouldn't come at any cost.", es: "Estoy de acuerdo. La eficiencia no debería ser a cualquier precio." }
          ]
        },
        writing: [
          { task: "Completa: AI ___ probably change our jobs. (futuro)", answer: ["will"], hint: "Futuro con WILL..." },
          { task: "Completa: We need to ___ to new technology. (adaptarse)", answer: ["adapt"], hint: "Verbo adaptarse..." }
        ],
        quiz: [
          { q: "¿Qué significa 'Artificial intelligence'?", opts: ["Automatización", "Inteligencia artificial", "Algoritmo", "Innovación"], a: 1 },
          { q: "Completa: AI ___ probably change our jobs.", opts: ["will", "is", "has", "was"], a: 0 },
          { q: "¿Cómo se dice 'Brecha digital'?", opts: ["Digital divide", "Algorithm", "Ethical", "Adapt"], a: 0 },
          { q: "Completa: We need to ___ to new technology.", opts: ["adapt", "adapts", "adapted", "adapting"], a: 0 },
          { q: "¿Qué significa 'Ethical'?", opts: ["Ético", "Eficiente", "Innovador", "Digital"], a: 0 },
          { q: "Completa: Automation ___ efficiency. (mejora)", opts: ["improve", "improves", "improving", "improved"], a: 1 }
        ]
      },
      {
        id: "b1p-society",
        area: "Sociedad",
        areaEn: "Society",
        icon: "🌍",
        color: "#ffa94d",
        intro: "Medio ambiente, políticas y cambio social.",
        vocab: [
          { en: "Sustainability", es: "Sostenibilidad", fon: "sa-STÉI-na-BÍ-li-ti", emoji: "♻️" },
          { en: "Policy", es: "Política (norma)", fon: "PÓ-li-si", emoji: "📜" },
          { en: "Inequality", es: "Desigualdad", fon: "i-ni-KUÓ-li-ti", emoji: "⚖️" },
          { en: "Activism", es: "Activismo", fon: "ÁK-ti-vi-zom", emoji: "✊" },
          { en: "Renewable", es: "Renovable", fon: "ri-NÚ-a-bol", emoji: "🌞" },
          { en: "Citizen", es: "Ciudadano", fon: "SÍ-ti-sen", emoji: "🧑‍⚖️" },
          { en: "Reform", es: "Reforma", fon: "ri-FÓRM", emoji: "🔄" },
          { en: "Responsibility", es: "Responsabilidad", fon: "ri-spon-si-BÍ-li-ti", emoji: "✅" }
        ],
        pron: [
          { en: "Sustainability", es: "Sostenibilidad", fon: "sa-STÉI-na-BÍ-li-ti", tip: "6 sílabas. Acentos en 'STEI' y 'BI'.", emoji: "♻️" },
          { en: "Inequality", es: "Desigualdad", fon: "i-ni-KUÓ-li-ti", tip: "Acento en 'KUO'.", emoji: "⚖️" },
          { en: "Activism", es: "Activismo", fon: "ÁK-ti-vi-zom", tip: "Acento en 'AK'. La 'ism' suena como 'izom'.", emoji: "✊" }
        ],
        grammar: {
          title: "Verbos modales para obligación y permiso",
          rule: "MUST (obligación fuerte), HAVE TO (obligación externa), SHOULD (recomendación), CAN/MAY (permiso). Ejemplo: Citizens must follow the law. We should protect the environment.",
          examples: [
            { en: "Citizens must follow the law.", es: "Los ciudadanos deben cumplir la ley." },
            { en: "We have to reduce pollution.", es: "Tenemos que reducir la contaminación." },
            { en: "Governments should support renewable energy.", es: "Los gobiernos deberían apoyar la energía renovable." },
            { en: "Everyone can participate in activism.", es: "Todos pueden participar en el activismo." }
          ]
        },
        phrases: [
          { en: "Sustainability is everyone's responsibility.", es: "La sostenibilidad es responsabilidad de todos.", fon: "sa-STÉI-na-BÍ-li-ti is ÉV-ri-uans ri-spon-si-BÍ-li-ti" },
          { en: "We must reduce inequality.", es: "Debemos reducir la desigualdad.", fon: "ui mast ri-DIÚS i-ni-KUÓ-li-ti" },
          { en: "The government should change the policy.", es: "El gobierno debería cambiar la política.", fon: "ze GÁ-vern-ment shud cheiny ze PÓ-li-si" },
          { en: "We need a serious reform.", es: "Necesitamos una reforma seria.", fon: "ui nid a SÍ-ri-os ri-FÓRM" },
          { en: "Renewable energy is the future.", es: "La energía renovable es el futuro.", fon: "ri-NÚ-a-bol É-ner-yi is ze FIÚ-cher" }
        ],
        dialogue: {
          title: "Debate sobre medio ambiente",
          context: "Debates sobre políticas ambientales con un amigo.",
          lines: [
            { speaker: "Friend", en: "Do you think governments do enough for the environment?", es: "¿Crees que los gobiernos hacen lo suficiente por el medio ambiente?" },
            { speaker: "You", choices: [
              { en: "No. They should support renewable energy and change their policies.", es: "No. Deberían apoyar la energía renovable y cambiar sus políticas.", ok: true },
              { en: "I don't think about it.", es: "No pienso en eso.", ok: false, why: "Puedes dar tu opinión." },
              { en: "Where is the government?", es: "¿Dónde está el gobierno?", ok: false, why: "Fuera de contexto." }
            ]},
            { speaker: "Friend", en: "But it's also our responsibility, right?", es: "Pero también es nuestra responsabilidad, ¿no?" },
            { speaker: "You", choices: [
              { en: "Absolutely. Sustainability is everyone's responsibility. We must act too.", es: "Totalmente. La sostenibilidad es responsabilidad de todos. Nosotros también debemos actuar.", ok: true },
              { en: "No, it's only the government's job.", es: "No, es solo trabajo del gobierno.", ok: false, why: "Contradice la idea de responsabilidad compartida." },
              { en: "Thank you, goodbye.", es: "Gracias, adiós.", ok: false, why: "El debate continúa." }
            ]},
            { speaker: "Friend", en: "Exactly. Small actions can lead to big reforms.", es: "Exacto. Las pequeñas acciones pueden llevar a grandes reformas." }
          ]
        },
        writing: [
          { task: "Completa: We ___ reduce pollution. (deberíamos)", answer: ["should"], hint: "Recomendación con SHOULD..." },
          { task: "Completa: Citizens ___ follow the law. (deben)", answer: ["must", "have to"], hint: "Obligación fuerte..." }
        ],
        quiz: [
          { q: "¿Qué significa 'Sustainability'?", opts: ["Desigualdad", "Sostenibilidad", "Política", "Reforma"], a: 1 },
          { q: "Completa: We ___ reduce pollution. (deberíamos)", opts: ["should", "are", "have", "do"], a: 0 },
          { q: "¿Cómo se dice 'Desigualdad'?", opts: ["Policy", "Inequality", "Activism", "Reform"], a: 1 },
          { q: "Completa: Citizens ___ follow the law.", opts: ["must", "can", "may", "should"], a: 0 },
          { q: "¿Qué significa 'Renewable'?", opts: ["Renovable", "Sostenible", "Ciudadano", "Reforma"], a: 0 },
          { q: "Completa: We need a serious ___. (reforma)", opts: ["reform", "policy", "activism", "citizen"], a: 0 }
        ]
      }
    ]
  },
/* ==================== B2 — INTERMEDIO ALTO / AVANZADO ==================== */
  {
    id: "b2",
    cefr: "B2",
    title: "Avanzado",
    subtitle: "Argumentar con fluidez y precisión",
    color: "#e8590c",
    icon: "⚡",
    areas: [
      {
        id: "b2-daily",
        area: "Vida Diaria",
        areaEn: "Daily Life",
        icon: "☀️",
        color: "#22b8cf",
        intro: "Debatir sobre estilos de vida, valores y decisiones complejas.",
        vocab: [
          { en: "Well-being", es: "Bienestar", fon: "UÉL-BÍ-ing", emoji: "🧘" },
          { en: "Resilience", es: "Resiliencia", fon: "ri-ZÍ-li-ens", emoji: "💪" },
          { en: "Fulfilment", es: "Realización personal", fon: "ful-FÍL-ment", emoji: "🌟" },
          { en: "Compromise", es: "Acuerdo mutuo", fon: "KÓM-pro-maiz", emoji: "🤝" },
          { en: "Prioritise", es: "Priorizar", fon: "prai-Ó-ri-taiz", emoji: "🎯" },
          { en: "Overcommit", es: "Comprometerse en exceso", fon: "ou-ver-ko-MÍT", emoji: "😵" },
          { en: "Boundaries", es: "Límites", fon: "BÁUN-da-riz", emoji: "🚧" },
          { en: "Self-awareness", es: "Autoconocimiento", fon: "self-a-UÉR-nes", emoji: "🪞" }
        ],
        pron: [
          { en: "Resilience", es: "Resiliencia", fon: "ri-ZÍ-li-ens", tip: "Acento en 'ZI'. La 'ence' suena como 'ens'.", emoji: "💪" },
          { en: "Fulfilment", es: "Realización", fon: "ful-FÍL-ment", tip: "Acento en 'FIL'. La 'l' final se pronuncia.", emoji: "🌟" },
          { en: "Compromise", es: "Acuerdo mutuo", fon: "KÓM-pro-maiz", tip: "Acento en 'KOM'. La 'ise' suena como 'aiz'.", emoji: "🤝" }
        ],
        grammar: {
          title: "Condicionales tipo 3 y mixtos",
          rule: "Tipo 3 (pasado hipotético): If + had + participio, would have + participio. Ejemplo: If I had known, I would have acted differently. Mixto: If I had studied, I would be a doctor now.",
          examples: [
            { en: "If I had known, I would have acted differently.", es: "Si lo hubiera sabido, habría actuado diferente." },
            { en: "If I had studied more, I would be a doctor now.", es: "Si hubiera estudiado más, ahora sería médico." },
            { en: "Had I realised, I wouldn't have overcommitted.", es: "Si me hubiera dado cuenta, no me habría comprometido en exceso." },
            { en: "I wish I had set better boundaries.", es: "Ojalá hubiera puesto mejores límites." }
          ]
        },
        phrases: [
          { en: "If I had known, I would have acted differently.", es: "Si lo hubiera sabido, habría actuado diferente.", fon: "if ai jad noun ai uud jav ÁK-ted DÍ-fe-rent-li" },
          { en: "I wish I had set better boundaries.", es: "Ojalá hubiera puesto mejores límites.", fon: "ai uish ai jad set BÉ-ter BÁUN-da-riz" },
          { en: "It's a matter of compromise and self-awareness.", es: "Es cuestión de acuerdo mutuo y autoconocimiento.", fon: "its a MÁ-ter ov KÓM-pro-maiz and self-a-UÉR-nes" },
          { en: "I've learnt to prioritise my well-being.", es: "He aprendido a priorizar mi bienestar.", fon: "aiv lérnt tu prai-Ó-ri-taiz mai UÉL-BÍ-ing" },
          { en: "Resilience helps you overcome setbacks.", es: "La resiliencia te ayuda a superar contratiempos.", fon: "ri-ZÍ-li-ens jelps yu ou-ver-KÁM SÉT-baks" }
        ],
        dialogue: {
          title: "Conversación sobre decisiones de vida",
          context: "Reflexionas con un amigo sobre una decisión del pasado.",
          lines: [
            { speaker: "Friend", en: "Do you regret leaving your old job?", es: "¿Te arrepientes de haber dejado tu antiguo trabajo?" },
            { speaker: "You", choices: [
              { en: "Not really. If I had stayed, I would have been miserable. I've learnt to prioritise my well-being.", es: "La verdad que no. Si me hubiera quedado, habría sido infeliz. He aprendido a priorizar mi bienestar.", ok: true },
              { en: "Yes, I regret everything.", es: "Sí, me arrepiento de todo.", ok: false, why: "Es demasiado absoluto; B2 pide matiz." },
              { en: "I don't understand the question.", es: "No entiendo la pregunta.", ok: false, why: "Puedes intentar responder." }
            ]},
            { speaker: "Friend", en: "That's a mature way to see it. Wasn't it risky?", es: "Es una forma madura de verlo. ¿No fue arriesgado?" },
            { speaker: "You", choices: [
              { en: "It was, but I had to set boundaries. Resilience matters more than security sometimes.", es: "Lo fue, pero tenía que poner límites. La resiliencia a veces importa más que la seguridad.", ok: true },
              { en: "No, it wasn't risky at all.", es: "No, no fue nada arriesgado.", ok: false, why: "No reconoces el riesgo real." },
              { en: "Anyway, goodbye.", es: "En fin, adiós.", ok: false, why: "Cortas la reflexión." }
            ]},
            { speaker: "Friend", en: "I admire that. I wish I had your courage.", es: "Admiro eso. Ojalá tuviera tu valor." }
          ]
        },
        writing: [
          { task: "Completa: If I ___ known, I would have acted differently. (haber)", answer: ["had"], hint: "Condicional 3: If + had + participio..." },
          { task: "Completa: I wish I ___ set better boundaries. (haber)", answer: ["had"], hint: "I wish + had + participio..." }
        ],
        quiz: [
          { q: "¿Qué significa 'Resilience'?", opts: ["Bienestar", "Resiliencia", "Límites", "Acuerdo"], a: 1 },
          { q: "Completa: If I ___ known, I would have acted differently.", opts: ["have", "had", "has", "would"], a: 1 },
          { q: "¿Cómo se dice 'Autoconocimiento'?", opts: ["Self-awareness", "Well-being", "Boundaries", "Compromise"], a: 0 },
          { q: "Completa: I wish I ___ studied more.", opts: ["have", "had", "has", "would"], a: 1 },
          { q: "¿Qué significa 'Overcommit'?", opts: ["Comprometerse en exceso", "Priorizar", "Resiliencia", "Límites"], a: 0 },
          { q: "Completa: If I had studied, I ___ be a doctor now.", opts: ["will", "would", "had", "am"], a: 1 }
        ]
      },
      {
        id: "b2-work",
        area: "Trabajo",
        areaEn: "Work",
        icon: "💼",
        color: "#4dabf7",
        intro: "Estrategia, liderazgo y comunicación persuasiva.",
        vocab: [
          { en: "Leverage", es: "Aprovechar / Palanca", fon: "LÉ-ve-rij", emoji: "🔧" },
          { en: "Milestone", es: "Hito", fon: "MÁIL-stoun", emoji: "🏁" },
          { en: "Stakeholder", es: "Parte interesada", fon: "STÉIK-joul-der", emoji: "🤝" },
          { en: "Scalability", es: "Escalabilidad", fon: "skéi-la-BÍ-li-ti", emoji: "📈" },
          { en: "Synergy", es: "Sinergia", fon: "SÍ-ner-yi", emoji: "🔗" },
          { en: "Accountability", es: "Responsabilidad", fon: "a-káun-ta-BÍ-li-ti", emoji: "✅" },
          { en: "Roadmap", es: "Hoja de ruta", fon: "RÓUD-map", emoji: "🗺️" },
          { en: "Pivot", es: "Cambio de estrategia", fon: "PÍ-vot", emoji: "🔄" }
        ],
        pron: [
          { en: "Leverage", es: "Aprovechar", fon: "LÉ-ve-rij", tip: "Acento en 'LE'. La 'age' suena como 'ij'.", emoji: "🔧" },
          { en: "Milestone", es: "Hito", fon: "MÁIL-stoun", tip: "Compuesta: 'mile' + 'stone'. Acento en 'MAIL'.", emoji: "🏁" },
          { en: "Scalability", es: "Escalabilidad", fon: "skéi-la-BÍ-li-ti", tip: "Acento en 'SKEI' y 'BI'.", emoji: "📈" }
        ],
        grammar: {
          title: "Inversión y énfasis (estructuras avanzadas)",
          rule: "Para dar énfasis se invierte el orden: Not only did we increase sales, but we also cut costs. / Never have I seen such growth. Se usa con auxiliares.",
          examples: [
            { en: "Not only did we increase sales, but we also cut costs.", es: "No solo aumentamos las ventas, sino que también redujimos costes." },
            { en: "Never have I seen such rapid growth.", es: "Nunca he visto un crecimiento tan rápido." },
            { en: "Rarely do we achieve milestones without teamwork.", es: "Rara vez alcanzamos hitos sin trabajo en equipo." },
            { en: "Only then did we realise the importance of accountability.", es: "Solo entonces nos dimos cuenta de la importancia de la responsabilidad." }
          ]
        },
        phrases: [
          { en: "We need to leverage our strengths.", es: "Necesitamos aprovechar nuestras fortalezas.", fon: "ui nid tu LÉ-ve-rij aur strengths" },
          { en: "Let's define clear milestones and a roadmap.", es: "Definamos hitos claros y una hoja de ruta.", fon: "lets di-FÁIN klir MÁIL-stounz and a RÓUD-map" },
          { en: "Not only is it scalable, but it's also cost-effective.", es: "No solo es escalable, sino también rentable.", fon: "not ÓUN-li is it skéi-la-bol bat its ÓL-sou cost-i-FÉK-tiv" },
          { en: "We might need to pivot our strategy.", es: "Puede que necesitemos cambiar nuestra estrategia.", fon: "ui mait nid tu PÍ-vot aur STRÁ-te-yi" },
          { en: "Accountability drives better results.", es: "La responsabilidad impulsa mejores resultados.", fon: "a-káun-ta-BÍ-li-ti dráivz BÉ-ter ri-ZÁLTS" }
        ],
        dialogue: {
          title: "Presentando una estrategia",
          context: "Presentas una estrategia a los stakeholders de tu empresa.",
          lines: [
            { speaker: "Stakeholder", en: "What's your plan to grow the business?", es: "¿Cuál es su plan para hacer crecer el negocio?" },
            { speaker: "You", choices: [
              { en: "Not only will we leverage our strengths, but we'll also define clear milestones. Scalability is our priority.", es: "No solo aprovecharemos nuestras fortalezas, sino que también definiremos hitos claros. La escalabilidad es nuestra prioridad.", ok: true },
              { en: "I don't know yet.", es: "Todavía no lo sé.", ok: false, why: "Esperan una propuesta concreta." },
              { en: "Let's talk about the weather.", es: "Hablemos del tiempo.", ok: false, why: "Fuera de contexto." }
            ]},
            { speaker: "Stakeholder", en: "And how will you ensure accountability?", es: "¿Y cómo garantizará la responsabilidad?" },
            { speaker: "You", choices: [
              { en: "Each team will own a milestone. Rarely do we succeed without clear ownership.", es: "Cada equipo será dueño de un hito. Rara vez tenemos éxito sin una responsabilidad clara.", ok: true },
              { en: "That's not important.", es: "Eso no es importante.", ok: false, why: "Es clave para los stakeholders." },
              { en: "Thank you, goodbye.", es: "Gracias, adiós.", ok: false, why: "La presentación no terminó." }
            ]},
            { speaker: "Stakeholder", en: "Impressive. Let's move forward with the roadmap.", es: "Impresionante. Avancemos con la hoja de ruta." }
          ]
        },
        writing: [
          { task: "Completa: Not only ___ we increase sales... (inversión, pasado)", answer: ["did"], hint: "Not only ___ we + verbo..." },
          { task: "Completa: Never ___ I seen such growth. (inversión)", answer: ["have"], hint: "Never ___ I seen..." }
        ],
        quiz: [
          { q: "¿Qué significa 'Leverage'?", opts: ["Hito", "Aprovechar", "Sinergia", "Pivote"], a: 1 },
          { q: "Completa: Not only ___ we increase sales, but we also cut costs.", opts: ["did", "do", "have", "are"], a: 0 },
          { q: "¿Cómo se dice 'Hoja de ruta'?", opts: ["Milestone", "Roadmap", "Pivot", "Synergy"], a: 1 },
          { q: "Completa: Never ___ I seen such growth.", opts: ["have", "did", "was", "am"], a: 0 },
          { q: "¿Qué significa 'Scalability'?", opts: ["Escalabilidad", "Hito", "Sinergia", "Responsabilidad"], a: 0 },
          { q: "Completa: We might need to ___ our strategy.", opts: ["pivot", "milestone", "leverage", "roadmap"], a: 0 }
        ]
      },
      {
        id: "b2-travel",
        area: "Viajes",
        areaEn: "Travel",
        icon: "✈️",
        color: "#f783ac",
        intro: "Viajes complejos, negociación y descripciones ricas.",
        vocab: [
          { en: "Off the beaten track", es: "Fuera de lo común", fon: "of ze BÍ-ten trak", emoji: "🧭" },
          { en: "Immersive", es: "Inmersivo", fon: "i-MÉR-siv", emoji: "🎧" },
          { en: "Sustainably", es: "De forma sostenible", fon: "sa-STÉI-na-bli", emoji: "🌱" },
          { en: "Culinary", es: "Culinario", fon: "KÁ-li-ne-ri", emoji: "🍽️" },
          { en: "Landscape", es: "Paisaje", fon: "LÁND-skeip", emoji: "🏞️" },
          { en: "Itinerary", es: "Itinerario", fon: "ai-TÍ-ne-ra-ri", emoji: "🗺️" },
          { en: "Authentic", es: "Auténtico", fon: "o-ZÉN-tik", emoji: "🏛️" },
          { en: "Deteriorate", es: "Deteriorarse", fon: "di-TÍ-ri-o-reit", emoji: "📉" }
        ],
        pron: [
          { en: "Off the beaten track", es: "Fuera de lo común", fon: "of ze BÍ-ten trak", tip: "Expresión: 'bitten' suena como 'BIT-en'.", emoji: "🧭" },
          { en: "Immersive", es: "Inmersivo", fon: "i-MÉR-siv", tip: "Acento en 'MER'. Termina en 'siv'.", emoji: "🎧" },
          { en: "Authentic", es: "Auténtico", fon: "o-ZÉN-tik", tip: "La 'th' suena como 'z'. Acento en 'ZEN'.", emoji: "🏛️" }
        ],
        grammar: {
          title: "Participios y cláusulas relativas",
          rule: "Las cláusulas relativas añaden información: The city, which I visited last year, is beautiful. Non-defining (con comas) añade detalle; defining (sin comas) identifica.",
          examples: [
            { en: "The village, which is off the beaten track, is stunning.", es: "El pueblo, que está fuera de lo común, es impresionante." },
            { en: "I love places where I can have authentic experiences.", es: "Me encantan los lugares donde puedo tener experiencias auténticas." },
            { en: "The landscape, whose beauty is famous, is deteriorating.", es: "El paisaje, cuya belleza es famosa, se está deteriorando." },
            { en: "Travelling sustainably is what matters most.", es: "Viajar de forma sostenible es lo que más importa." }
          ]
        },
        phrases: [
          { en: "I prefer places that are off the beaten track.", es: "Prefiero lugares que están fuera de lo común.", fon: "ai pri-FÉR pléi-siz zat ar of ze BÍ-ten trak" },
          { en: "It's an immersive, authentic experience.", es: "Es una experiencia inmersiva y auténtica.", fon: "its an i-MÉR-siv o-ZÉN-tik eks-PÍ-ri-ens" },
          { en: "We should travel more sustainably.", es: "Deberíamos viajar de forma más sostenible.", fon: "ui shud TRÁ-vol mor sa-STÉI-na-bli" },
          { en: "The landscape is deteriorating because of tourism.", es: "El paisaje se está deteriorando por el turismo.", fon: "ze LÁND-skeip is di-TÍ-ri-o-rei-ting bi-KÓZ ov TÚ-ri-zom" },
          { en: "I'd rather experience the culinary culture.", es: "Prefiero experimentar la cultura culinaria.", fon: "aid RÁ-zer eks-PÍ-ri-ens ze KÁ-li-ne-ri KÁL-cher" }
        ],
        dialogue: {
          title: "Debatiendo sobre turismo",
          context: "Debates con otro viajero sobre turismo masivo.",
          lines: [
            { speaker: "Traveler", en: "Do you like popular tourist destinations?", es: "¿Te gustan los destinos turísticos populares?" },
            { speaker: "You", choices: [
              { en: "Not really. I prefer places that are off the beaten track, where I can have authentic experiences.", es: "No mucho. Prefiero lugares fuera de lo común, donde pueda tener experiencias auténticas.", ok: true },
              { en: "Yes, I love crowds.", es: "Sí, me encantan las multitudes.", ok: false, why: "Es una respuesta muy simple para B2." },
              { en: "I don't travel.", es: "No viajo.", ok: false, why: "Fuera de contexto." }
            ]},
            { speaker: "Traveler", en: "But isn't tourism important for the economy?", es: "¿Pero no es importante el turismo para la economía?" },
            { speaker: "You", choices: [
              { en: "It is, but the landscape is deteriorating. We should travel more sustainably.", es: "Lo es, pero el paisaje se está deteriorando. Deberíamos viajar de forma más sostenible.", ok: true },
              { en: "No, tourism is useless.", es: "No, el turismo es inútil.", ok: false, why: "Es una posición extrema y poco matizada." },
              { en: "Anyway, goodbye.", es: "En fin, adiós.", ok: false, why: "Cortas el debate." }
            ]},
            { speaker: "Traveler", en: "That's a fair point. Balance is key.", es: "Es un argumento justo. El equilibrio es clave." }
          ]
        },
        writing: [
          { task: "Completa: The village, ___ is off the beaten track, is stunning. (relativo)", answer: ["which"], hint: "Relativo para cosas..." },
          { task: "Completa: I prefer places ___ I can have authentic experiences. (relativo de lugar)", answer: ["where"], hint: "Relativo de lugar..." }
        ],
        quiz: [
          { q: "¿Qué significa 'Off the beaten track'?", opts: ["Muy turístico", "Fuera de lo común", "Peligroso", "Caro"], a: 1 },
          { q: "Completa: The village, ___ is off the beaten track, is stunning.", opts: ["who", "which", "where", "whose"], a: 1 },
          { q: "¿Cómo se dice 'Paisaje'?", opts: ["Landscape", "Itinerary", "Culinary", "Authentic"], a: 0 },
          { q: "Completa: I love places ___ I can relax.", opts: ["which", "who", "where", "whose"], a: 2 },
          { q: "¿Qué significa 'Deteriorate'?", opts: ["Mejorar", "Deteriorarse", "Viajar", "Auténtico"], a: 1 },
          { q: "Completa: We should travel more ___. (sosteniblemente)", opts: ["sustainably", "sustainable", "sustainability", "sustain"], a: 0 }
        ]
      },
      {
        id: "b2-health",
        area: "Salud",
        areaEn: "Health",
        icon: "🩺",
        color: "#51cf66",
        intro: "Medicina, ética sanitaria y bienestar avanzado.",
        vocab: [
          { en: "Chronic", es: "Crónico", fon: "KRÓ-nik", emoji: "🔄" },
          { en: "Diagnosis", es: "Diagnóstico", fon: "dai-ag-NÓU-sis", emoji: "📋" },
          { en: "Side effects", es: "Efectos secundarios", fon: "sáid i-FÉKTS", emoji: "⚠️" },
          { en: "Preventive", es: "Preventivo", fon: "pri-VÉN-tiv", emoji: "🛡️" },
          { en: "Sedentary", es: "Sedentario", fon: "SÉ-den-te-ri", emoji: "🪑" },
          { en: "Nutrition", es: "Nutrición", fon: "nu-TRÍ-shon", emoji: "🥗" },
          { en: "Holistic", es: "Holístico", fon: "jo-LÍS-tik", emoji: "🧘" },
          { en: "Consent", es: "Consentimiento", fon: "kon-SÉNT", emoji: "✍️" }
        ],
        pron: [
          { en: "Chronic", es: "Crónico", fon: "KRÓ-nik", tip: "La 'ch' suena como 'k'. Acento en 'KRO'.", emoji: "🔄" },
          { en: "Holistic", es: "Holístico", fon: "jo-LÍS-tik", tip: "La 'h' suena como 'j' suave. Acento en 'LIS'.", emoji: "🧘" },
          { en: "Sedentary", es: "Sedentario", fon: "SÉ-den-te-ri", tip: "Acento en 'SE'. 4 sílabas.", emoji: "🪑" }
        ],
        grammar: {
          title: "Modales de deducción (must / might / can't have)",
          rule: "Para deducir en presente: must be (debe de ser), might be (podría ser), can't be (no puede ser). En pasado: must have + participio, might have + participio.",
          examples: [
            { en: "He must be exhausted after the surgery.", es: "Debe de estar agotado tras la cirugía." },
            { en: "It might be a side effect.", es: "Podría ser un efecto secundario." },
            { en: "She can't be serious about that diet.", es: "No puede ser que vaya en serio con esa dieta." },
            { en: "He must have forgotten his appointment.", es: "Debe de haber olvidado su cita." }
          ]
        },
        phrases: [
          { en: "It might be a side effect of the medication.", es: "Podría ser un efecto secundario del medicamento.", fon: "it mait bi a sáid i-FÉKT ov ze me-di-KÉI-shon" },
          { en: "A sedentary lifestyle is a risk factor.", es: "Un estilo de vida sedentario es un factor de riesgo.", fon: "a SÉ-den-te-ri LÁIF-stail is a risk FÁK-tor" },
          { en: "Preventive care saves lives.", es: "La atención preventiva salva vidas.", fon: "pri-VÉN-tiv ker seivz laivz" },
          { en: "We need your consent for the treatment.", es: "Necesitamos su consentimiento para el tratamiento.", fon: "ui nid yor kon-SÉNT for ze TRÍT-ment" },
          { en: "A holistic approach addresses nutrition and stress.", es: "Un enfoque holístico aborda la nutrición y el estrés.", fon: "a jo-LÍS-tik a-PRÓUCH a-DRÉ-siz nu-TRÍ-shon and stres" }
        ],
        dialogue: {
          title: "Consulta sobre un tratamiento",
          context: "El médico te explica un tratamiento y sus riesgos.",
          lines: [
            { speaker: "Doctor", en: "This medication may cause side effects.", es: "Este medicamento puede causar efectos secundarios." },
            { speaker: "You", choices: [
              { en: "What kind of side effects? It might be a problem because I have a chronic condition.", es: "¿Qué tipo de efectos secundarios? Podría ser un problema porque tengo una condición crónica.", ok: true },
              { en: "I don't care about side effects.", es: "No me importan los efectos secundarios.", ok: false, why: "Es una actitud imprudente." },
              { en: "Where is the pharmacy?", es: "¿Dónde está la farmacia?", ok: false, why: "Fuera de contexto." }
            ]},
            { speaker: "Doctor", en: "Mostly fatigue. Do you consent to try it?", es: "Principalmente fatiga. ¿Da su consentimiento para probarlo?" },
            { speaker: "You", choices: [
              { en: "Yes, but I'd prefer a holistic approach. Nutrition and preventive care are important to me.", es: "Sí, pero preferiría un enfoque holístico. La nutrición y la atención preventiva son importantes para mí.", ok: true },
              { en: "No, I don't trust medicine.", es: "No, no confío en la medicina.", ok: false, why: "Es una postura extrema." },
              { en: "Thank you, goodbye.", es: "Gracias, adiós.", ok: false, why: "La consulta no terminó." }
            ]},
            { speaker: "Doctor", en: "Excellent. We'll combine both approaches.", es: "Excelente. Combinaremos ambos enfoques." }
          ]
        },
        writing: [
          { task: "Completa: It ___ be a side effect. (podría)", answer: ["might", "may"], hint: "Posibilidad..." },
          { task: "Completa: He must ___ forgotten his appointment. (pasado)", answer: ["have"], hint: "must ___ + participio." }
        ],
        quiz: [
          { q: "¿Qué significa 'Side effects'?", opts: ["Síntomas", "Efectos secundarios", "Diagnóstico", "Consentimiento"], a: 1 },
          { q: "Completa: It ___ be a side effect.", opts: ["might", "is", "has", "do"], a: 0 },
          { q: "¿Cómo se dice 'Sedentario'?", opts: ["Chronic", "Sedentary", "Holistic", "Preventive"], a: 1 },
          { q: "Completa: He must ___ forgotten his appointment.", opts: ["have", "has", "had", "be"], a: 0 },
          { q: "¿Qué significa 'Consent'?", opts: ["Consentimiento", "Nutrición", "Diagnóstico", "Crónico"], a: 0 },
          { q: "Completa: A holistic approach ___ nutrition and stress. (aborda)", opts: ["addresses", "address", "addressing", "addressed"], a: 0 }
        ]
      },
      {
        id: "b2-tech",
        area: "Tecnología",
        areaEn: "Technology",
        icon: "📱",
        color: "#b197fc",
        intro: "Impacto social de la tecnología y ética digital.",
        vocab: [
          { en: "Surveillance", es: "Vigilancia", fon: "ser-VÉI-lans", emoji: "👁️" },
          { en: "Bias", es: "Sesgo", fon: "BÁI-as", emoji: "⚖️" },
          { en: "Transparency", es: "Transparencia", fon: "trans-PÉ-ra-si", emoji: "🔍" },
          { en: "Disruptive", es: "Disruptivo", fon: "dis-RÁP-tiv", emoji: "💥" },
          { en: "Regulation", es: "Regulación", fon: "re-gu-LÉI-shon", emoji: "📜" },
          { en: "Breakthrough", es: "Avance", fon: "BRÉIK-zru", emoji: "🚀" },
          { en: "Accountability", es: "Responsabilidad", fon: "a-káun-ta-BÍ-li-ti", emoji: "✅" },
          { en: "Data breach", es: "Filtración de datos", fon: "DÉI-ta brich", emoji: "🔓" }
        ],
        pron: [
          { en: "Surveillance", es: "Vigilancia", fon: "ser-VÉI-lans", tip: "Acento en 'VEI'. La 'll' suena como 'l'.", emoji: "👁️" },
          { en: "Disruptive", es: "Disruptivo", fon: "dis-RÁP-tiv", tip: "Acento en 'RAP'.", emoji: "💥" },
          { en: "Transparency", es: "Transparencia", fon: "trans-PÉ-ra-si", tip: "Acento en 'PE'.", emoji: "🔍" }
        ],
        grammar: {
          title: "Voz pasiva avanzada y 'have something done'",
          rule: "Voz pasiva con modales: Data must be protected. 'Have something done' indica que alguien hace algo por ti: I had my data checked.",
          examples: [
            { en: "Data must be protected at all times.", es: "Los datos deben protegerse en todo momento." },
            { en: "Users' privacy should be respected.", es: "La privacidad de los usuarios debería respetarse." },
            { en: "I had my account checked after the breach.", es: "Hice revisar mi cuenta tras la filtración." },
            { en: "Regulation needs to be updated.", es: "La regulación necesita actualizarse." }
          ]
        },
        phrases: [
          { en: "There was a major data breach.", es: "Hubo una gran filtración de datos.", fon: "zer uas a MÉI-yor DÉI-ta brich" },
          { en: "Algorithms can have hidden bias.", es: "Los algoritmos pueden tener sesgos ocultos.", fon: "ÁL-go-ri-zoms can jav JÍ-den BÁI-as" },
          { en: "We need more transparency and regulation.", es: "Necesitamos más transparencia y regulación.", fon: "ui nid mor trans-PÉ-ra-si and re-gu-LÉI-shon" },
          { en: "It's a disruptive breakthrough.", es: "Es un avance disruptivo.", fon: "its a dis-RÁP-tiv BRÉIK-zru" },
          { en: "Companies must be held accountable.", es: "Las empresas deben rendir cuentas.", fon: "KÓM-pa-niz mast bi jeld a-KÁUN-ta-bol" }
        ],
        dialogue: {
          title: "Debate sobre vigilancia digital",
          context: "Debates sobre privacidad y vigilancia en internet.",
          lines: [
            { speaker: "Colleague", en: "Is online surveillance ever justified?", es: "¿Está alguna vez justificada la vigilancia online?" },
            { speaker: "You", choices: [
              { en: "Sometimes, but there must be transparency and regulation. Algorithms can have hidden bias.", es: "A veces, pero debe haber transparencia y regulación. Los algoritmos pueden tener sesgos ocultos.", ok: true },
              { en: "Yes, always.", es: "Sí, siempre.", ok: false, why: "Posición extrema sin matiz." },
              { en: "I don't use the internet.", es: "No uso internet.", ok: false, why: "Poco creíble y fuera de contexto." }
            ]},
            { speaker: "Colleague", en: "What about data breaches?", es: "¿Y las filtraciones de datos?" },
            { speaker: "You", choices: [
              { en: "Companies must be held accountable. Data must be protected at all times.", es: "Las empresas deben rendir cuentas. Los datos deben protegerse en todo momento.", ok: true },
              { en: "Breaches are not a problem.", es: "Las filtraciones no son un problema.", ok: false, why: "Minimiza un riesgo grave." },
              { en: "Goodbye!", es: "¡Adiós!", ok: false, why: "El debate continúa." }
            ]},
            { speaker: "Colleague", en: "I agree. Regulation needs to catch up.", es: "Estoy de acuerdo. La regulación necesita ponerse al día." }
          ]
        },
        writing: [
          { task: "Completa: Data must ___ protected. (pasiva)", answer: ["be"], hint: "must ___ + participio." },
          { task: "Completa: I had my account ___. (checked / check → 'have sth done')", answer: ["checked"], hint: "have something + participio..." }
        ],
        quiz: [
          { q: "¿Qué significa 'Surveillance'?", opts: ["Vigilancia", "Sesgo", "Transparencia", "Avance"], a: 0 },
          { q: "Completa: Data must ___ protected.", opts: ["be", "is", "are", "been"], a: 0 },
          { q: "¿Cómo se dice 'Sesgo'?", opts: ["Bias", "Breakthrough", "Regulation", "Transparency"], a: 0 },
          { q: "Completa: I had my account ___.", opts: ["check", "checked", "checking", "checks"], a: 1 },
          { q: "¿Qué significa 'Data breach'?", opts: ["Filtración de datos", "Avance", "Sesgo", "Regulación"], a: 0 },
          { q: "Completa: Companies must be held ___. (responsables)", opts: ["accountable", "account", "accounting", "accounted"], a: 0 }
        ]
      },
      {
        id: "b2-society",
        area: "Sociedad",
        areaEn: "Society",
        icon: "🌍",
        color: "#ffa94d",
        intro: "Debatir política, derechos y cambios globales.",
        vocab: [
          { en: "Advocacy", es: "Defensa (de una causa)", fon: "ÁD-vo-ka-si", emoji: "📢" },
          { en: "Legislation", es: "Legislación", fon: "le-yis-LÉI-shon", emoji: "⚖️" },
          { en: "Marginalised", es: "Marginado", fon: "MÁR-yi-na-laizd", emoji: "🚷" },
          { en: "Grassroots", es: "De base (movimiento)", fon: "GRÁS-ruts", emoji: "🌱" },
          { en: "Accountability", es: "Responsabilidad", fon: "a-káun-ta-BÍ-li-ti", emoji: "✅" },
          { en: "Polarisation", es: "Polarización", fon: "pou-la-rai-ZÉI-shon", emoji: "↔️" },
          { en: "Inclusive", es: "Inclusivo", fon: "in-KLÚ-siv", emoji: "🤝" },
          { en: "Civic", es: "Cívico", fon: "SÍ-vik", emoji: "🏛️" }
        ],
        pron: [
          { en: "Advocacy", es: "Defensa", fon: "ÁD-vo-ka-si", tip: "Acento en 'AD'. 4 sílabas.", emoji: "📢" },
          { en: "Legislation", es: "Legislación", fon: "le-yis-LÉI-shon", tip: "Acento en 'LEI'. La 'tion' suena como 'shon'.", emoji: "⚖️" },
          { en: "Polarisation", es: "Polarización", fon: "pou-la-rai-ZÉI-shon", tip: "Acento en 'ZEI'.", emoji: "↔️" }
        ],
        grammar: {
          title: "Estructuras de concesión y contraste",
          rule: "Para matizar: While/Whereas (mientras que), However (sin embargo), On the one hand... on the other hand, Nevertheless (no obstante).",
          examples: [
            { en: "While legislation is important, grassroots movements matter too.", es: "Mientras que la legislación es importante, los movimientos de base también importan." },
            { en: "However, polarisation makes dialogue difficult.", es: "Sin embargo, la polarización dificulta el diálogo." },
            { en: "On the one hand, it's inclusive; on the other hand, it's slow.", es: "Por un lado, es inclusivo; por otro, es lento." },
            { en: "Nevertheless, civic engagement is growing.", es: "No obstante, el compromiso cívico está creciendo." }
          ]
        },
        phrases: [
          { en: "We need legislation that protects marginalised groups.", es: "Necesitamos legislación que proteja a los grupos marginados.", fon: "ui nid le-yis-LÉI-shon zat pro-TÉKTS MÁR-yi-na-laizd grups" },
          { en: "Grassroots movements drive real change.", es: "Los movimientos de base impulsan el cambio real.", fon: "GRÁS-ruts MÚV-ments dráiv ril cheiny" },
          { en: "However, polarisation is a serious concern.", es: "Sin embargo, la polarización es una preocupación seria.", fon: "jau-É-ver pou-la-rai-ZÉI-shon is a SÍ-ri-os kon-SÉRN" },
          { en: "We should build a more inclusive society.", es: "Deberíamos construir una sociedad más inclusiva.", fon: "ui shud bild a mor in-KLÚ-siv so-SÁI-e-ti" },
          { en: "Civic engagement is essential for democracy.", es: "El compromiso cívico es esencial para la democracia.", fon: "SÍ-vik in-GÉIY-ment is i-SÉN-shol for di-MÓ-kra-si" }
        ],
        dialogue: {
          title: "Debate sobre cambio social",
          context: "Debates sobre cómo lograr cambios sociales.",
          lines: [
            { speaker: "Activist", en: "Do you think laws alone can change society?", es: "¿Crees que las leyes solas pueden cambiar la sociedad?" },
            { speaker: "You", choices: [
              { en: "While legislation is important, grassroots movements matter too. We need both.", es: "Mientras que la legislación es importante, los movimientos de base también importan. Necesitamos ambos.", ok: true },
              { en: "No, laws are useless.", es: "No, las leyes son inútiles.", ok: false, why: "Posición extrema." },
              { en: "I don't vote.", es: "No voto.", ok: false, why: "No responde a la pregunta." }
            ]},
            { speaker: "Activist", en: "But polarisation is growing. How do we fix it?", es: "Pero la polarización está creciendo. ¿Cómo lo solucionamos?" },
            { speaker: "You", choices: [
              { en: "We should build a more inclusive society and encourage civic dialogue. However, it takes time.", es: "Deberíamos construir una sociedad más inclusiva y fomentar el diálogo cívico. Sin embargo, lleva tiempo.", ok: true },
              { en: "It's impossible to fix.", es: "Es imposible de solucionar.", ok: false, why: "Es derrotista y no aporta." },
              { en: "Thank you, goodbye.", es: "Gracias, adiós.", ok: false, why: "El debate continúa." }
            ]},
            { speaker: "Activist", en: "I agree. Advocacy and accountability go hand in hand.", es: "Estoy de acuerdo. La defensa y la responsabilidad van de la mano." }
          ]
        },
        writing: [
          { task: "Completa: ___ legislation is important, grassroots movements matter. (mientras que)", answer: ["while", "whereas"], hint: "Contraste con dos ideas..." },
          { task: "Completa: ___, polarisation is a concern. (sin embargo)", answer: ["however", "nevertheless"], hint: "Conector de contraste..." }
        ],
        quiz: [
          { q: "¿Qué significa 'Advocacy'?", opts: ["Legislación", "Defensa de una causa", "Polarización", "Cívico"], a: 1 },
          { q: "Completa: ___ legislation is important, grassroots movements matter.", opts: ["While", "However", "Because", "So"], a: 0 },
          { q: "¿Cómo se dice 'Inclusivo'?", opts: ["Inclusive", "Civic", "Marginalised", "Grassroots"], a: 0 },
          { q: "Completa: ___, polarisation is a concern.", opts: ["While", "However", "Because", "And"], a: 1 },
          { q: "¿Qué significa 'Marginalised'?", opts: ["Inclusivo", "Marginado", "Cívico", "Legislación"], a: 1 },
          { q: "Completa: Civic engagement is essential for ___. (democracia)", opts: ["democracy", "legislation", "advocacy", "polarisation"], a: 0 }
        ]
      }
    ]
  },

  /* ==================== C1 — AVANZADO ==================== */
  {
    id: "c1",
    cefr: "C1",
    title: "Dominio",
    subtitle: "Fluidez, matices y registro profesional",
    color: "#c92a2a",
    icon: "👑",
    areas: [
      {
        id: "c1-daily",
        area: "Vida Diaria",
        areaEn: "Daily Life",
        icon: "☀️",
        color: "#22b8cf",
        intro: "Hablar con matices, ironía y expresiones idiomáticas.",
        vocab: [
          { en: "To be on the fence", es: "Estar indeciso", fon: "on ze fens", emoji: "🤷" },
          { en: "To bite the bullet", es: "Afrontar algo difícil", fon: "bait ze BÚ-let", emoji: "😬" },
          { en: "Procrastinate", es: "Procrastinar", fon: "pro-KRÁS-ti-neit", emoji: "🕐" },
          { en: "Overwhelming", es: "Abrumador", fon: "ou-ver-UÉL-ming", emoji: "😵" },
          { en: "To cut corners", es: "Hacer las cosas a la ligera", fon: "kat KÓR-ners", emoji: "✂️" },
          { en: "Mindful", es: "Consciente / Atento", fon: "MÁIND-ful", emoji: "🧘" },
          { en: "To wind down", es: "Relajarse / Desconectar", fon: "uaind daun", emoji: "🌙" },
          { en: "Burnout", es: "Agotamiento", fon: "BÉRN-aut", emoji: "🔥" }
        ],
        pron: [
          { en: "To bite the bullet", es: "Afrontar algo difícil", fon: "bait ze BÚ-let", tip: "Expresión idiomática: 'bite the bullet'. La 'u' suena como 'u' corta.", emoji: "😬" },
          { en: "Procrastinate", es: "Procrastinar", fon: "pro-KRÁS-ti-neit", tip: "Acento en 'KRAS'. 4 sílabas.", emoji: "🕐" },
          { en: "To wind down", es: "Relajarse", fon: "uaind daun", tip: "Aquí 'wind' suena como 'uaind' (no 'uind').", emoji: "🌙" }
        ],
        grammar: {
          title: "Subjuntivo e inversión formal",
          rule: "El subjuntivo aparece tras 'suggest/recommend/insist that': I suggest that he take a break. La inversión formal: Should you need help, call me (Si necesitas ayuda...).",
          examples: [
            { en: "I suggest that he take a proper break.", es: "Sugiero que se tome un descanso adecuado." },
            { en: "Should you need help, just call me.", es: "Si necesitas ayuda, llámame." },
            { en: "It's essential that we remain mindful.", es: "Es esencial que seamos conscientes." },
            { en: "Were I in your position, I'd bite the bullet.", es: "Si estuviera en tu lugar, afrontaría el problema." }
          ]
        },
        phrases: [
          { en: "I'm still on the fence about it.", es: "Sigo indeciso al respecto.", fon: "aim stil on ze fens a-BÁUT it" },
          { en: "I've been procrastinating for weeks.", es: "He estado procrastinando durante semanas.", fon: "aiv bin pro-KRÁS-ti-nei-ting for uiks" },
          { en: "Sometimes you just have to bite the bullet.", es: "A veces simplemente tienes que afrontarlo.", fon: "SÁM-taimz yu yast jav tu bait ze BÚ-let" },
          { en: "Should you feel overwhelmed, take a step back.", es: "Si te sientes abrumado, toma distancia.", fon: "shud yu fil ou-ver-UÉLMD teik a step bak" },
          { en: "I need to wind down after work.", es: "Necesito desconectar después del trabajo.", fon: "ai nid tu uaind daun ÁF-ter uérk" }
        ],
        dialogue: {
          title: "Conversación con matices",
          context: "Hablas con un amigo sobre un gran cambio de vida.",
          lines: [
            { speaker: "Friend", en: "Have you decided about the move?", es: "¿Has decidido lo de la mudanza?" },
            { speaker: "You", choices: [
              { en: "I'm still on the fence, to be honest. Should I commit, I'd need to wind down first.", es: "Sigo indeciso, la verdad. Si me comprometiera, primero necesitaría desconectar.", ok: true },
              { en: "Yes.", es: "Sí.", ok: false, why: "Demasiado breve para C1; no demuestra fluidez." },
              { en: "I don't understand.", es: "No entiendo.", ok: false, why: "Puedes elaborar la respuesta." }
            ]},
            { speaker: "Friend", en: "I get it. It must be overwhelming.", es: "Lo entiendo. Debe de ser abrumador." },
            { speaker: "You", choices: [
              { en: "It is, but I've stopped procrastinating. Sometimes you just have to bite the bullet.", es: "Lo es, pero he dejado de procrastinar. A veces simplemente tienes que afrontarlo.", ok: true },
              { en: "No, it's easy.", es: "No, es fácil.", ok: false, why: "Contradice el tono de la conversación." },
              { en: "Anyway, bye.", es: "En fin, adiós.", ok: false, why: "Cortas la conversación." }
            ]},
            { speaker: "Friend", en: "Exactly. I'd suggest that you take it one step at a time.", es: "Exacto. Te sugeriría que lo hicieras paso a paso." }
          ]
        },
        writing: [
          { task: "Completa: ___ you need help, call me. (inversión formal)", answer: ["should"], hint: "___ you need = Si necesitas..." },
          { task: "Completa: I suggest that he ___ a break. (subjuntivo de take)", answer: ["take"], hint: "suggest that he ___ (sin -s)..." }
        ],
        quiz: [
          { q: "¿Qué significa 'To be on the fence'?", opts: ["Estar decidido", "Estar indeciso", "Estar cansado", "Estar feliz"], a: 1 },
          { q: "Completa: ___ you need help, call me.", opts: ["Should", "If", "When", "Will"], a: 0 },
          { q: "¿Cómo se dice 'Procrastinar'?", opts: ["Procrastinate", "Overwhelm", "Wind down", "Bite"], a: 0 },
          { q: "Completa: I suggest that he ___ a break.", opts: ["takes", "take", "took", "taking"], a: 1 },
          { q: "¿Qué significa 'To cut corners'?", opts: ["Hacer las cosas a la ligera", "Relajarse", "Afrontar", "Procrastinar"], a: 0 },
          { q: "Completa: I need to wind ___. (desconectar)", opts: ["down", "up", "off", "out"], a: 0 }
        ]
      },
      {
        id: "c1-work",
        area: "Trabajo",
        areaEn: "Work",
        icon: "💼",
        color: "#4dabf7",
        intro: "Discurso profesional, negociación de alto nivel y persuasión.",
        vocab: [
          { en: "To drive growth", es: "Impulsar el crecimiento", fon: "dráiv grouz", emoji: "📈" },
          { en: "To mitigate risk", es: "Mitigar el riesgo", fon: "MÍ-ti-gueit risk", emoji: "🛡️" },
          { en: "Deliverables", es: "Entregables", fon: "di-LÍ-ve-ra-bols", emoji: "📦" },
          { en: "To streamline", es: "Optimizar / Simplificar", fon: "STRÍM-lain", emoji: "⚙️" },
          { en: "Buy-in", es: "Apoyo / Aceptación", fon: "BÁI-in", emoji: "🤝" },
          { en: "To align", es: "Alinear", fon: "a-LÁIN", emoji: "🎯" },
          { en: "Contingency", es: "Plan de contingencia", fon: "kon-TÍN-yen-si", emoji: "🚨" },
          { en: "To capitalise on", es: "Aprovechar", fon: "KÁ-pi-ta-laiz on", emoji: "💰" }
        ],
        pron: [
          { en: "To mitigate risk", es: "Mitigar el riesgo", fon: "MÍ-ti-gueit risk", tip: "Acento en 'MI'. La 'gate' suena como 'gueit'.", emoji: "🛡️" },
          { en: "To streamline", es: "Optimizar", fon: "STRÍM-lain", tip: "Compuesta: 'stream' + 'line'. Acento en 'STRIM'.", emoji: "⚙️" },
          { en: "Contingency", es: "Contingencia", fon: "kon-TÍN-yen-si", tip: "Acento en 'TIN'. La 'gency' suena como 'yensi'.", emoji: "🚨" }
        ],
        grammar: {
          title: "Nominalización y registro formal",
          rule: "En registro profesional se sustituyen verbos por sustantivos: We decided to expand → The decision to expand. Aumenta la formalidad y la densidad informativa.",
          examples: [
            { en: "The decision to expand was well received.", es: "La decisión de expandirse fue bien recibida." },
            { en: "Our commitment to quality drives growth.", es: "Nuestro compromiso con la calidad impulsa el crecimiento." },
            { en: "The implementation of new policies requires buy-in.", es: "La implementación de nuevas políticas requiere apoyo." },
            { en: "Risk mitigation is a top priority.", es: "La mitigación de riesgos es una prioridad principal." }
          ]
        },
        phrases: [
          { en: "We need to align our objectives with theirs.", es: "Necesitamos alinear nuestros objetivos con los suyos.", fon: "ui nid tu a-LÁIN aur ob-YÉK-tivz uiz zerz" },
          { en: "Let's streamline the process to drive growth.", es: "Optimicemos el proceso para impulsar el crecimiento.", fon: "lets STRÍM-lain ze PRÓ-ses tu dráiv grouz" },
          { en: "We must mitigate the risk with a contingency plan.", es: "Debemos mitigar el riesgo con un plan de contingencia.", fon: "ui mast MÍ-ti-gueit ze risk uiz a kon-TÍN-yen-si plan" },
          { en: "Without buy-in, the project will fail.", es: "Sin apoyo, el proyecto fracasará.", fon: "ui-ZÁUT BÁI-in ze PRÓ-yekt uil feil" },
          { en: "We should capitalise on this opportunity.", es: "Deberíamos aprovechar esta oportunidad.", fon: "ui shud KÁ-pi-ta-laiz on zis o-por-TIÚ-ni-ti" }
        ],
        dialogue: {
          title: "Negociación de alto nivel",
          context: "Negocias una alianza estratégica con otra empresa.",
          lines: [
            { speaker: "Partner", en: "What do you bring to this partnership?", es: "¿Qué aporta a esta alianza?" },
            { speaker: "You", choices: [
              { en: "Our commitment to quality drives growth, and we can streamline operations to mitigate risk. The implementation requires buy-in from both sides.", es: "Nuestro compromiso con la calidad impulsa el crecimiento, y podemos optimizar operaciones para mitigar el riesgo. La implementación requiere apoyo de ambas partes.", ok: true },
              { en: "We are good.", es: "Somos buenos.", ok: false, why: "No demuestra nivel C1." },
              { en: "I don't know.", es: "No lo sé.", ok: false, why: "Esperan argumentos concretos." }
            ]},
            { speaker: "Partner", en: "Impressive. What about risks?", es: "Impresionante. ¿Y los riesgos?" },
            { speaker: "You", choices: [
              { en: "We'll have a contingency plan and align our deliverables early. Risk mitigation is a top priority.", es: "Tendremos un plan de contingencia y alinearemos los entregables pronto. La mitigación de riesgos es una prioridad principal.", ok: true },
              { en: "There are no risks.", es: "No hay riesgos.", ok: false, why: "Poco creíble en una negociación." },
              { en: "Goodbye.", es: "Adiós.", ok: false, why: "La negociación no terminó." }
            ]},
            { speaker: "Partner", en: "That's reassuring. Let's draft the agreement.", es: "Eso es tranquilizador. Redactemos el acuerdo." }
          ]
        },
        writing: [
          { task: "Nominaliza: We decided to expand → The ___ to expand. (decisión)", answer: ["decision"], hint: "Verbo decide → sustantivo..." },
          { task: "Completa: We must ___ the risk. (mitigar)", answer: ["mitigate"], hint: "Verbo mitigar..." }
        ],
        quiz: [
          { q: "¿Qué significa 'To mitigate risk'?", opts: ["Aumentar el riesgo", "Mitigar el riesgo", "Ignorar el riesgo", "Crear riesgo"], a: 1 },
          { q: "Nominaliza: We decided → The ___ .", opts: ["decide", "decision", "deciding", "decided"], a: 1 },
          { q: "¿Cómo se dice 'Optimizar / Simplificar'?", opts: ["Streamline", "Align", "Mitigate", "Capitalise"], a: 0 },
          { q: "Completa: We should ___ on this opportunity. (aprovechar)", opts: ["capitalise", "mitigate", "align", "streamline"], a: 0 },
          { q: "¿Qué significa 'Buy-in'?", opts: ["Compra", "Apoyo / Aceptación", "Riesgo", "Entregable"], a: 1 },
          { q: "Completa: Risk ___ is a top priority. (mitigación)", opts: ["mitigation", "mitigate", "mitigating", "mitigated"], a: 0 }
        ]
      },
      {
        id: "c1-travel",
        area: "Viajes",
        areaEn: "Travel",
        icon: "✈️",
        color: "#f783ac",
        intro: "Narrar viajes con riqueza expresiva y matices culturales.",
        vocab: [
          { en: "To soak up the atmosphere", es: "Empaparse del ambiente", fon: "souk ap ze ÁT-mos-fir", emoji: "🌆" },
          { en: "Breathtaking", es: "Impresionante", fon: "BRÉZ-tei-king", emoji: "😮" },
          { en: "Off the beaten path", es: "Fuera de lo habitual", fon: "of ze BÍ-ten paz", emoji: "🧭" },
          { en: "To blend in", es: "Mimetizarse", fon: "blend in", emoji: "👥" },
          { en: "Culinary heritage", es: "Patrimonio culinario", fon: "KÁ-li-ne-ri JÉ-ri-tij", emoji: "🍽️" },
          { en: "Picturesque", es: "Pintoresco", fon: "pik-che-RÉSK", emoji: "🖼️" },
          { en: "To embark on", es: "Emprender", fon: "em-BÁRK on", emoji: "🚀" },
          { en: "Quintessential", es: "Por excelencia", fon: "kuin-ti-SÉN-shol", emoji: "✨" }
        ],
        pron: [
          { en: "Breathtaking", es: "Impresionante", fon: "BRÉZ-tei-king", tip: "La 'th' suena como 'z'. Acento en 'BREZ'.", emoji: "😮" },
          { en: "Picturesque", es: "Pintoresco", fon: "pik-che-RÉSK", tip: "Acento en 'RESK'. Termina con sonido 'sk'.", emoji: "🖼️" },
          { en: "Quintessential", es: "Por excelencia", fon: "kuin-ti-SÉN-shol", tip: "5 sílabas. Acento en 'SEN'.", emoji: "✨" }
        ],
        grammar: {
          title: "Narración avanzada: pasado perfecto continuo y gerundios",
          rule: "Past perfect continuous (had been + -ing) para acciones previas a un momento pasado. Gerundios como sujeto: Travelling is enriching.",
          examples: [
            { en: "We had been travelling for hours when we arrived.", es: "Habíamos estado viajando durante horas cuando llegamos." },
            { en: "Travelling off the beaten path is truly rewarding.", es: "Viajar fuera de lo habitual es realmente gratificante." },
            { en: "Having soaked up the atmosphere, we felt at home.", es: "Habiéndonos empapado del ambiente, nos sentimos como en casa." },
            { en: "It's the quintessential local experience.", es: "Es la experiencia local por excelencia." }
          ]
        },
        phrases: [
          { en: "We had been travelling for days when we found it.", es: "Habíamos estado viajando durante días cuando lo encontramos.", fon: "ui jad bin TRÁ-vo-ling for deiz uen ui faund it" },
          { en: "The view was absolutely breathtaking.", es: "La vista era absolutamente impresionante.", fon: "ze viú uas ÁB-so-lut-li BRÉZ-tei-king" },
          { en: "We tried to blend in with the locals.", es: "Intentamos mimetizarnos con los locales.", fon: "ui tráid tu blend in uiz ze LÓU-kols" },
          { en: "The culinary heritage is remarkable.", es: "El patrimonio culinario es notable.", fon: "ze KÁ-li-ne-ri JÉ-ri-tij is ri-MÁR-ka-bol" },
          { en: "It was a quintessential Mediterranean town.", es: "Era un pueblo mediterráneo por excelencia.", fon: "it uas a kuin-ti-SÉN-shol me-di-te-RÉI-ni-an taun" }
        ],
        dialogue: {
          title: "Narrando un viaje memorable",
          context: "Cuentas a un amigo un viaje inolvidable.",
          lines: [
            { speaker: "Friend", en: "How was your trip?", es: "¿Qué tal tu viaje?" },
            { speaker: "You", choices: [
              { en: "We had been travelling for days when we reached this picturesque village. It was breathtaking.", es: "Habíamos estado viajando durante días cuando llegamos a este pueblo pintoresco. Era impresionante.", ok: true },
              { en: "It was good.", es: "Estuvo bien.", ok: false, why: "Demasiado escueto para C1." },
              { en: "I stayed home.", es: "Me quedé en casa.", ok: false, why: "Contradice la pregunta sobre el viaje." }
            ]},
            { speaker: "Friend", en: "Did you experience the local culture?", es: "¿Experimentaste la cultura local?" },
            { speaker: "You", choices: [
              { en: "Absolutely. Having soaked up the atmosphere, we felt at home. The culinary heritage was remarkable.", es: "Totalmente. Habiéndonos empapado del ambiente, nos sentimos como en casa. El patrimonio culinario era notable.", ok: true },
              { en: "No, I only went to hotels.", es: "No, solo fui a hoteles.", ok: false, why: "No responde con riqueza expresiva." },
              { en: "Bye!", es: "¡Adiós!", ok: false, why: "Cortas la conversación." }
            ]},
            { speaker: "Friend", en: "Sounds like a quintessential adventure!", es: "¡Suena como una aventura por excelencia!" }
          ]
        },
        writing: [
          { task: "Completa: We had been ___ (travel) for hours.", answer: ["travelling", "traveling"], hint: "Past perfect continuous: had been + -ing." },
          { task: "Completa: ___ off the beaten path is rewarding. (viajar, gerundio)", answer: ["travelling", "traveling"], hint: "Gerundio como sujeto..." }
        ],
        quiz: [
          { q: "¿Qué significa 'Breathtaking'?", opts: ["Aburrido", "Impresionante", "Pintoresco", "Cansado"], a: 1 },
          { q: "Completa: We had been ___ for hours.", opts: ["travel", "travelled", "travelling", "travels"], a: 2 },
          { q: "¿Cómo se dice 'Pintoresco'?", opts: ["Picturesque", "Breathtaking", "Quintessential", "Culinary"], a: 0 },
          { q: "Completa: ___ off the beaten path is rewarding.", opts: ["Travel", "Travelling", "Travelled", "Travels"], a: 1 },
          { q: "¿Qué significa 'Quintessential'?", opts: ["Por excelencia", "Impresionante", "Pintoresco", "Mimetizarse"], a: 0 },
          { q: "Completa: Having ___ up the atmosphere, we felt at home. (soak)", opts: ["soak", "soaked", "soaking", "soaks"], a: 1 }
        ]
      },
      {
        id: "c1-health",
        area: "Salud",
        areaEn: "Health",
        icon: "🩺",
        color: "#51cf66",
        intro: "Debate bioético, salud pública y comunicación médica.",
        vocab: [
          { en: "Efficacy", es: "Eficacia", fon: "É-fi-ka-si", emoji: "✅" },
          { en: "Placebo", es: "Placebo", fon: "pla-SÍ-bou", emoji: "💊" },
          { en: "Epidemic", es: "Epidemia", fon: "e-pi-DÉ-mik", emoji: "🦠" },
          { en: "Immunisation", es: "Inmunización", fon: "i-miu-nai-ZÉI-shon", emoji: "💉" },
          { en: "Ethical dilemma", es: "Dilema ético", fon: "É-zi-kol dai-LÉ-ma", emoji: "⚖️" },
          { en: "Palliative", es: "Paliativo", fon: "PÁ-li-a-tiv", emoji: "🕊️" },
          { en: "Screening", es: "Cribado", fon: "SKRÍ-ning", emoji: "🔍" },
          { en: "Well-being", es: "Bienestar", fon: "UÉL-BÍ-ing", emoji: "🧘" }
        ],
        pron: [
          { en: "Efficacy", es: "Eficacia", fon: "É-fi-ka-si", tip: "Acento en 'E'. 4 sílabas.", emoji: "✅" },
          { en: "Immunisation", es: "Inmunización", fon: "i-miu-nai-ZÉI-shon", tip: "Acento en 'ZEI'.", emoji: "💉" },
          { en: "Palliative", es: "Paliativo", fon: "PÁ-li-a-tiv", tip: "Acento en 'PA'. 4 sílabas.", emoji: "🕊️" }
        ],
        grammar: {
          title: "Registro académico y nominalización",
          rule: "En textos académicos se usa voz pasiva, nominalización y conectores formales: The efficacy of the treatment was evaluated (La eficacia del tratamiento fue evaluada).",
          examples: [
            { en: "The efficacy of the vaccine was evaluated.", es: "La eficacia de la vacuna fue evaluada." },
            { en: "Screening programmes have proven effective.", es: "Los programas de cribado han demostrado ser eficaces." },
            { en: "This raises a serious ethical dilemma.", es: "Esto plantea un serio dilema ético." },
            { en: "Palliative care focuses on well-being.", es: "Los cuidados paliativos se centran en el bienestar." }
          ]
        },
        phrases: [
          { en: "The efficacy of the treatment was evaluated.", es: "La eficacia del tratamiento fue evaluada.", fon: "ze É-fi-ka-si ov ze TRÍT-ment uas i-VÁ-lu-ei-ted" },
          { en: "This raises a serious ethical dilemma.", es: "Esto plantea un serio dilema ético.", fon: "zis RÉI-siz a SÍ-ri-os É-zi-kol dai-LÉ-ma" },
          { en: "Immunisation is crucial for public health.", es: "La inmunización es crucial para la salud pública.", fon: "i-miu-nai-ZÉI-shon is KRÚ-shol for PÁ-blik jelz" },
          { en: "Screening can detect diseases early.", es: "El cribado puede detectar enfermedades a tiempo.", fon: "SKRÍ-ning can di-TÉKT di-ZÍ-ziz ÉR-li" },
          { en: "Palliative care prioritises well-being.", es: "Los cuidados paliativos priorizan el bienestar.", fon: "PÁ-li-a-tiv ker prai-Ó-ri-taiziz UÉL-BÍ-ing" }
        ],
        dialogue: {
          title: "Debate bioético",
          context: "Debates sobre un dilema ético en salud pública.",
          lines: [
            { speaker: "Expert", en: "Should vaccination be mandatory?", es: "¿Debería ser obligatoria la vacunación?" },
            { speaker: "You", choices: [
              { en: "It's an ethical dilemma. Immunisation is crucial, but the efficacy and side effects must be communicated transparently.", es: "Es un dilema ético. La inmunización es crucial, pero la eficacia y los efectos secundarios deben comunicarse con transparencia.", ok: true },
              { en: "Yes, no discussion.", es: "Sí, sin discusión.", ok: false, why: "Falta matiz para C1." },
              { en: "I don't know.", es: "No lo sé.", ok: false, why: "Se espera una postura argumentada." }
            ]},
            { speaker: "Expert", en: "What about individual rights?", es: "¿Y los derechos individuales?" },
            { speaker: "You", choices: [
              { en: "Public health must be balanced with personal autonomy. Palliative care and screening show how ethics shape medicine.", es: "La salud pública debe equilibrarse con la autonomía personal. Los cuidados paliativos y el cribado muestran cómo la ética da forma a la medicina.", ok: true },
              { en: "Rights don't matter.", es: "Los derechos no importan.", ok: false, why: "Postura extrema." },
              { en: "Anyway, goodbye.", es: "En fin, adiós.", ok: false, why: "Cortas el debate." }
            ]},
            { speaker: "Expert", en: "A nuanced position. That's exactly the debate we need.", es: "Una postura matizada. Es exactamente el debate que necesitamos." }
          ]
        },
        writing: [
          { task: "Completa: The efficacy of the vaccine ___ evaluated. (fue)", answer: ["was"], hint: "Voz pasiva en pasado..." },
          { task: "Completa: This raises a serious ethical ___. (dilema)", answer: ["dilemma"], hint: "ethical ___ ..." }
        ],
        quiz: [
          { q: "¿Qué significa 'Efficacy'?", opts: ["Eficacia", "Placebo", "Epidemia", "Bienestar"], a: 0 },
          { q: "Completa: The efficacy of the vaccine ___ evaluated.", opts: ["was", "were", "is", "be"], a: 0 },
          { q: "¿Cómo se dice 'Inmunización'?", opts: ["Immunisation", "Epidemic", "Placebo", "Screening"], a: 0 },
          { q: "Completa: This raises a serious ethical ___.", opts: ["dilemma", "epidemic", "placebo", "screening"], a: 0 },
          { q: "¿Qué significa 'Palliative'?", opts: ["Paliativo", "Eficaz", "Epidémico", "Ético"], a: 0 },
          { q: "Completa: Screening can ___ diseases early. (detectar)", opts: ["detect", "detects", "detected", "detecting"], a: 0 }
        ]
      },
      {
        id: "c1-tech",
        area: "Tecnología",
        areaEn: "Technology",
        icon: "📱",
        color: "#b197fc",
        intro: "Futuro tecnológico, ética de la IA y transformación digital.",
        vocab: [
          { en: "Autonomous", es: "Autónomo", fon: "o-TÓ-no-mos", emoji: "🤖" },
          { en: "Algorithmic bias", es: "Sesgo algorítmico", fon: "al-go-RÍZ-mik BÁI-as", emoji: "⚖️" },
          { en: "Obsolescence", es: "Obsolescencia", fon: "ob-so-LÉ-sens", emoji: "📉" },
          { en: "Interoperability", es: "Interoperabilidad", fon: "in-ter-o-pe-ra-BÍ-li-ti", emoji: "🔗" },
          { en: "Resilience", es: "Resiliencia", fon: "ri-ZÍ-li-ens", emoji: "💪" },
          { en: "Accountability", es: "Responsabilidad", fon: "a-káun-ta-BÍ-li-ti", emoji: "✅" },
          { en: "Paradigm shift", es: "Cambio de paradigma", fon: "PÁ-ra-daim shift", emoji: "🔄" },
          { en: "Governance", es: "Gobernanza", fon: "GÁ-ver-nans", emoji: "🏛️" }
        ],
        pron: [
          { en: "Autonomous", es: "Autónomo", fon: "o-TÓ-no-mos", tip: "Acento en 'TO'. 4 sílabas.", emoji: "🤖" },
          { en: "Interoperability", es: "Interoperabilidad", fon: "in-ter-o-pe-ra-BÍ-li-ti", tip: "8 sílabas. Acento en 'BI'.", emoji: "🔗" },
          { en: "Paradigm shift", es: "Cambio de paradigma", fon: "PÁ-ra-daim shift", tip: "La 'g' de 'paradigm' es muda: 'PA-ra-daim'.", emoji: "🔄" }
        ],
        grammar: {
          title: "Estructuras especulativas avanzadas",
          rule: "Para especular: It is likely/unlikely that..., There is a strong possibility that..., It could well be that... Añaden matiz y formalidad.",
          examples: [
            { en: "It is likely that autonomous systems will reshape work.", es: "Es probable que los sistemas autónomos transformen el trabajo." },
            { en: "There is a strong possibility that governance will lag.", es: "Existe una fuerte posibilidad de que la gobernanza se quede atrás." },
            { en: "It could well be that algorithmic bias persists.", es: "Bien podría ser que el sesgo algorítmico persista." },
            { en: "We are witnessing a paradigm shift.", es: "Estamos presenciando un cambio de paradigma." }
          ]
        },
        phrases: [
          { en: "It is likely that AI will reshape entire industries.", es: "Es probable que la IA transforme industrias enteras.", fon: "it is LÁIK-li zat ei-ái uil ri-SHÉIP en-TÁIR in-dus-triz" },
          { en: "Algorithmic bias remains a serious concern.", es: "El sesgo algorítmico sigue siendo una preocupación seria.", fon: "al-go-RÍZ-mik BÁI-as ri-MÉINZ a SÍ-ri-os kon-SÉRN" },
          { en: "We are witnessing a paradigm shift.", es: "Estamos presenciando un cambio de paradigma.", fon: "ui ar UÍT-ne-sing a PÁ-ra-daim shift" },
          { en: "Interoperability is essential for resilience.", es: "La interoperabilidad es esencial para la resiliencia.", fon: "in-ter-o-pe-ra-BÍ-li-ti is i-SÉN-shol for ri-ZÍ-li-ens" },
          { en: "Governance must keep pace with innovation.", es: "La gobernanza debe seguir el ritmo de la innovación.", fon: "GÁ-ver-nans mast kip peis uiz i-no-VÉI-shon" }
        ],
        dialogue: {
          title: "Conferencia sobre el futuro de la IA",
          context: "Debates sobre el impacto de la IA en una mesa redonda.",
          lines: [
            { speaker: "Moderator", en: "What's the biggest risk of AI?", es: "¿Cuál es el mayor riesgo de la IA?" },
            { speaker: "You", choices: [
              { en: "It is likely that algorithmic bias will persist. There is a strong possibility that governance lags behind innovation.", es: "Es probable que el sesgo algorítmico persista. Existe una fuerte posibilidad de que la gobernanza se quede atrás respecto a la innovación.", ok: true },
              { en: "Robots are dangerous.", es: "Los robots son peligrosos.", ok: false, why: "Demasiado simple para C1." },
              { en: "I don't know.", es: "No lo sé.", ok: false, why: "Se espera una opinión elaborada." }
            ]},
            { speaker: "Moderator", en: "And the opportunity?", es: "¿Y la oportunidad?" },
            { speaker: "You", choices: [
              { en: "We are witnessing a paradigm shift. With proper accountability and interoperability, AI could drive remarkable progress.", es: "Estamos presenciando un cambio de paradigma. Con la responsabilidad y la interoperabilidad adecuadas, la IA podría impulsar un progreso notable.", ok: true },
              { en: "There is no opportunity.", es: "No hay ninguna oportunidad.", ok: false, why: "Visión unilateral." },
              { en: "Thank you, goodbye.", es: "Gracias, adiós.", ok: false, why: "El debate continúa." }
            ]},
            { speaker: "Moderator", en: "A balanced view. Thank you.", es: "Una visión equilibrada. Gracias." }
          ]
        },
        writing: [
          { task: "Completa: It is ___ that AI will reshape work. (probable)", answer: ["likely"], hint: "It is ___ that..." },
          { task: "Completa: We are witnessing a paradigm ___. (cambio)", answer: ["shift"], hint: "paradigm ___ ..." }
        ],
        quiz: [
          { q: "¿Qué significa 'Autonomous'?", opts: ["Autónomo", "Sesgo", "Obsolescencia", "Gobernanza"], a: 0 },
          { q: "Completa: It is ___ that AI will reshape work.", opts: ["likely", "like", "liking", "liked"], a: 0 },
          { q: "¿Cómo se dice 'Cambio de paradigma'?", opts: ["Paradigm shift", "Algorithmic bias", "Governance", "Resilience"], a: 0 },
          { q: "Completa: Algorithmic ___ remains a concern. (sesgo)", opts: ["bias", "shift", "governance", "resilience"], a: 0 },
          { q: "¿Qué significa 'Interoperability'?", opts: ["Interoperabilidad", "Obsolescencia", "Autónomo", "Gobernanza"], a: 0 },
          { q: "Completa: Governance must keep ___ with innovation. (el ritmo)", opts: ["pace", "step", "speed", "time"], a: 0 }
        ]
      },
      {
        id: "c1-society",
        area: "Sociedad",
        areaEn: "Society",
        icon: "🌍",
        color: "#ffa94d",
        intro: "Análisis crítico de tendencias sociales y globalización.",
        vocab: [
          { en: "Globalisation", es: "Globalización", fon: "glou-ba-lai-ZÉI-shon", emoji: "🌐" },
          { en: "Disparity", es: "Disparidad", fon: "dis-PÁ-ri-ti", emoji: "⚖️" },
          { en: "Cohesion", es: "Cohesión", fon: "ko-JÍ-shon", emoji: "🤝" },
          { en: "Populism", es: "Populismo", fon: "PÓ-piu-li-zom", emoji: "📢" },
          { en: "Migration", es: "Migración", fon: "mai-GRÉI-shon", emoji: "🌍" },
          { en: "Welfare", es: "Bienestar social", fon: "UÉL-fer", emoji: "🏛️" },
          { en: "Sovereignty", es: "Soberanía", fon: "SÓ-ver-en-ti", emoji: "🏳️" },
          { en: "Structural inequality", es: "Desigualdad estructural", fon: "STRÁK-cher-al i-ni-KUÓ-li-ti", emoji: "📊" }
        ],
        pron: [
          { en: "Globalisation", es: "Globalización", fon: "glou-ba-lai-ZÉI-shon", tip: "Acento en 'ZEI'.", emoji: "🌐" },
          { en: "Cohesion", es: "Cohesión", fon: "ko-JÍ-shon", tip: "La 'h' suena como 'j' suave. Acento en 'JI'.", emoji: "🤝" },
          { en: "Sovereignty", es: "Soberanía", fon: "SÓ-ver-en-ti", tip: "La 'g' es muda: 'SO-ver-en-ti'.", emoji: "🏳️" }
        ],
        grammar: {
          title: "Discurso crítico y matización",
          rule: "Para analizar con matiz: It could be argued that..., One might contend that..., This is not to say that..., While X holds true, Y complicates the picture.",
          examples: [
            { en: "It could be argued that globalisation increases disparity.", es: "Se podría argumentar que la globalización aumenta la disparidad." },
            { en: "This is not to say that migration is negative.", es: "Esto no quiere decir que la migración sea negativa." },
            { en: "While welfare systems help, structural inequality persists.", es: "Aunque los sistemas de bienestar ayudan, la desigualdad estructural persiste." },
            { en: "One might contend that sovereignty is being eroded.", es: "Se podría sostener que la soberanía se está erosionando." }
          ]
        },
        phrases: [
          { en: "It could be argued that globalisation increases disparity.", es: "Se podría argumentar que la globalización aumenta la disparidad.", fon: "it cud bi ÁR-giud zat glou-ba-lai-ZÉI-shon IN-kri-siz dis-PÁ-ri-ti" },
          { en: "Structural inequality is deeply rooted.", es: "La desigualdad estructural está profundamente arraigada.", fon: "STRÁK-cher-al i-ni-KUÓ-li-ti is DÍ-pli RÚ-ted" },
          { en: "This is not to say that migration is negative.", es: "Esto no quiere decir que la migración sea negativa.", fon: "zis is not tu sei zat mai-GRÉI-shon is NÉ-ga-tiv" },
          { en: "Social cohesion requires strong welfare systems.", es: "La cohesión social requiere sistemas de bienestar sólidos.", fon: "SÓU-shol ko-JÍ-shon ri-KUÁI-ers strong UÉL-fer SÍS-tems" },
          { en: "Populism often exploits economic anxiety.", es: "El populismo a menudo explota la ansiedad económica.", fon: "PÓ-piu-li-zom Ó-fen eks-PLÓITS e-ko-NÓ-mik ang-ZÁI-e-ti" }
        ],
        dialogue: {
          title: "Mesa redonda sobre globalización",
          context: "Participas en un debate sobre los efectos de la globalización.",
          lines: [
            { speaker: "Moderator", en: "Has globalisation been positive overall?", es: "¿Ha sido positiva la globalización en general?" },
            { speaker: "You", choices: [
              { en: "It could be argued that it has lifted millions out of poverty. This is not to say that it hasn't deepened structural inequality.", es: "Se podría argumentar que ha sacado a millones de la pobreza. Esto no quiere decir que no haya profundizado la desigualdad estructural.", ok: true },
              { en: "Yes, it's all good.", es: "Sí, todo es bueno.", ok: false, why: "Falta matiz crítico para C1." },
              { en: "No, it's all bad.", es: "No, todo es malo.", ok: false, why: "Visión unilateral." }
            ]},
            { speaker: "Moderator", en: "What about social cohesion?", es: "¿Y la cohesión social?" },
            { speaker: "You", choices: [
              { en: "While welfare systems help, cohesion depends on reducing disparity. Populism often exploits economic anxiety.", es: "Aunque los sistemas de bienestar ayudan, la cohesión depende de reducir la disparidad. El populismo a menudo explota la ansiedad económica.", ok: true },
              { en: "Cohesion is not important.", es: "La cohesión no es importante.", ok: false, why: "No responde con profundidad." },
              { en: "Goodbye!", es: "¡Adiós!", ok: false, why: "Cortas el debate." }
            ]},
            { speaker: "Moderator", en: "A nuanced analysis. Thank you for your contribution.", es: "Un análisis matizado. Gracias por su contribución." }
          ]
        },
        writing: [
          { task: "Completa: It could be ___ that globalisation helps. (argumentado)", answer: ["argued"], hint: "It could be ___ that..." },
          { task: "Completa: This is ___ to say that migration is negative. (no)", answer: ["not"], hint: "This is ___ to say..." }
        ],
        quiz: [
          { q: "¿Qué significa 'Disparity'?", opts: ["Disparidad", "Cohesión", "Soberanía", "Bienestar"], a: 0 },
          { q: "Completa: It could be ___ that globalisation helps.", opts: ["argued", "argue", "arguing", "argues"], a: 0 },
          { q: "¿Cómo se dice 'Cohesión'?", opts: ["Cohesion", "Disparity", "Welfare", "Populism"], a: 0 },
          { q: "Completa: This is not to ___ that migration is negative.", opts: ["say", "said", "saying", "says"], a: 0 },
          { q: "¿Qué significa 'Structural inequality'?", opts: ["Desigualdad estructural", "Cohesión social", "Soberanía", "Migración"], a: 0 },
          { q: "Completa: Social cohesion requires strong ___ systems. (bienestar)", opts: ["welfare", "populism", "migration", "sovereignty"], a: 0 }
        ]
      }
    ]
  }
  ]
};

const PASS_SCORE = { quiz: 0.7 }; // 70% de aciertos para aprobar
