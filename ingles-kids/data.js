/* ============================================================
   ENGLISH ADVENTURE — Curso de inglés para niños (5 a 15 años)
   Estructura de datos del curso
   ------------------------------------------------------------
   5 niveles de edad: 5, 7, 9, 12, 15
   Cada nivel: 6 zonas temáticas
   Cada zona: vocabulario + pronunciación + oral/escrito + examen
   ============================================================ */

const COURSE = {
  ages: [
    /* ==================== NIVEL EDAD 5 ==================== */
    {
      id: "age5",
      age: 5,
      label: "5 años",
      title: "Primeros Pasos",
      subtitle: "Descubre palabras con imágenes y sonidos",
      color: "#ff6b9d",
      icon: "🧸",
      zones: [
        {
          id: "z-casa-5",
          name: "Casa",
          nameEn: "House",
          icon: "🏠",
          color: "#ff8fab",
          intro: "Aprende las partes de la casa y objetos de tu cuarto.",
          vocab: [
            { en: "House", es: "Casa", fon: "jaus", emoji: "🏠" },
            { en: "Door", es: "Puerta", fon: "dor", emoji: "🚪" },
            { en: "Window", es: "Ventana", fon: "uín-dou", emoji: "🪟" },
            { en: "Bed", es: "Cama", fon: "bed", emoji: "🛏️" },
            { en: "Chair", es: "Silla", fon: "cher", emoji: "🪑" },
            { en: "Table", es: "Mesa", fon: "téi-bol", emoji: "🍽️" },
            { en: "Lamp", es: "Lámpara", fon: "lamp", emoji: "💡" },
            { en: "Teddy", es: "Osito", fon: "té-di", emoji: "🧸" }
          ],
          pron: [
            { en: "Bed", es: "Cama", fon: "bed", tip: "La 'e' suena corta, como en español 'bed' pero suave.", emoji: "🛏️" },
            { en: "Door", es: "Puerta", fon: "dor", tip: "La 'oo' suena como una 'o' larga.", emoji: "🚪" },
            { en: "Chair", es: "Silla", fon: "cher", tip: "La 'ch' suena como en español 'chico'.", emoji: "🪑" }
          ],
          quiz: [
            { q: "¿Qué significa 'Bed'?", opts: ["Cama", "Mesa", "Puerta", "Silla"], a: 0 },
            { q: "¿Cómo se dice 'Ventana' en inglés?", opts: ["Door", "Lamp", "Window", "Chair"], a: 2 },
            { q: "¿Qué es 'Teddy'?", opts: ["Lámpara", "Osito", "Mesa", "Cama"], a: 1 },
            { q: "¿Cómo se dice 'Casa' en inglés?", opts: ["House", "Table", "Bed", "Door"], a: 0 },
            { q: "¿Qué significa 'Chair'?", opts: ["Puerta", "Ventana", "Silla", "Lámpara"], a: 2 }
          ],
          writing: [
            { task: "Escribe la palabra que significa 'cama' en inglés.", answer: ["bed"], hint: "Empieza con B" },
            { task: "Escribe la palabra que significa 'puerta' en inglés.", answer: ["door"], hint: "Tiene 4 letras" }
          ]
        },
        {
          id: "z-escuela-5",
          name: "Escuela",
          nameEn: "School",
          icon: "🏫",
          color: "#7cc6fe",
          intro: "Colores y objetos de la escuela.",
          vocab: [
            { en: "School", es: "Escuela", fon: "skul", emoji: "🏫" },
            { en: "Book", es: "Libro", fon: "buk", emoji: "📕" },
            { en: "Pencil", es: "Lápiz", fon: "pén-sil", emoji: "✏️" },
            { en: "Red", es: "Rojo", fon: "red", emoji: "🔴" },
            { en: "Blue", es: "Azul", fon: "blu", emoji: "🔵" },
            { en: "Green", es: "Verde", fon: "grin", emoji: "🟢" },
            { en: "Yellow", es: "Amarillo", fon: "ié-lou", emoji: "🟡" },
            { en: "Bag", es: "Mochila", fon: "bag", emoji: "🎒" }
          ],
          pron: [
            { en: "School", es: "Escuela", fon: "skul", tip: "La 'ch' aquí suena como 'k'.", emoji: "🏫" },
            { en: "Book", es: "Libro", fon: "buk", tip: "La 'oo' suena como 'u'.", emoji: "📕" },
            { en: "Yellow", es: "Amarillo", fon: "ié-lou", tip: "La 'y' suena como 'i'.", emoji: "🟡" }
          ],
          quiz: [
            { q: "¿Qué significa 'Red'?", opts: ["Azul", "Rojo", "Verde", "Amarillo"], a: 1 },
            { q: "¿Cómo se dice 'Libro' en inglés?", opts: ["Book", "Bag", "Pencil", "School"], a: 0 },
            { q: "¿Qué color es 'Blue'?", opts: ["Rojo", "Amarillo", "Azul", "Verde"], a: 2 },
            { q: "¿Cómo se dice 'Lápiz'?", opts: ["Book", "Pencil", "Bag", "Red"], a: 1 },
            { q: "¿Qué significa 'Bag'?", opts: ["Mochila", "Libro", "Escuela", "Verde"], a: 0 }
          ],
          writing: [
            { task: "Escribe 'libro' en inglés.", answer: ["book"], hint: "Empieza con B" },
            { task: "Escribe 'rojo' en inglés.", answer: ["red"], hint: "Solo 3 letras" }
          ]
        },
        {
          id: "z-desayuno-5",
          name: "Desayuno",
          nameEn: "Breakfast",
          icon: "🥞",
          color: "#ffd166",
          intro: "Comidas y bebidas del desayuno.",
          vocab: [
            { en: "Milk", es: "Leche", fon: "milk", emoji: "🥛" },
            { en: "Bread", es: "Pan", fon: "bred", emoji: "🍞" },
            { en: "Egg", es: "Huevo", fon: "eg", emoji: "🥚" },
            { en: "Apple", es: "Manzana", fon: "á-pol", emoji: "🍎" },
            { en: "Juice", es: "Jugo", fon: "yus", emoji: "🧃" },
            { en: "Water", es: "Agua", fon: "uó-ter", emoji: "💧" },
            { en: "Banana", es: "Plátano", fon: "ba-ná-na", emoji: "🍌" },
            { en: "Cheese", es: "Queso", fon: "chis", emoji: "🧀" }
          ],
          pron: [
            { en: "Milk", es: "Leche", fon: "milk", tip: "La 'i' suena corta y clara.", emoji: "🥛" },
            { en: "Water", es: "Agua", fon: "uó-ter", tip: "La 'w' suena como 'u' rápida.", emoji: "💧" },
            { en: "Juice", es: "Jugo", fon: "yus", tip: "La 'j' suena como 'y' suave.", emoji: "🧃" }
          ],
          quiz: [
            { q: "¿Qué significa 'Milk'?", opts: ["Pan", "Leche", "Agua", "Queso"], a: 1 },
            { q: "¿Cómo se dice 'Manzana'?", opts: ["Egg", "Bread", "Apple", "Banana"], a: 2 },
            { q: "¿Qué es 'Juice'?", opts: ["Jugo", "Leche", "Huevo", "Agua"], a: 0 },
            { q: "¿Cómo se dice 'Queso'?", opts: ["Bread", "Cheese", "Milk", "Egg"], a: 1 },
            { q: "¿Qué significa 'Water'?", opts: ["Jugo", "Agua", "Pan", "Plátano"], a: 1 }
          ],
          writing: [
            { task: "Escribe 'leche' en inglés.", answer: ["milk"], hint: "Empieza con M" },
            { task: "Escribe 'manzana' en inglés.", answer: ["apple"], hint: "Empieza con A" }
          ]
        },
        {
          id: "z-juegos-5",
          name: "Juegos",
          nameEn: "Games",
          icon: "🎮",
          color: "#b892ff",
          intro: "Juguetes y juegos divertidos.",
          vocab: [
            { en: "Ball", es: "Pelota", fon: "bol", emoji: "⚽" },
            { en: "Doll", es: "Muñeca", fon: "dol", emoji: "🪆" },
            { en: "Car", es: "Carro", fon: "car", emoji: "🚗" },
            { en: "Game", es: "Juego", fon: "gueim", emoji: "🎮" },
            { en: "Play", es: "Jugar", fon: "plei", emoji: "🪁" },
            { en: "Kite", es: "Cometa", fon: "káit", emoji: "🪁" },
            { en: "Bike", es: "Bicicleta", fon: "báik", emoji: "🚲" },
            { en: "Drum", es: "Tambor", fon: "dram", emoji: "🥁" }
          ],
          pron: [
            { en: "Ball", es: "Pelota", fon: "bol", tip: "La 'a' suena como 'o' larga.", emoji: "⚽" },
            { en: "Game", es: "Juego", fon: "gueim", tip: "La 'a' suena como 'ei'.", emoji: "🎮" },
            { en: "Bike", es: "Bicicleta", fon: "báik", tip: "La 'i' suena como 'ai'.", emoji: "🚲" }
          ],
          quiz: [
            { q: "¿Qué significa 'Ball'?", opts: ["Pelota", "Juego", "Cometa", "Tambor"], a: 0 },
            { q: "¿Cómo se dice 'Jugar'?", opts: ["Game", "Play", "Ball", "Bike"], a: 1 },
            { q: "¿Qué es 'Bike'?", opts: ["Carro", "Tambor", "Bicicleta", "Muñeca"], a: 2 },
            { q: "¿Cómo se dice 'Juego'?", opts: ["Game", "Doll", "Kite", "Car"], a: 0 },
            { q: "¿Qué significa 'Drum'?", opts: ["Pelota", "Tambor", "Muñeca", "Cometa"], a: 1 }
          ],
          writing: [
            { task: "Escribe 'pelota' en inglés.", answer: ["ball"], hint: "Empieza con B" },
            { task: "Escribe 'juego' en inglés.", answer: ["game"], hint: "Empieza con G" }
          ]
        },
        {
          id: "z-tienda-5",
          name: "Tienda",
          nameEn: "Shop",
          icon: "🛒",
          color: "#8ce99a",
          intro: "Números y cosas que compramos.",
          vocab: [
            { en: "One", es: "Uno", fon: "uan", emoji: "1️⃣" },
            { en: "Two", es: "Dos", fon: "tu", emoji: "2️⃣" },
            { en: "Three", es: "Tres", fon: "zri", emoji: "3️⃣" },
            { en: "Four", es: "Cuatro", fon: "for", emoji: "4️⃣" },
            { en: "Five", es: "Cinco", fon: "fáiv", emoji: "5️⃣" },
            { en: "Candy", es: "Dulce", fon: "kán-di", emoji: "🍬" },
            { en: "Money", es: "Dinero", fon: "má-ni", emoji: "💰" },
            { en: "Bag", es: "Bolsa", fon: "bag", emoji: "🛍️" }
          ],
          pron: [
            { en: "Three", es: "Tres", fon: "zri", tip: "Pon la lengua entre los dientes para la 'th'.", emoji: "3️⃣" },
            { en: "Five", es: "Cinco", fon: "fáiv", tip: "La 'i' suena como 'ai'.", emoji: "5️⃣" },
            { en: "Money", es: "Dinero", fon: "má-ni", tip: "La 'o' suena como 'a'.", emoji: "💰" }
          ],
          quiz: [
            { q: "¿Qué significa 'Three'?", opts: ["Uno", "Dos", "Tres", "Cuatro"], a: 2 },
            { q: "¿Cómo se dice 'Cinco'?", opts: ["Four", "Five", "Two", "One"], a: 1 },
            { q: "¿Qué es 'Candy'?", opts: ["Dinero", "Dulce", "Bolsa", "Uno"], a: 1 },
            { q: "¿Cómo se dice 'Dinero'?", opts: ["Money", "Candy", "Bag", "Four"], a: 0 },
            { q: "¿Qué significa 'Two'?", opts: ["Tres", "Uno", "Dos", "Cuatro"], a: 2 }
          ],
          writing: [
            { task: "Escribe el número 'tres' en inglés.", answer: ["three"], hint: "Empieza con T" },
            { task: "Escribe 'dinero' en inglés.", answer: ["money"], hint: "Empieza con M" }
          ]
        },
        {
          id: "z-parque-5",
          name: "Parque",
          nameEn: "Park",
          icon: "🌳",
          color: "#69db7c",
          intro: "Animales que ves en el parque.",
          vocab: [
            { en: "Dog", es: "Perro", fon: "dog", emoji: "🐶" },
            { en: "Cat", es: "Gato", fon: "cat", emoji: "🐱" },
            { en: "Bird", es: "Pájaro", fon: "berd", emoji: "🐦" },
            { en: "Tree", es: "Árbol", fon: "tri", emoji: "🌳" },
            { en: "Flower", es: "Flor", fon: "fláu-er", emoji: "🌸" },
            { en: "Sun", es: "Sol", fon: "san", emoji: "☀️" },
            { en: "Duck", es: "Pato", fon: "dak", emoji: "🦆" },
            { en: "Bee", es: "Abeja", fon: "bi", emoji: "🐝" }
          ],
          pron: [
            { en: "Dog", es: "Perro", fon: "dog", tip: "La 'o' suena larga.", emoji: "🐶" },
            { en: "Bird", es: "Pájaro", fon: "berd", tip: "La 'ir' suena como 'er'.", emoji: "🐦" },
            { en: "Tree", es: "Árbol", fon: "tri", tip: "La 'ee' suena como 'i' larga.", emoji: "🌳" }
          ],
          quiz: [
            { q: "¿Qué significa 'Dog'?", opts: ["Gato", "Perro", "Pájaro", "Pato"], a: 1 },
            { q: "¿Cómo se dice 'Gato'?", opts: ["Dog", "Cat", "Bird", "Duck"], a: 1 },
            { q: "¿Qué es 'Tree'?", opts: ["Flor", "Sol", "Árbol", "Abeja"], a: 2 },
            { q: "¿Cómo se dice 'Sol'?", opts: ["Sun", "Flower", "Bee", "Bird"], a: 0 },
            { q: "¿Qué significa 'Duck'?", opts: ["Pato", "Perro", "Gato", "Pájaro"], a: 0 }
          ],
          writing: [
            { task: "Escribe 'perro' en inglés.", answer: ["dog"], hint: "Empieza con D" },
            { task: "Escribe 'árbol' en inglés.", answer: ["tree"], hint: "Empieza con T" }
          ]
        }
      ]
    },

    /* ==================== NIVEL EDAD 7 ==================== */
    {
      id: "age7",
      age: 7,
      label: "7 años",
      title: "Explorador",
      subtitle: "Frases cortas y primeras oraciones",
      color: "#4dabf7",
      icon: "🔍",
      zones: [
        {
          id: "z-casa-7",
          name: "Casa",
          nameEn: "House",
          icon: "🏠",
          color: "#ff8fab",
          intro: "Habitaciones de la casa y acciones.",
          vocab: [
            { en: "Kitchen", es: "Cocina", fon: "kí-chin", emoji: "🍳" },
            { en: "Bedroom", es: "Dormitorio", fon: "béd-rum", emoji: "🛏️" },
            { en: "Bathroom", es: "Baño", fon: "báz-rum", emoji: "🚿" },
            { en: "Living room", es: "Sala", fon: "lí-ving rum", emoji: "🛋️" },
            { en: "Garden", es: "Jardín", fon: "gár-den", emoji: "🌷" },
            { en: "Stairs", es: "Escaleras", fon: "sterz", emoji: "🪜" },
            { en: "Roof", es: "Techo", fon: "ruf", emoji: "🏠" },
            { en: "Floor", es: "Piso", fon: "flor", emoji: "🧹" }
          ],
          pron: [
            { en: "Kitchen", es: "Cocina", fon: "kí-chin", tip: "La 'tch' suena como 'ch'.", emoji: "🍳" },
            { en: "Bathroom", es: "Baño", fon: "báz-rum", tip: "La 'th' suena como 'z' con lengua entre dientes.", emoji: "🚿" },
            { en: "Stairs", es: "Escaleras", fon: "sterz", tip: "La 'ai' suena como 'e' larga.", emoji: "🪜" }
          ],
          quiz: [
            { q: "¿Dónde cocinamos? En la...", opts: ["Bedroom", "Kitchen", "Bathroom", "Garden"], a: 1 },
            { q: "¿Cómo se dice 'Dormitorio'?", opts: ["Bathroom", "Kitchen", "Bedroom", "Roof"], a: 2 },
            { q: "¿Qué es 'Garden'?", opts: ["Jardín", "Baño", "Piso", "Techo"], a: 0 },
            { q: "¿Dónde nos bañamos? En el...", opts: ["Kitchen", "Bathroom", "Living room", "Garden"], a: 1 },
            { q: "¿Qué significa 'Stairs'?", opts: ["Piso", "Techo", "Escaleras", "Sala"], a: 2 }
          ],
          writing: [
            { task: "Escribe 'cocina' en inglés.", answer: ["kitchen"], hint: "Empieza con K" },
            { task: "Escribe 'jardín' en inglés.", answer: ["garden"], hint: "Empieza con G" }
          ]
        },
        {
          id: "z-escuela-7",
          name: "Escuela",
          nameEn: "School",
          icon: "🏫",
          color: "#7cc6fe",
          intro: "Útiles escolares y la clase.",
          vocab: [
            { en: "Teacher", es: "Maestro/a", fon: "tí-cher", emoji: "👩‍🏫" },
            { en: "Student", es: "Estudiante", fon: "stú-dent", emoji: "🧑‍🎓" },
            { en: "Classroom", es: "Salón de clase", fon: "klás-rum", emoji: "🏫" },
            { en: "Notebook", es: "Cuaderno", fon: "nóut-buk", emoji: "📓" },
            { en: "Eraser", es: "Borrador", fon: "i-réi-ser", emoji: "🧽" },
            { en: "Ruler", es: "Regla", fon: "rú-ler", emoji: "📏" },
            { en: "Desk", es: "Escritorio", fon: "desk", emoji: "🪑" },
            { en: "Board", es: "Pizarra", fon: "bord", emoji: "📋" }
          ],
          pron: [
            { en: "Teacher", es: "Maestro", fon: "tí-cher", tip: "La 'ea' suena como 'i'.", emoji: "👩‍🏫" },
            { en: "Student", es: "Estudiante", fon: "stú-dent", tip: "La 'u' suena como 'u' larga.", emoji: "🧑‍🎓" },
            { en: "Ruler", es: "Regla", fon: "rú-ler", tip: "La 'u' suena como 'u' y la 'r' final suave.", emoji: "📏" }
          ],
          quiz: [
            { q: "¿Quién enseña en la escuela?", opts: ["Student", "Teacher", "Desk", "Board"], a: 1 },
            { q: "¿Cómo se dice 'Cuaderno'?", opts: ["Notebook", "Ruler", "Eraser", "Desk"], a: 0 },
            { q: "¿Qué es 'Ruler'?", opts: ["Borrador", "Regla", "Pizarra", "Escritorio"], a: 1 },
            { q: "¿Dónde escribimos? En el...", opts: ["Board", "Eraser", "Student", "Classroom"], a: 0 },
            { q: "¿Qué significa 'Eraser'?", opts: ["Cuaderno", "Regla", "Borrador", "Pizarra"], a: 2 }
          ],
          writing: [
            { task: "Escribe 'maestro' en inglés.", answer: ["teacher"], hint: "Empieza con T" },
            { task: "Escribe 'regla' en inglés.", answer: ["ruler"], hint: "Empieza con R" }
          ]
        },
        {
          id: "z-desayuno-7",
          name: "Desayuno",
          nameEn: "Breakfast",
          icon: "🥞",
          color: "#ffd166",
          intro: "Comidas del día y sabores.",
          vocab: [
            { en: "Breakfast", es: "Desayuno", fon: "brék-fast", emoji: "🥞" },
            { en: "Lunch", es: "Almuerzo", fon: "lanch", emoji: "🍱" },
            { en: "Dinner", es: "Cena", fon: "dí-ner", emoji: "🍽️" },
            { en: "Cereal", es: "Cereal", fon: "sí-ri-al", emoji: "🥣" },
            { en: "Toast", es: "Tostada", fon: "toust", emoji: "🍞" },
            { en: "Butter", es: "Mantequilla", fon: "bá-ter", emoji: "🧈" },
            { en: "Jam", es: "Mermelada", fon: "yam", emoji: "🍓" },
            { en: "Coffee", es: "Café", fon: "kó-fi", emoji: "☕" }
          ],
          pron: [
            { en: "Breakfast", es: "Desayuno", fon: "brék-fast", tip: "La 'ea' suena como 'e'.", emoji: "🥞" },
            { en: "Lunch", es: "Almuerzo", fon: "lanch", tip: "La 'u' suena como 'a'.", emoji: "🍱" },
            { en: "Jam", es: "Mermelada", fon: "yam", tip: "La 'j' suena como 'y' suave.", emoji: "🍓" }
          ],
          quiz: [
            { q: "¿Cuál es la primera comida del día?", opts: ["Dinner", "Lunch", "Breakfast", "Toast"], a: 2 },
            { q: "¿Cómo se dice 'Cena'?", opts: ["Lunch", "Dinner", "Breakfast", "Cereal"], a: 1 },
            { q: "¿Qué es 'Butter'?", opts: ["Mantequilla", "Mermelada", "Café", "Tostada"], a: 0 },
            { q: "¿Qué comemos con leche por la mañana?", opts: ["Jam", "Cereal", "Coffee", "Butter"], a: 1 },
            { q: "¿Qué significa 'Toast'?", opts: ["Tostada", "Cereal", "Cena", "Almuerzo"], a: 0 }
          ],
          writing: [
            { task: "Escribe 'desayuno' en inglés.", answer: ["breakfast"], hint: "Empieza con B" },
            { task: "Escribe 'cena' en inglés.", answer: ["dinner"], hint: "Empieza con D" }
          ]
        },
        {
          id: "z-juegos-7",
          name: "Juegos",
          nameEn: "Games",
          icon: "🎮",
          color: "#b892ff",
          intro: "Deportes y acciones de juego.",
          vocab: [
            { en: "Run", es: "Correr", fon: "ran", emoji: "🏃" },
            { en: "Jump", es: "Saltar", fon: "yamp", emoji: "🤸" },
            { en: "Swim", es: "Nadar", fon: "suim", emoji: "🏊" },
            { en: "Soccer", es: "Fútbol", fon: "só-ker", emoji: "⚽" },
            { en: "Basketball", es: "Baloncesto", fon: "bás-ket-bol", emoji: "🏀" },
            { en: "Hide", es: "Esconderse", fon: "jáid", emoji: "🙈" },
            { en: "Win", es: "Ganar", fon: "uin", emoji: "🏆" },
            { en: "Team", es: "Equipo", fon: "tim", emoji: "👥" }
          ],
          pron: [
            { en: "Run", es: "Correr", fon: "ran", tip: "La 'u' suena como 'a' corta.", emoji: "🏃" },
            { en: "Jump", es: "Saltar", fon: "yamp", tip: "La 'j' suena como 'y' fuerte.", emoji: "🤸" },
            { en: "Swim", es: "Nadar", fon: "suim", tip: "La 'sw' suena como 'su'.", emoji: "🏊" }
          ],
          quiz: [
            { q: "¿Qué significa 'Run'?", opts: ["Saltar", "Correr", "Nadar", "Ganar"], a: 1 },
            { q: "¿Cómo se dice 'Saltar'?", opts: ["Run", "Swim", "Jump", "Win"], a: 2 },
            { q: "¿Qué deporte usa un balón redondo y los pies?", opts: ["Basketball", "Soccer", "Swim", "Team"], a: 1 },
            { q: "¿Qué significa 'Win'?", opts: ["Perder", "Ganar", "Correr", "Equipo"], a: 1 },
            { q: "¿Cómo se dice 'Nadar'?", opts: ["Swim", "Run", "Jump", "Hide"], a: 0 }
          ],
          writing: [
            { task: "Escribe 'correr' en inglés.", answer: ["run"], hint: "Empieza con R" },
            { task: "Escribe 'saltar' en inglés.", answer: ["jump"], hint: "Empieza con J" }
          ]
        },
        {
          id: "z-tienda-7",
          name: "Tienda",
          nameEn: "Shop",
          icon: "🛒",
          color: "#8ce99a",
          intro: "Números hasta 20 y precios.",
          vocab: [
            { en: "Six", es: "Seis", fon: "siks", emoji: "6️⃣" },
            { en: "Seven", es: "Siete", fon: "sé-ven", emoji: "7️⃣" },
            { en: "Eight", es: "Ocho", fon: "eit", emoji: "8️⃣" },
            { en: "Nine", es: "Nueve", fon: "náin", emoji: "9️⃣" },
            { en: "Ten", es: "Diez", fon: "ten", emoji: "🔟" },
            { en: "Price", es: "Precio", fon: "práis", emoji: "🏷️" },
            { en: "Cheap", es: "Barato", fon: "chip", emoji: "🪙" },
            { en: "Expensive", es: "Caro", fon: "eks-pén-siv", emoji: "💎" }
          ],
          pron: [
            { en: "Eight", es: "Ocho", fon: "eit", tip: "Suena como 'eit', casi sin 'j'.", emoji: "8️⃣" },
            { en: "Price", es: "Precio", fon: "práis", tip: "La 'i' suena como 'ai'.", emoji: "🏷️" },
            { en: "Cheap", es: "Barato", fon: "chip", tip: "La 'ea' suena como 'i' larga.", emoji: "🪙" }
          ],
          quiz: [
            { q: "¿Qué número es 'Seven'?", opts: ["6", "7", "8", "9"], a: 1 },
            { q: "¿Cómo se dice 'Diez'?", opts: ["Nine", "Ten", "Eight", "Six"], a: 1 },
            { q: "¿Qué significa 'Cheap'?", opts: ["Caro", "Barato", "Precio", "Ocho"], a: 1 },
            { q: "¿Qué número es 'Nine'?", opts: ["7", "8", "9", "10"], a: 2 },
            { q: "¿Qué significa 'Expensive'?", opts: ["Barato", "Precio", "Caro", "Siete"], a: 2 }
          ],
          writing: [
            { task: "Escribe 'siete' en inglés.", answer: ["seven"], hint: "Empieza con S" },
            { task: "Escribe 'diez' en inglés.", answer: ["ten"], hint: "Solo 3 letras" }
          ]
        },
        {
          id: "z-parque-7",
          name: "Parque",
          nameEn: "Park",
          icon: "🌳",
          color: "#69db7c",
          intro: "El clima y la naturaleza.",
          vocab: [
            { en: "Rain", es: "Lluvia", fon: "rein", emoji: "🌧️" },
            { en: "Cloud", es: "Nube", fon: "klaud", emoji: "☁️" },
            { en: "Wind", es: "Viento", fon: "uind", emoji: "💨" },
            { en: "Sky", es: "Cielo", fon: "skái", emoji: "🌌" },
            { en: "Grass", es: "Césped", fon: "gras", emoji: "🌱" },
            { en: "Rock", es: "Roca", fon: "rok", emoji: "🪨" },
            { en: "Lake", es: "Lago", fon: "leik", emoji: "🏞️" },
            { en: "Snow", es: "Nieve", fon: "snou", emoji: "❄️" }
          ],
          pron: [
            { en: "Rain", es: "Lluvia", fon: "rein", tip: "La 'ai' suena como 'ei'.", emoji: "🌧️" },
            { en: "Cloud", es: "Nube", fon: "klaud", tip: "La 'ou' suena como 'au'.", emoji: "☁️" },
            { en: "Snow", es: "Nieve", fon: "snou", tip: "La 'ow' suena como 'ou'.", emoji: "❄️" }
          ],
          quiz: [
            { q: "¿Qué significa 'Rain'?", opts: ["Nieve", "Lluvia", "Viento", "Nube"], a: 1 },
            { q: "¿Cómo se dice 'Nube'?", opts: ["Cloud", "Sky", "Rain", "Wind"], a: 0 },
            { q: "¿Qué es 'Snow'?", opts: ["Lluvia", "Nieve", "Lago", "Roca"], a: 1 },
            { q: "¿Qué significa 'Sky'?", opts: ["Cielo", "Césped", "Viento", "Roca"], a: 0 },
            { q: "¿Cómo se dice 'Lago'?", opts: ["Lake", "Rock", "Grass", "Snow"], a: 0 }
          ],
          writing: [
            { task: "Escribe 'lluvia' en inglés.", answer: ["rain"], hint: "Empieza con R" },
            { task: "Escribe 'nieve' en inglés.", answer: ["snow"], hint: "Empieza con S" }
          ]
        }
      ]
    },

    /* ==================== NIVEL EDAD 9 ==================== */
    {
      id: "age9",
      age: 9,
      label: "9 años",
      title: "Aventurero",
      subtitle: "Oraciones completas y conversación",
      color: "#51cf66",
      icon: "🗺️",
      zones: [
        {
          id: "z-casa-9",
          name: "Casa",
          nameEn: "House",
          icon: "🏠",
          color: "#ff8fab",
          intro: "Tareas del hogar y descripciones.",
          vocab: [
            { en: "Clean", es: "Limpiar", fon: "clin", emoji: "🧹" },
            { en: "Wash", es: "Lavar", fon: "uosh", emoji: "🧼" },
            { en: "Cook", es: "Cocinar", fon: "kuk", emoji: "👨‍🍳" },
            { en: "Tidy", es: "Ordenar", fon: "tái-di", emoji: "📦" },
            { en: "Sweep", es: "Barrer", fon: "suip", emoji: "🧹" },
            { en: "Iron", es: "Planchar", fon: "ái-orn", emoji: "👕" },
            { en: "Water", es: "Regar", fon: "uó-ter", emoji: "💦" },
            { en: "Repair", es: "Reparar", fon: "ri-pér", emoji: "🔧" }
          ],
          pron: [
            { en: "Clean", es: "Limpiar", fon: "clin", tip: "La 'ea' suena como 'i' larga.", emoji: "🧹" },
            { en: "Cook", es: "Cocinar", fon: "kuk", tip: "La 'oo' suena como 'u'.", emoji: "👨‍🍳" },
            { en: "Wash", es: "Lavar", fon: "uosh", tip: "La 'a' suena como 'o' y la 'sh' como 'sh'.", emoji: "🧼" }
          ],
          quiz: [
            { q: "¿Qué significa 'Clean'?", opts: ["Cocinar", "Limpiar", "Lavar", "Ordenar"], a: 1 },
            { q: "¿Cómo se dice 'Cocinar'?", opts: ["Cook", "Wash", "Sweep", "Iron"], a: 0 },
            { q: "¿Qué hacemos con la ropa arrugada?", opts: ["Wash", "Iron", "Sweep", "Repair"], a: 1 },
            { q: "¿Qué significa 'Tidy'?", opts: ["Ordenar", "Barrer", "Regar", "Reparar"], a: 0 },
            { q: "¿Cómo se dice 'Lavar'?", opts: ["Clean", "Wash", "Cook", "Water"], a: 1 }
          ],
          writing: [
            { task: "Completa: I ___ my room every day. (limpiar)", answer: ["clean"], hint: "Empieza con C" },
            { task: "Escribe 'cocinar' en inglés.", answer: ["cook"], hint: "Empieza con C" }
          ]
        },
        {
          id: "z-escuela-9",
          name: "Escuela",
          nameEn: "School",
          icon: "🏫",
          color: "#7cc6fe",
          intro: "Asignaturas y rutina escolar.",
          vocab: [
            { en: "Math", es: "Matemáticas", fon: "maz", emoji: "🔢" },
            { en: "Science", es: "Ciencias", fon: "sái-ens", emoji: "🔬" },
            { en: "History", es: "Historia", fon: "jís-to-ri", emoji: "📜" },
            { en: "Art", es: "Arte", fon: "art", emoji: "🎨" },
            { en: "Music", es: "Música", fon: "miú-sik", emoji: "🎵" },
            { en: "Homework", es: "Tarea", fon: "jóm-uerk", emoji: "📝" },
            { en: "Exam", es: "Examen", fon: "eg-zam", emoji: "📄" },
            { en: "Break", es: "Recreo", fon: "breik", emoji: "⏸️" }
          ],
          pron: [
            { en: "Math", es: "Matemáticas", fon: "maz", tip: "La 'th' final suena como 'z' suave.", emoji: "🔢" },
            { en: "Science", es: "Ciencias", fon: "sái-ens", tip: "La 'sc' suena como 's'.", emoji: "🔬" },
            { en: "Homework", es: "Tarea", fon: "jóm-uerk", tip: "La 'h' suena como 'j' suave.", emoji: "📝" }
          ],
          quiz: [
            { q: "¿Qué asignatura estudia los números?", opts: ["Art", "Math", "Music", "History"], a: 1 },
            { q: "¿Cómo se dice 'Ciencias'?", opts: ["Science", "History", "Art", "Math"], a: 0 },
            { q: "¿Qué significa 'Homework'?", opts: ["Examen", "Recreo", "Tarea", "Música"], a: 2 },
            { q: "¿Qué clase pinta y dibuja?", opts: ["Math", "Art", "Science", "History"], a: 1 },
            { q: "¿Qué significa 'Break'?", opts: ["Examen", "Tarea", "Recreo", "Música"], a: 2 }
          ],
          writing: [
            { task: "Escribe 'tarea' (de la escuela) en inglés.", answer: ["homework"], hint: "Empieza con H" },
            { task: "Escribe 'ciencias' en inglés.", answer: ["science"], hint: "Empieza con S" }
          ]
        },
        {
          id: "z-desayuno-9",
          name: "Desayuno",
          nameEn: "Breakfast",
          icon: "🥞",
          color: "#ffd166",
          intro: "Pedir comida y expresar gustos.",
          vocab: [
            { en: "Hungry", es: "Hambriento", fon: "ján-gri", emoji: "😋" },
            { en: "Thirsty", es: "Sediento", fon: "zér-sti", emoji: "🥤" },
            { en: "Delicious", es: "Delicioso", fon: "di-lí-shos", emoji: "😍" },
            { en: "Pancake", es: "Panqueque", fon: "pán-keik", emoji: "🥞" },
            { en: "Fruit", es: "Fruta", fon: "frut", emoji: "🍇" },
            { en: "Sugar", es: "Azúcar", fon: "shú-gar", emoji: "🍬" },
            { en: "Salt", es: "Sal", fon: "solt", emoji: "🧂" },
            { en: "Plate", es: "Plato", fon: "pleit", emoji: "🍽️" }
          ],
          pron: [
            { en: "Hungry", es: "Hambriento", fon: "ján-gri", tip: "La 'h' suena como 'j' suave.", emoji: "😋" },
            { en: "Delicious", es: "Delicioso", fon: "di-lí-shos", tip: "La 'cious' suena como 'shos'.", emoji: "😍" },
            { en: "Sugar", es: "Azúcar", fon: "shú-gar", tip: "La 's' suena como 'sh'.", emoji: "🍬" }
          ],
          quiz: [
            { q: "¿Qué significa 'Hungry'?", opts: ["Sediento", "Hambriento", "Delicioso", "Fruta"], a: 1 },
            { q: "¿Cómo se dice 'Delicioso'?", opts: ["Delicious", "Hungry", "Thirsty", "Sugar"], a: 0 },
            { q: "¿Qué significa 'Thirsty'?", opts: ["Hambriento", "Sediento", "Sal", "Plato"], a: 1 },
            { q: "¿Qué es 'Fruit'?", opts: ["Fruta", "Azúcar", "Sal", "Plato"], a: 0 },
            { q: "¿Cómo se dice 'Azúcar'?", opts: ["Salt", "Sugar", "Plate", "Fruit"], a: 1 }
          ],
          writing: [
            { task: "Completa: I am ___. I want to eat. (hambriento)", answer: ["hungry"], hint: "Empieza con H" },
            { task: "Escribe 'delicioso' en inglés.", answer: ["delicious"], hint: "Empieza con D" }
          ]
        },
        {
          id: "z-juegos-9",
          name: "Juegos",
          nameEn: "Games",
          icon: "🎮",
          color: "#b892ff",
          intro: "Reglas de juegos y emociones.",
          vocab: [
            { en: "Rule", es: "Regla", fon: "rul", emoji: "📏" },
            { en: "Turn", es: "Turno", fon: "tern", emoji: "🔄" },
            { en: "Score", es: "Puntaje", fon: "skor", emoji: "🎯" },
            { en: "Lose", es: "Perder", fon: "luz", emoji: "😞" },
            { en: "Happy", es: "Feliz", fon: "já-pi", emoji: "😄" },
            { en: "Excited", es: "Emocionado", fon: "ek-sái-ted", emoji: "🤩" },
            { en: "Practice", es: "Practicar", fon: "prák-tis", emoji: "🔁" },
            { en: "Cheat", es: "Hacer trampa", fon: "chit", emoji: "🙅" }
          ],
          pron: [
            { en: "Rule", es: "Regla", fon: "rul", tip: "La 'u' suena como 'u' larga.", emoji: "📏" },
            { en: "Score", es: "Puntaje", fon: "skor", tip: "La 'ore' suena como 'or'.", emoji: "🎯" },
            { en: "Happy", es: "Feliz", fon: "já-pi", tip: "La 'h' suena como 'j' suave.", emoji: "😄" }
          ],
          quiz: [
            { q: "¿Qué significa 'Rule'?", opts: ["Turno", "Regla", "Puntaje", "Perder"], a: 1 },
            { q: "¿Cómo se dice 'Puntaje'?", opts: ["Score", "Turn", "Rule", "Lose"], a: 0 },
            { q: "¿Qué significa 'Excited'?", opts: ["Feliz", "Emocionado", "Perder", "Practicar"], a: 1 },
            { q: "¿Qué es 'Lose'?", opts: ["Ganar", "Perder", "Turno", "Regla"], a: 1 },
            { q: "¿Cómo se dice 'Feliz'?", opts: ["Happy", "Excited", "Score", "Rule"], a: 0 }
          ],
          writing: [
            { task: "Escribe 'regla' (de un juego) en inglés.", answer: ["rule"], hint: "Empieza con R" },
            { task: "Escribe 'feliz' en inglés.", answer: ["happy"], hint: "Empieza con H" }
          ]
        },
        {
          id: "z-tienda-9",
          name: "Tienda",
          nameEn: "Shop",
          icon: "🛒",
          color: "#8ce99a",
          intro: "Comprar y pedir ayuda.",
          vocab: [
            { en: "Buy", es: "Comprar", fon: "bái", emoji: "🛍️" },
            { en: "Sell", es: "Vender", fon: "sel", emoji: "💱" },
            { en: "Pay", es: "Pagar", fon: "pei", emoji: "💳" },
            { en: "Change", es: "Cambio", fon: "cheiny", emoji: "🪙" },
            { en: "Cash", es: "Efectivo", fon: "cash", emoji: "💵" },
            { en: "Card", es: "Tarjeta", fon: "card", emoji: "💳" },
            { en: "Receipt", es: "Recibo", fon: "ri-sit", emoji: "🧾" },
            { en: "Shop assistant", es: "Dependiente", fon: "shop a-sís-tant", emoji: "🧑‍💼" }
          ],
          pron: [
            { en: "Buy", es: "Comprar", fon: "bái", tip: "La 'uy' suena como 'ai'.", emoji: "🛍️" },
            { en: "Pay", es: "Pagar", fon: "pei", tip: "La 'ay' suena como 'ei'.", emoji: "💳" },
            { en: "Receipt", es: "Recibo", fon: "ri-sit", tip: "La 'p' no se pronuncia.", emoji: "🧾" }
          ],
          quiz: [
            { q: "¿Qué significa 'Buy'?", opts: ["Vender", "Comprar", "Pagar", "Cambio"], a: 1 },
            { q: "¿Cómo se dice 'Pagar'?", opts: ["Pay", "Buy", "Sell", "Cash"], a: 0 },
            { q: "¿Qué es 'Receipt'?", opts: ["Recibo", "Tarjeta", "Efectivo", "Cambio"], a: 0 },
            { q: "¿Qué significa 'Sell'?", opts: ["Comprar", "Vender", "Pagar", "Recibo"], a: 1 },
            { q: "¿Cómo se dice 'Efectivo'?", opts: ["Card", "Cash", "Change", "Pay"], a: 1 }
          ],
          writing: [
            { task: "Escribe 'comprar' en inglés.", answer: ["buy"], hint: "Empieza con B" },
            { task: "Escribe 'pagar' en inglés.", answer: ["pay"], hint: "Empieza con P" }
          ]
        },
        {
          id: "z-parque-9",
          name: "Parque",
          nameEn: "Park",
          icon: "🌳",
          color: "#69db7c",
          intro: "Direcciones y lugares del barrio.",
          vocab: [
            { en: "Left", es: "Izquierda", fon: "left", emoji: "⬅️" },
            { en: "Right", es: "Derecha", fon: "ráit", emoji: "➡️" },
            { en: "Straight", es: "Recto", fon: "streit", emoji: "⬆️" },
            { en: "Corner", es: "Esquina", fon: "kór-ner", emoji: "📐" },
            { en: "Bridge", es: "Puente", fon: "brij", emoji: "🌉" },
            { en: "Street", es: "Calle", fon: "strit", emoji: "🛣️" },
            { en: "Near", es: "Cerca", fon: "nir", emoji: "📍" },
            { en: "Far", es: "Lejos", fon: "far", emoji: "🛤️" }
          ],
          pron: [
            { en: "Right", es: "Derecha", fon: "ráit", tip: "La 'igh' suena como 'ai'.", emoji: "➡️" },
            { en: "Straight", es: "Recto", fon: "streit", tip: "La 'aigh' suena como 'ei'.", emoji: "⬆️" },
            { en: "Street", es: "Calle", fon: "strit", tip: "La 'ee' suena como 'i' larga.", emoji: "🛣️" }
          ],
          quiz: [
            { q: "¿Qué significa 'Left'?", opts: ["Derecha", "Izquierda", "Recto", "Cerca"], a: 1 },
            { q: "¿Cómo se dice 'Derecha'?", opts: ["Left", "Right", "Straight", "Far"], a: 1 },
            { q: "¿Qué es 'Corner'?", opts: ["Esquina", "Puente", "Calle", "Lejos"], a: 0 },
            { q: "¿Qué significa 'Near'?", opts: ["Lejos", "Cerca", "Recto", "Puente"], a: 1 },
            { q: "¿Cómo se dice 'Calle'?", opts: ["Street", "Bridge", "Corner", "Left"], a: 0 }
          ],
          writing: [
            { task: "Escribe 'izquierda' en inglés.", answer: ["left"], hint: "Empieza con L" },
            { task: "Escribe 'derecha' en inglés.", answer: ["right"], hint: "Empieza con R" }
          ]
        }
      ]
    },

    /* ==================== NIVEL EDAD 12 ==================== */
    {
      id: "age12",
      age: 12,
      label: "12 años",
      title: "Comunicador",
      subtitle: "Tiempos verbales y opiniones",
      color: "#ffa94d",
      icon: "💬",
      zones: [
        {
          id: "z-casa-12",
          name: "Casa",
          nameEn: "House",
          icon: "🏠",
          color: "#ff8fab",
          intro: "Describir tu casa y responsabilidades.",
          vocab: [
            { en: "Responsibility", es: "Responsabilidad", fon: "ri-spon-si-bí-li-ti", emoji: "✅" },
            { en: "Chore", es: "Quehacer", fon: "chor", emoji: "🧺" },
            { en: "Neighbor", es: "Vecino", fon: "néi-bor", emoji: "👋" },
            { en: "Furniture", es: "Muebles", fon: "fér-ni-cher", emoji: "🛋️" },
            { en: "Comfortable", es: "Cómodo", fon: "kóm-for-ta-bol", emoji: "😌" },
            { en: "Upstairs", es: "Arriba", fon: "ap-stérz", emoji: "⬆️" },
            { en: "Downstairs", es: "Abajo", fon: "daun-stérz", emoji: "⬇️" },
            { en: "Rent", es: "Alquiler", fon: "rent", emoji: "🏘️" }
          ],
          pron: [
            { en: "Responsibility", es: "Responsabilidad", fon: "ri-spon-si-bí-li-ti", tip: "Acento en 'bi'. Termina en 'ti' suave.", emoji: "✅" },
            { en: "Neighbor", es: "Vecino", fon: "néi-bor", tip: "La 'gh' no se pronuncia.", emoji: "👋" },
            { en: "Comfortable", es: "Cómodo", fon: "kóm-for-ta-bol", tip: "Se dice con 3 sílabas rápidas: KOMF-ta-bol.", emoji: "😌" }
          ],
          quiz: [
            { q: "¿Qué significa 'Chore'?", opts: ["Vecino", "Quehacer", "Muebles", "Alquiler"], a: 1 },
            { q: "¿Cómo se dice 'Vecino'?", opts: ["Neighbor", "Furniture", "Rent", "Chore"], a: 0 },
            { q: "¿Qué significa 'Upstairs'?", opts: ["Abajo", "Arriba", "Cómodo", "Muebles"], a: 1 },
            { q: "¿Qué es 'Responsibility'?", opts: ["Responsabilidad", "Alquiler", "Quehacer", "Vecino"], a: 0 },
            { q: "¿Cómo se dice 'Cómodo'?", opts: ["Comfortable", "Upstairs", "Furniture", "Rent"], a: 0 }
          ],
          writing: [
            { task: "Completa: My bedroom is very ___. (cómodo)", answer: ["comfortable"], hint: "Empieza con C" },
            { task: "Escribe 'vecino' en inglés.", answer: ["neighbor", "neighbour"], hint: "Empieza con N" }
          ]
        },
        {
          id: "z-escuela-12",
          name: "Escuela",
          nameEn: "School",
          icon: "🏫",
          color: "#7cc6fe",
          intro: "Hablar del colegio y proyectos.",
          vocab: [
            { en: "Project", es: "Proyecto", fon: "pró-yekt", emoji: "📊" },
            { en: "Presentation", es: "Presentación", fon: "pre-sen-téi-shon", emoji: "🎤" },
            { en: "Grade", es: "Nota", fon: "greid", emoji: "🅰️" },
            { en: "Schedule", es: "Horario", fon: "ské-yul", emoji: "📅" },
            { en: "Library", es: "Biblioteca", fon: "lái-bre-ri", emoji: "📚" },
            { en: "Laboratory", es: "Laboratorio", fon: "la-bó-ra-to-ri", emoji: "🧪" },
            { en: "Classmate", es: "Compañero", fon: "klás-meit", emoji: "👥" },
            { en: "Principal", es: "Director", fon: "prín-si-pol", emoji: "👔" }
          ],
          pron: [
            { en: "Project", es: "Proyecto", fon: "pró-yekt", tip: "Como sustantivo el acento va en 'pro'.", emoji: "📊" },
            { en: "Schedule", es: "Horario", fon: "ské-yul", tip: "La 'ch' suena como 'k'.", emoji: "📅" },
            { en: "Grade", es: "Nota", fon: "greid", tip: "La 'a' suena como 'ei'.", emoji: "🅰️" }
          ],
          quiz: [
            { q: "¿Qué significa 'Project'?", opts: ["Nota", "Proyecto", "Horario", "Biblioteca"], a: 1 },
            { q: "¿Cómo se dice 'Biblioteca'?", opts: ["Library", "Laboratory", "Schedule", "Grade"], a: 0 },
            { q: "¿Qué es 'Grade'?", opts: ["Nota", "Horario", "Director", "Compañero"], a: 0 },
            { q: "¿Qué significa 'Presentation'?", opts: ["Proyecto", "Presentación", "Biblioteca", "Nota"], a: 1 },
            { q: "¿Cómo se dice 'Compañero'?", opts: ["Classmate", "Principal", "Library", "Schedule"], a: 0 }
          ],
          writing: [
            { task: "Escribe 'horario' en inglés.", answer: ["schedule"], hint: "Empieza con S" },
            { task: "Escribe 'compañero de clase' en inglés.", answer: ["classmate"], hint: "Empieza con C" }
          ]
        },
        {
          id: "z-desayuno-12",
          name: "Desayuno",
          nameEn: "Breakfast",
          icon: "🥞",
          color: "#ffd166",
          intro: "Comer sano y dar opiniones.",
          vocab: [
            { en: "Healthy", es: "Saludable", fon: "jél-zi", emoji: "🥗" },
            { en: "Unhealthy", es: "No saludable", fon: "an-jél-zi", emoji: "🍔" },
            { en: "Vegetable", es: "Verdura", fon: "véch-ta-bol", emoji: "🥦" },
            { en: "Protein", es: "Proteína", fon: "pró-tin", emoji: "🍗" },
            { en: "Recipe", es: "Receta", fon: "ré-si-pi", emoji: "📖" },
            { en: "Diet", es: "Dieta", fon: "dái-et", emoji: "⚖️" },
            { en: "Taste", es: "Sabor", fon: "teist", emoji: "👅" },
            { en: "Prefer", es: "Preferir", fon: "pri-fér", emoji: "❤️" }
          ],
          pron: [
            { en: "Healthy", es: "Saludable", fon: "jél-zi", tip: "La 'h' suena como 'j' suave y 'th' como 'z'.", emoji: "🥗" },
            { en: "Vegetable", es: "Verdura", fon: "véch-ta-bol", tip: "Se dice 'VECH-ta-bol', no 've-ge-ta-ble'.", emoji: "🥦" },
            { en: "Recipe", es: "Receta", fon: "ré-si-pi", tip: "Termina en 'pi', no en 'pe'.", emoji: "📖" }
          ],
          quiz: [
            { q: "¿Qué significa 'Healthy'?", opts: ["No saludable", "Saludable", "Verdura", "Sabor"], a: 1 },
            { q: "¿Cómo se dice 'Verdura'?", opts: ["Vegetable", "Protein", "Recipe", "Diet"], a: 0 },
            { q: "¿Qué es 'Recipe'?", opts: ["Receta", "Dieta", "Sabor", "Proteína"], a: 0 },
            { q: "¿Qué significa 'Prefer'?", opts: ["Preferir", "Sabor", "Dieta", "Receta"], a: 0 },
            { q: "¿Cómo se dice 'No saludable'?", opts: ["Healthy", "Unhealthy", "Taste", "Diet"], a: 1 }
          ],
          writing: [
            { task: "Escribe 'saludable' en inglés.", answer: ["healthy"], hint: "Empieza con H" },
            { task: "Escribe 'receta' en inglés.", answer: ["recipe"], hint: "Empieza con R" }
          ]
        },
        {
          id: "z-juegos-12",
          name: "Juegos",
          nameEn: "Games",
          icon: "🎮",
          color: "#b892ff",
          intro: "Hablar de deportes y trabajo en equipo.",
          vocab: [
            { en: "Compete", es: "Competir", fon: "kom-pít", emoji: "🏅" },
            { en: "Opponent", es: "Oponente", fon: "o-pó-nent", emoji: "🆚" },
            { en: "Strategy", es: "Estrategia", fon: "strá-te-yi", emoji: "♟️" },
            { en: "Exercise", es: "Ejercicio", fon: "ék-ser-sáis", emoji: "💪" },
            { en: "Champion", es: "Campeón", fon: "chám-pi-on", emoji: "🏆" },
            { en: "Referee", es: "Árbitro", fon: "re-fe-rí", emoji: "🟨" },
            { en: "Teamwork", es: "Trabajo en equipo", fon: "tím-uerk", emoji: "🤝" },
            { en: "Fair play", es: "Juego limpio", fon: "fer plei", emoji: "🤜🤛" }
          ],
          pron: [
            { en: "Compete", es: "Competir", fon: "kom-pít", tip: "Acento al final, 'pít'.", emoji: "🏅" },
            { en: "Strategy", es: "Estrategia", fon: "strá-te-yi", tip: "La 'gy' suena como 'yi'.", emoji: "♟️" },
            { en: "Exercise", es: "Ejercicio", fon: "ék-ser-sáis", tip: "La 'i' final suena como 'ai'.", emoji: "💪" }
          ],
          quiz: [
            { q: "¿Qué significa 'Compete'?", opts: ["Ganar", "Competir", "Perder", "Ejercicio"], a: 1 },
            { q: "¿Cómo se dice 'Estrategia'?", opts: ["Strategy", "Champion", "Referee", "Teamwork"], a: 0 },
            { q: "¿Qué es 'Champion'?", opts: ["Campeón", "Árbitro", "Oponente", "Ejercicio"], a: 0 },
            { q: "¿Qué significa 'Teamwork'?", opts: ["Campeón", "Trabajo en equipo", "Estrategia", "Árbitro"], a: 1 },
            { q: "¿Cómo se dice 'Árbitro'?", opts: ["Referee", "Opponent", "Champion", "Compete"], a: 0 }
          ],
          writing: [
            { task: "Escribe 'estrategia' en inglés.", answer: ["strategy"], hint: "Empieza con S" },
            { task: "Escribe 'ejercicio' en inglés.", answer: ["exercise"], hint: "Empieza con E" }
          ]
        },
        {
          id: "z-tienda-12",
          name: "Tienda",
          nameEn: "Shop",
          icon: "🛒",
          color: "#8ce99a",
          intro: "Comprar con descuentos y reclamar.",
          vocab: [
            { en: "Discount", es: "Descuento", fon: "dís-kaunt", emoji: "🏷️" },
            { en: "Sale", es: "Rebaja", fon: "seil", emoji: "🛍️" },
            { en: "Brand", es: "Marca", fon: "brand", emoji: "🔖" },
            { en: "Quality", es: "Calidad", fon: "kuó-li-ti", emoji: "⭐" },
            { en: "Refund", es: "Reembolso", fon: "ri-fand", emoji: "💸" },
            { en: "Exchange", es: "Cambiar", fon: "eks-chéiny", emoji: "🔄" },
            { en: "Customer", es: "Cliente", fon: "kás-to-mer", emoji: "🧑" },
            { en: "Warranty", es: "Garantía", fon: "uó-ran-ti", emoji: "📜" }
          ],
          pron: [
            { en: "Discount", es: "Descuento", fon: "dís-kaunt", tip: "Acento en 'dís'.", emoji: "🏷️" },
            { en: "Quality", es: "Calidad", fon: "kuó-li-ti", tip: "La 'qua' suena como 'kuo'.", emoji: "⭐" },
            { en: "Refund", es: "Reembolso", fon: "ri-fand", tip: "La 'u' suena como 'a' corta.", emoji: "💸" }
          ],
          quiz: [
            { q: "¿Qué significa 'Discount'?", opts: ["Rebaja", "Descuento", "Marca", "Calidad"], a: 1 },
            { q: "¿Cómo se dice 'Calidad'?", opts: ["Quality", "Brand", "Refund", "Sale"], a: 0 },
            { q: "¿Qué es 'Refund'?", opts: ["Reembolso", "Descuento", "Cliente", "Garantía"], a: 0 },
            { q: "¿Qué significa 'Customer'?", opts: ["Cliente", "Marca", "Calidad", "Cambiar"], a: 0 },
            { q: "¿Cómo se dice 'Garantía'?", opts: ["Warranty", "Refund", "Sale", "Brand"], a: 0 }
          ],
          writing: [
            { task: "Escribe 'descuento' en inglés.", answer: ["discount"], hint: "Empieza con D" },
            { task: "Escribe 'calidad' en inglés.", answer: ["quality"], hint: "Empieza con Q" }
          ]
        },
        {
          id: "z-parque-12",
          name: "Parque",
          nameEn: "Park",
          icon: "🌳",
          color: "#69db7c",
          intro: "El medio ambiente y la ciudad.",
          vocab: [
            { en: "Environment", es: "Medio ambiente", fon: "en-vái-ron-ment", emoji: "🌍" },
            { en: "Pollution", es: "Contaminación", fon: "po-lú-shon", emoji: "🏭" },
            { en: "Recycle", es: "Reciclar", fon: "ri-sái-kol", emoji: "♻️" },
            { en: "Nature", es: "Naturaleza", fon: "néi-cher", emoji: "🌿" },
            { en: "Litter", es: "Basura", fon: "lí-ter", emoji: "🗑️" },
            { en: "Protect", es: "Proteger", fon: "pro-tékt", emoji: "🛡️" },
            { en: "Forest", es: "Bosque", fon: "fó-rest", emoji: "🌲" },
            { en: "Wildlife", es: "Vida silvestre", fon: "uáild-laif", emoji: "🦌" }
          ],
          pron: [
            { en: "Environment", es: "Medio ambiente", fon: "en-vái-ron-ment", tip: "Acento en 'vái'.", emoji: "🌍" },
            { en: "Recycle", es: "Reciclar", fon: "ri-sái-kol", tip: "Acento en 'sái'.", emoji: "♻️" },
            { en: "Nature", es: "Naturaleza", fon: "néi-cher", tip: "La 'ture' suena como 'cher'.", emoji: "🌿" }
          ],
          quiz: [
            { q: "¿Qué significa 'Pollution'?", opts: ["Naturaleza", "Contaminación", "Reciclar", "Bosque"], a: 1 },
            { q: "¿Cómo se dice 'Reciclar'?", opts: ["Recycle", "Protect", "Nature", "Litter"], a: 0 },
            { q: "¿Qué es 'Forest'?", opts: ["Bosque", "Basura", "Medio ambiente", "Vida silvestre"], a: 0 },
            { q: "¿Qué significa 'Protect'?", opts: ["Proteger", "Reciclar", "Contaminación", "Naturaleza"], a: 0 },
            { q: "¿Cómo se dice 'Vida silvestre'?", opts: ["Wildlife", "Forest", "Litter", "Nature"], a: 0 }
          ],
          writing: [
            { task: "Escribe 'reciclar' en inglés.", answer: ["recycle"], hint: "Empieza con R" },
            { task: "Escribe 'proteger' en inglés.", answer: ["protect"], hint: "Empieza con P" }
          ]
        }
      ]
    },

    /* ==================== NIVEL EDAD 15 ==================== */
    {
      id: "age15",
      age: 15,
      label: "15 años",
      title: "Embajador",
      subtitle: "Conversación avanzada y debate",
      color: "#845ef7",
      icon: "🎓",
      zones: [
        {
          id: "z-casa-15",
          name: "Casa",
          nameEn: "House",
          icon: "🏠",
          color: "#ff8fab",
          intro: "Independencia y vida en familia.",
          vocab: [
            { en: "Independence", es: "Independencia", fon: "in-di-pén-dens", emoji: "🕊️" },
            { en: "Allowance", es: "Mesada", fon: "a-láu-ans", emoji: "💰" },
            { en: "Boundary", es: "Límite", fon: "báun-da-ri", emoji: "🚧" },
            { en: "Trust", es: "Confianza", fon: "trast", emoji: "🤝" },
            { en: "Privacy", es: "Privacidad", fon: "prái-va-si", emoji: "🔒" },
            { en: "Support", es: "Apoyo", fon: "so-pórt", emoji: "🫂" },
            { en: "Argument", es: "Discusión", fon: "ár-gu-ment", emoji: "💬" },
            { en: "Agreement", es: "Acuerdo", fon: "a-grí-ment", emoji: "📝" }
          ],
          pron: [
            { en: "Independence", es: "Independencia", fon: "in-di-pén-dens", tip: "Acento en 'pén'.", emoji: "🕊️" },
            { en: "Allowance", es: "Mesada", fon: "a-láu-ans", tip: "Acento en 'láu'.", emoji: "💰" },
            { en: "Privacy", es: "Privacidad", fon: "prái-va-si", tip: "Acento en 'prái'.", emoji: "🔒" }
          ],
          quiz: [
            { q: "¿Qué significa 'Allowance'?", opts: ["Apoyo", "Mesada", "Límite", "Confianza"], a: 1 },
            { q: "¿Cómo se dice 'Privacidad'?", opts: ["Privacy", "Trust", "Support", "Boundary"], a: 0 },
            { q: "¿Qué es 'Boundary'?", opts: ["Límite", "Acuerdo", "Discusión", "Mesada"], a: 0 },
            { q: "¿Qué significa 'Trust'?", opts: ["Confianza", "Apoyo", "Independencia", "Límite"], a: 0 },
            { q: "¿Cómo se dice 'Acuerdo'?", opts: ["Agreement", "Argument", "Support", "Trust"], a: 0 }
          ],
          writing: [
            { task: "Escribe 'confianza' en inglés.", answer: ["trust"], hint: "Empieza con T" },
            { task: "Escribe 'apoyo' en inglés.", answer: ["support"], hint: "Empieza con S" }
          ]
        },
        {
          id: "z-escuela-15",
          name: "Escuela",
          nameEn: "School",
          icon: "🏫",
          color: "#7cc6fe",
          intro: "Estudios, futuro y carrera.",
          vocab: [
            { en: "Career", es: "Carrera", fon: "ka-rír", emoji: "🎓" },
            { en: "University", es: "Universidad", fon: "yu-ni-vér-si-ti", emoji: "🏛️" },
            { en: "Scholarship", es: "Beca", fon: "skó-lar-ship", emoji: "🎖️" },
            { en: "Degree", es: "Título", fon: "di-grí", emoji: "📜" },
            { en: "Research", es: "Investigación", fon: "ri-sérch", emoji: "🔍" },
            { en: "Debate", es: "Debate", fon: "di-béit", emoji: "🗣️" },
            { en: "Achievement", es: "Logro", fon: "a-chív-ment", emoji: "🏅" },
            { en: "Goal", es: "Meta", fon: "goul", emoji: "🎯" }
          ],
          pron: [
            { en: "Career", es: "Carrera", fon: "ka-rír", tip: "Acento al final, 'rír'.", emoji: "🎓" },
            { en: "Scholarship", es: "Beca", fon: "skó-lar-ship", tip: "La 'ch' suena como 'k'.", emoji: "🎖️" },
            { en: "Achievement", es: "Logro", fon: "a-chív-ment", tip: "La 'ieve' suena como 'iv'.", emoji: "🏅" }
          ],
          quiz: [
            { q: "¿Qué significa 'Scholarship'?", opts: ["Título", "Beca", "Carrera", "Meta"], a: 1 },
            { q: "¿Cómo se dice 'Universidad'?", opts: ["University", "Career", "Degree", "Research"], a: 0 },
            { q: "¿Qué es 'Achievement'?", opts: ["Logro", "Meta", "Debate", "Beca"], a: 0 },
            { q: "¿Qué significa 'Research'?", opts: ["Investigación", "Debate", "Carrera", "Título"], a: 0 },
            { q: "¿Cómo se dice 'Meta'?", opts: ["Goal", "Degree", "Career", "Debate"], a: 0 }
          ],
          writing: [
            { task: "Escribe 'beca' en inglés.", answer: ["scholarship"], hint: "Empieza con S" },
            { task: "Escribe 'meta' u 'objetivo' en inglés.", answer: ["goal"], hint: "Empieza con G" }
          ]
        },
        {
          id: "z-desayuno-15",
          name: "Desayuno",
          nameEn: "Breakfast",
          icon: "🥞",
          color: "#ffd166",
          intro: "Nutrición, hábitos y estilo de vida.",
          vocab: [
            { en: "Nutrition", es: "Nutrición", fon: "nu-trí-shon", emoji: "🍎" },
            { en: "Calorie", es: "Caloría", fon: "ká-lo-ri", emoji: "🔥" },
            { en: "Balanced", es: "Equilibrado", fon: "bá-lanst", emoji: "⚖️" },
            { en: "Organic", es: "Orgánico", fon: "or-gá-nik", emoji: "🌱" },
            { en: "Processed", es: "Procesado", fon: "pró-sest", emoji: "🏭" },
            { en: "Habit", es: "Hábito", fon: "já-bit", emoji: "🔁" },
            { en: "Energy", es: "Energía", fon: "é-ner-yi", emoji: "⚡" },
            { en: "Lifestyle", es: "Estilo de vida", fon: "láif-stail", emoji: "🏃" }
          ],
          pron: [
            { en: "Nutrition", es: "Nutrición", fon: "nu-trí-shon", tip: "Acento en 'trí'.", emoji: "🍎" },
            { en: "Balanced", es: "Equilibrado", fon: "bá-lanst", tip: "La 'ced' final suena como 'st'.", emoji: "⚖️" },
            { en: "Lifestyle", es: "Estilo de vida", fon: "láif-stail", tip: "Compuesta de 'life' + 'style'.", emoji: "🏃" }
          ],
          quiz: [
            { q: "¿Qué significa 'Nutrition'?", opts: ["Energía", "Nutrición", "Hábito", "Caloría"], a: 1 },
            { q: "¿Cómo se dice 'Equilibrado'?", opts: ["Balanced", "Organic", "Processed", "Habit"], a: 0 },
            { q: "¿Qué es 'Habit'?", opts: ["Hábito", "Energía", "Estilo de vida", "Caloría"], a: 0 },
            { q: "¿Qué significa 'Processed'?", opts: ["Orgánico", "Procesado", "Equilibrado", "Nutrición"], a: 1 },
            { q: "¿Cómo se dice 'Estilo de vida'?", opts: ["Lifestyle", "Habit", "Energy", "Organic"], a: 0 }
          ],
          writing: [
            { task: "Escribe 'hábito' en inglés.", answer: ["habit"], hint: "Empieza con H" },
            { task: "Escribe 'equilibrado' en inglés.", answer: ["balanced"], hint: "Empieza con B" }
          ]
        },
        {
          id: "z-juegos-15",
          name: "Juegos",
          nameEn: "Games",
          icon: "🎮",
          color: "#b892ff",
          intro: "Videojuegos, tecnología y deporte.",
          vocab: [
            { en: "Achievement", es: "Logro", fon: "a-chív-ment", emoji: "🏆" },
            { en: "Challenge", es: "Desafío", fon: "chá-leny", emoji: "🔥" },
            { en: "Level up", es: "Subir de nivel", fon: "lé-vel ap", emoji: "⬆️" },
            { en: "Online", es: "En línea", fon: "on-láin", emoji: "🌐" },
            { en: "Console", es: "Consola", fon: "kón-sol", emoji: "🕹️" },
            { en: "Controller", es: "Control", fon: "kon-tró-ler", emoji: "🎮" },
            { en: "Fairness", es: "Justicia", fon: "fér-nes", emoji: "⚖️" },
            { en: "Skill", es: "Habilidad", fon: "skil", emoji: "💡" }
          ],
          pron: [
            { en: "Challenge", es: "Desafío", fon: "chá-leny", tip: "La 'll' suena como 'l' y la 'enge' como 'ny' suave.", emoji: "🔥" },
            { en: "Console", es: "Consola", fon: "kón-sol", tip: "Acento en 'kón'.", emoji: "🕹️" },
            { en: "Skill", es: "Habilidad", fon: "skil", tip: "La 'i' suena corta.", emoji: "💡" }
          ],
          quiz: [
            { q: "¿Qué significa 'Challenge'?", opts: ["Logro", "Desafío", "Habilidad", "Consola"], a: 1 },
            { q: "¿Cómo se dice 'En línea'?", opts: ["Online", "Console", "Skill", "Controller"], a: 0 },
            { q: "¿Qué es 'Controller'?", opts: ["Control", "Consola", "Desafío", "Justicia"], a: 0 },
            { q: "¿Qué significa 'Skill'?", opts: ["Habilidad", "Logro", "Desafío", "Consola"], a: 0 },
            { q: "¿Cómo se dice 'Subir de nivel'?", opts: ["Level up", "Online", "Challenge", "Skill"], a: 0 }
          ],
          writing: [
            { task: "Escribe 'desafío' en inglés.", answer: ["challenge"], hint: "Empieza con C" },
            { task: "Escribe 'habilidad' en inglés.", answer: ["skill"], hint: "Empieza con S" }
          ]
        },
        {
          id: "z-tienda-15",
          name: "Tienda",
          nameEn: "Shop",
          icon: "🛒",
          color: "#8ce99a",
          intro: "Economía, consumo y negociación.",
          vocab: [
            { en: "Budget", es: "Presupuesto", fon: "bá-yet", emoji: "📊" },
            { en: "Income", es: "Ingreso", fon: "ín-kom", emoji: "💵" },
            { en: "Expense", es: "Gasto", fon: "eks-péns", emoji: "💸" },
            { en: "Save", es: "Ahorrar", fon: "seiv", emoji: "🏦" },
            { en: "Invest", es: "Invertir", fon: "in-vést", emoji: "📈" },
            { en: "Tax", es: "Impuesto", fon: "taks", emoji: "🧾" },
            { en: "Bargain", es: "Ganga", fon: "bár-guin", emoji: "🤝" },
            { en: "Value", es: "Valor", fon: "vá-lyu", emoji: "💎" }
          ],
          pron: [
            { en: "Budget", es: "Presupuesto", fon: "bá-yet", tip: "La 'dg' suena como 'y' suave.", emoji: "📊" },
            { en: "Income", es: "Ingreso", fon: "ín-kom", tip: "Acento en 'ín'.", emoji: "💵" },
            { en: "Value", es: "Valor", fon: "vá-lyu", tip: "La 'u' final suena como 'yu'.", emoji: "💎" }
          ],
          quiz: [
            { q: "¿Qué significa 'Budget'?", opts: ["Gasto", "Presupuesto", "Ingreso", "Valor"], a: 1 },
            { q: "¿Cómo se dice 'Ahorrar'?", opts: ["Save", "Invest", "Tax", "Value"], a: 0 },
            { q: "¿Qué es 'Income'?", opts: ["Ingreso", "Gasto", "Impuesto", "Ganga"], a: 0 },
            { q: "¿Qué significa 'Invest'?", opts: ["Invertir", "Ahorrar", "Gasto", "Valor"], a: 0 },
            { q: "¿Cómo se dice 'Impuesto'?", opts: ["Tax", "Income", "Budget", "Bargain"], a: 0 }
          ],
          writing: [
            { task: "Escribe 'presupuesto' en inglés.", answer: ["budget"], hint: "Empieza con B" },
            { task: "Escribe 'ahorrar' en inglés.", answer: ["save"], hint: "Empieza con S" }
          ]
        },
        {
          id: "z-parque-15",
          name: "Parque",
          nameEn: "Park",
          icon: "🌳",
          color: "#69db7c",
          intro: "Sociedad, ciudadanía y cambio climático.",
          vocab: [
            { en: "Sustainability", es: "Sostenibilidad", fon: "sa-stéi-na-bí-li-ti", emoji: "♻️" },
            { en: "Community", es: "Comunidad", fon: "ko-miú-ni-ti", emoji: "👥" },
            { en: "Volunteer", es: "Voluntario", fon: "vo-lan-tír", emoji: "🙋" },
            { en: "Climate", es: "Clima", fon: "klái-mit", emoji: "🌡️" },
            { en: "Renewable", es: "Renovable", fon: "ri-nú-a-bol", emoji: "🌞" },
            { en: "Citizen", es: "Ciudadano", fon: "sí-ti-sen", emoji: "🧑‍⚖️" },
            { en: "Awareness", es: "Conciencia", fon: "a-uér-nes", emoji: "💡" },
            { en: "Impact", es: "Impacto", fon: "ím-pakt", emoji: "🌍" }
          ],
          pron: [
            { en: "Sustainability", es: "Sostenibilidad", fon: "sa-stéi-na-bí-li-ti", tip: "Acento en 'téi' y en 'bí'.", emoji: "♻️" },
            { en: "Volunteer", es: "Voluntario", fon: "vo-lan-tír", tip: "Acento al final, 'tír'.", emoji: "🙋" },
            { en: "Climate", es: "Clima", fon: "klái-mit", tip: "Acento en 'klái'.", emoji: "🌡️" }
          ],
          quiz: [
            { q: "¿Qué significa 'Sustainability'?", opts: ["Comunidad", "Sostenibilidad", "Clima", "Impacto"], a: 1 },
            { q: "¿Cómo se dice 'Voluntario'?", opts: ["Volunteer", "Citizen", "Community", "Climate"], a: 0 },
            { q: "¿Qué es 'Climate'?", opts: ["Clima", "Conciencia", "Impacto", "Renovable"], a: 0 },
            { q: "¿Qué significa 'Renewable'?", opts: ["Renovable", "Sostenibilidad", "Comunidad", "Impacto"], a: 0 },
            { q: "¿Cómo se dice 'Conciencia'?", opts: ["Awareness", "Impact", "Citizen", "Volunteer"], a: 0 }
          ],
          writing: [
            { task: "Escribe 'comunidad' en inglés.", answer: ["community"], hint: "Empieza con C" },
            { task: "Escribe 'clima' en inglés.", answer: ["climate"], hint: "Empieza con C" }
          ]
        }
      ]
    }
  ]
};

/* Niveles de exigencia por sub-etapa del examen */
const PASS_SCORE = { quiz: 4, writing: 2 }; // 4/5 aciertos y 2/2 escrituras
