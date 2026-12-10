/* ╔══════════════════════════════════════════════════════════════════════════╗
   ║  CONFIG  ·  AQUÍ EDITAS TODO LO PERSONAL DE LA WEB                        ║
   ║  El resto de archivos solo leen de este objeto: no hace falta tocarlos.   ║
   ╠══════════════════════════════════════════════════════════════════════════╣
   ║  ÍNDICE                                                                   ║
   ║   0. Fotos (cómo ponerlas)        6. Rasca y gana                         ║
   ║   1. Datos de la pareja           7. Secreto (contraseña y carta)         ║
   ║   2. Recuerdos (línea temporal)   8. Nota del día                         ║
   ║   3. Quiz de la relación          9. Nosotros en números                  ║
   ║   4. Juego de la canasta         10. Álbum de fotos                       ║
   ║   5. Parejas (juego de memoria)  11. Sorpresa final                       ║
   ╠══════════════════════════════════════════════════════════════════════════╣
   ║  REGLAS RÁPIDAS                                                           ║
   ║   · Los textos van entre comillas "así".  Cuidado con borrar comas o      ║
   ║     comillas: si la web se queda en blanco, suele ser una coma de más/menos.
   ║   · Para un salto de línea dentro de un texto escribe \n                  ║
   ║   · Los emojis se pueden usar tal cual: 💙 ❤️ ✨                          ║
   ║   · Todo lo marcado con  ✏️ EDITA  es lo que seguro querrás cambiar.      ║
   ║   · Alternativa sin tocar código: abre editor.html (ver EDITAR.md).       ║
   ╚══════════════════════════════════════════════════════════════════════════╝ */


/* ══════════════ 0. FOTOS · cómo ponerlas ══════════════════════════════════
   1) Copia tus fotos a la carpeta  assets/fotos/   (nombres sin espacios, tildes
      ni mayúsculas: recuerdo1.jpg, valencia.jpg, secreta.jpg …)
   2) Redúcelas antes (≈ 800-1000 px de ancho, menos de 300 KB cada una).
   3) En cada campo "foto" de abajo cambia la dirección de internet por la ruta:
          foto: "assets/fotos/recuerdo1.jpg",
   Las direcciones de Unsplash que ves ahora son fotos de RELLENO.
   Si una ruta está mal escrita saldrá un corazón en su lugar (no se rompe nada).
   ═══════════════════════════════════════════════════════════════════════════ */

const CONFIG = {

  /* ══════════════ 1. DATOS DE LA PAREJA ═════════════════════════════════════ */
  pareja: {
    nombreElla: "Zayra",                    // ✏️ EDITA · su nombre (sale en el sobre y arriba)
    fotoPortada: "assets/fotos/bus.jpg",   // ✏️ EDITA · foto redonda de la portada ("" = sin foto)
    nombreEl: "Raúl",                    // ✏️ EDITA · tu nombre: firma de la carta secreta
    fechaInicio: "2023-12-10T00:00:00",     // ✏️ EDITA · día que empezasteis (10 de diciembre de 2023). Formato AAAA-MM-DDT00:00:00
    telefonoWhatsapp: "34608832550",        // ✏️ EDITA · tu móvil con prefijo de país y SIN "+" (34 = España)
    tituloHeader: "¡Felices 3 años, mi amor! ❤️",   // título grande de la portada
    fraseHeader: "3 años creando los recuerdos más bonitos del mundo a tu lado 💙✨",  // frase bajo el título
    fraseContador: "Y cada segundo a tu lado es mi favorito ✨"                        // frase bajo el contador
  },


  /* ══════════════ 2. RECUERDOS · línea temporal de polaroids ════════════════
     Añade un recuerdo copiando uno entero (de { a },) y cambiando el "id" a un número nuevo.
     Cada recuerdo puede estar:
       · LIBRE ........ bloqueado: false
       · CON PREGUNTA . bloqueado: true  + preguntaDesbloqueo + respuestaCorrecta
                        (respuestaCorrecta puede ser un texto o una lista: ["valencia", "valéncia"])
       · CON FECHA .... bloqueado: true  + desbloqueoFecha: "AAAA-MM-DDT00:00:00"
                        (no se abre hasta ese día)
     ═══════════════════════════════════════════════════════════════════════════ */
  recuerdosTimeline: [
    {
      "id": 1,
      "fecha": "",
      "titulo": "Tenerte en mi galería 📸",
      "ubicacion": "",
      "foto": "assets/fotos/colegio.jpg",
      "textoDetras": "Siempre deseaba y desearé sacarte una foto, por lo que sea, por simplemente tenerte en mi galería.",
      "bloqueado": false,
      "preguntaDesbloqueo": "",
      "respuestaCorrecta": ""
    },
    {
      "id": 2,
      "fecha": "",
      "titulo": "Una de mis favoritas",
      "ubicacion": "",
      "foto": "assets/fotos/merienda.jpg",
      "textoDetras": "Una foto que para ti no. Pero para mí es una de mis favoritas, sin duda.",
      "bloqueado": false,
      "preguntaDesbloqueo": "",
      "respuestaCorrecta": ""
    },
    {
      "id": 3,
      "fecha": "",
      "titulo": "Todas las veces de Villaviciosa",
      "ubicacion": "",
      "foto": "assets/fotos/bus.jpg",
      "textoDetras": "",
      "bloqueado": false,
      "preguntaDesbloqueo": "",
      "respuestaCorrecta": ""
    },
    {
      "id": 4,
      "fecha": "",
      "titulo": "De cuando fuimos al zoo 🐘",
      "ubicacion": "",
      "foto": "assets/fotos/elefante.jpg",
      "textoDetras": "",
      "bloqueado": false,
      "preguntaDesbloqueo": "",
      "respuestaCorrecta": ""
    },
    {
      "id": 5,
      "fecha": "",
      "titulo": "Nuestras sudaderas",
      "ubicacion": "",
      "foto": "assets/fotos/probador.jpg",
      "textoDetras": "",
      "bloqueado": false,
      "preguntaDesbloqueo": "",
      "respuestaCorrecta": ""
    },
    {
      "id": 6,
      "fecha": "",
      "titulo": "Nuestro primer viajecillo ✈️",
      "ubicacion": "",
      "foto": "assets/fotos/cosmico.jpg",
      "textoDetras": "",
      "bloqueado": false,
      "preguntaDesbloqueo": "",
      "respuestaCorrecta": ""
    },
    {
      "id": 7,
      "fecha": "",
      "titulo": "Eres preciosa",
      "ubicacion": "",
      "foto": "assets/fotos/restaurante.jpg",
      "textoDetras": "No sé si te lo habré dicho alguna vez, pero eres preciosa.",
      "bloqueado": false,
      "preguntaDesbloqueo": "",
      "respuestaCorrecta": ""
    },
    {
      "id": 8,
      "fecha": "",
      "titulo": "Un viajecillo un poquito más largo",
      "ubicacion": "",
      "foto": "assets/fotos/acueducto.jpg",
      "textoDetras": "",
      "bloqueado": true,
      "preguntaDesbloqueo": "¿A qué ciudad fue nuestro viajecillo un poquito más largo?",
      "respuestaCorrecta": [
        "segovia"
      ]
    },
    {
      "id": 9,
      "fecha": "",
      "titulo": "Por todas las veces prohibidas…",
      "ubicacion": "",
      "foto": "assets/fotos/cama.jpg",
      "textoDetras": "",
      "bloqueado": false,
      "preguntaDesbloqueo": "",
      "respuestaCorrecta": ""
    },
    {
      "id": 10,
      "fecha": "",
      "titulo": "Valencia",
      "ubicacion": "",
      "foto": "assets/fotos/valencia.jpg",
      "textoDetras": "",
      "bloqueado": false,
      "preguntaDesbloqueo": "",
      "respuestaCorrecta": ""
    },
    {
      "id": 11,
      "fecha": "",
      "titulo": "Nuestro primer concierto 🎶",
      "ubicacion": "",
      "foto": "assets/fotos/concierto.jpg",
      "textoDetras": "",
      "bloqueado": false,
      "preguntaDesbloqueo": "",
      "respuestaCorrecta": ""
    },
    {
      "id": 12,
      "fecha": "",
      "titulo": "Valencia 2",
      "ubicacion": "",
      "foto": "assets/fotos/valencia2.jpg",
      "textoDetras": "",
      "bloqueado": false,
      "preguntaDesbloqueo": "",
      "respuestaCorrecta": ""
    },
    {
      "id": 13,
      "fecha": "",
      "titulo": "Nuestro primer eclipse 🌒",
      "ubicacion": "",
      "foto": "assets/fotos/eclipse.jpg",
      "textoDetras": "",
      "bloqueado": false,
      "preguntaDesbloqueo": "",
      "respuestaCorrecta": ""
    },
    {
      "id": 14,
      "fecha": "",
      "titulo": "Lo divertido que fue el campamento",
      "ubicacion": "",
      "foto": "assets/fotos/espejo-beso.jpg",
      "textoDetras": "",
      "bloqueado": false,
      "preguntaDesbloqueo": "",
      "respuestaCorrecta": ""
    },
    {
      "id": 99,
      "fecha": "",
      "titulo": "Una sorpresa en el futuro ✨",
      "ubicacion": "",
      "foto": "assets/fotos/pandas.jpg",
      "textoDetras": "",
      "bloqueado": true,
      "desbloqueoFecha": "2027-12-10T00:00:00",
      "preguntaDesbloqueo": "",
      "respuestaCorrecta": ""
    }
  ],


  /* ══════════════ 3. QUIZ DE LA RELACIÓN ════════════════════════════════════
     ✏️ EDITA · Las preguntas de ejemplo son de RELLENO: cámbialas por cosas reales.
     "correcta" = posición de la respuesta buena contando desde 0
        (0 = la primera, 1 = la segunda, 2 = la tercera, 3 = la cuarta).
     ═══════════════════════════════════════════════════════════════════════════ */
  quiz: {
    titulo: "El gran quiz de nuestra historia",
    subtitulo: "¿Cuánto recordamos de lo nuestro? ❤️💙",
    preguntas: [
      { pregunta: "¿Qué día empezamos a salir?", opciones: ["10 de diciembre de 2023", "10 de noviembre de 2023", "1 de enero de 2023", "10 de diciembre de 2022"], correcta: 0, explicacion: "El mejor día. 💙" },
      { pregunta: "¿De qué color es el caballo blanco de Santiago?", opciones: ["Blanco", "Negro", "Marrón", "Gris"], correcta: 0, explicacion: "Esta era fácil. 😄" },
      { pregunta: "¿De qué animal era la máscara de la foto del zoo?", opciones: ["De un león", "De un elefante", "De un panda", "De una jirafa"], correcta: 1, explicacion: "Qué risa de día. 🐘" },
      { pregunta: "¿Qué llevábamos puesto iguales en el probador?", opciones: ["Camisetas", "Gorras", "Sudaderas", "Chubasqueros"], correcta: 2, explicacion: "Iguales, iguales. 😄" },
      { pregunta: "¿Qué fruta es amarilla y se pela para comerla?", opciones: ["Manzana", "Plátano", "Uva", "Fresa"], correcta: 1, explicacion: "Plátano, claro. 🍌" },
      { pregunta: "¿Qué miramos juntos con unas gafas de cartón?", opciones: ["Un eclipse", "Un cometa", "La luna llena", "Un arcoíris"], correcta: 0, explicacion: "Nuestro primer eclipse. 🌒" },
      { pregunta: "¿Cuántos años cumplimos hoy?", opciones: ["1", "2", "3", "4"], correcta: 2, explicacion: "¡Tres años y los que quedan! ❤️" },
      { pregunta: "¿Cuántos días tiene una semana?", opciones: ["5", "6", "7", "8"], correcta: 2, explicacion: "Siete, y contigo me saben a pocos. 😉" },
      { pregunta: "¿Qué es lo que más me gusta de ti?", opciones: ["Tu sonrisa", "Tu risa", "Tu forma de ser", "Todo, mi amor"], correcta: 3, explicacion: "Todo, absolutamente todo. ❤️" }
    ],
    // Mensajes según la nota (minimo = porcentaje de aciertos: 0, 0.5 = mitad, 0.8, 1 = todas)
    resultados: [
      { minimo: 0,   titulo: "Mmm... ¡toca repasar nuestra historia!", mensaje: "Tenemos que crear muchos más recuerdos juntos 😉❤️" },
      { minimo: 0.5, titulo: "¡No está nada mal!", mensaje: "Casi te lo sabes todo de nosotros 💙" },
      { minimo: 0.8, titulo: "¡Casi perfecto!", mensaje: "Se nota que guardas cada momento como yo 🥰" },
      { minimo: 1,   titulo: "¡PERFECTO, mi amor!", mensaje: "Nadie conoce nuestra historia como tú ❤️💙" }
    ],
    premio: "Premio por pleno: un beso gigante 💋",                  // ✏️ EDITA · si acierta todas
    mensajeWhatsApp: "¡Hola mi amor! ❤️ He hecho el quiz de nuestra historia y he sacado {puntos}/{total} 💙✨"   // {puntos} y {total} se rellenan solos
  },


  /* ══════════════ 4. JUEGO DE LA CANASTA ════════════════════════════════════
     Aparece dentro de la pestaña Secreto, después de abrir la carta.
     Se arrastra hacia atrás para apuntar; la canasta cambia de sitio en cada tiro
     (posiciones en LEVELS, al principio de js/game.js). Si acierta {aciertosParaPremio}
     de {tiros}, sale el botón que te avisa por WhatsApp (el mensaje sale escrito; ella
     solo pulsa enviar).
     ═══════════════════════════════════════════════════════════════════════════ */
  juego: {
    titulo: "Encesta conmigo 🏀",
    subtitulo: "Tira hacia atrás y suelta ❤️",
    tiros: 5,                                   // ✏️ EDITA · tiros por partida
    aciertosParaPremio: 5,                      // ✏️ EDITA · aciertos necesarios para ganar
    pelotaImg: "",                              // vacío = balón dibujado · o una foto: "assets/fotos/pelota.png"
    textoPanel: "Encesta {n} de {n}",           // título de la pantalla de inicio ({n} = aciertosParaPremio)
    textoPanelSub: "y gana tu sorpresa",
    textoPremio: "Has ganado un beso gigante, mi amor 💋",   // ✏️ EDITA · premio al ganar
    textoFallo: "Casi… necesitas {n} aciertos para el premio. ¡Otra vez! 💪",
    mensajeWhatsApp: "¡Hola mi amor! 🏀❤️ He metido {aciertos}/{tiros} canastas en nuestro juego de aniversario. ¡Quiero mi premio! 💙"   // ✏️ EDITA · mensaje que te llega
  },


  /* ══════════════ 5. PAREJAS · juego de memoria (pestaña Juegos) ═══════════
     fichas: 6 u 8 elementos. Cada uno puede ser un emoji o una foto
     ("assets/fotos/mem1.jpg"). Con fotos vuestras queda mucho mejor.
     ═══════════════════════════════════════════════════════════════════════════ */
  memoria: {
    titulo: "Parejas",
    subtitulo: "Encuentra las parejas en los menos intentos posibles",
    fichas: ["assets/fotos/bus.jpg", "assets/fotos/elefante.jpg", "assets/fotos/panda.jpg", "assets/fotos/eclipse.jpg", "assets/fotos/cosmico.jpg", "assets/fotos/probador.jpg"],        // ✏️ EDITA · emojis o fotos
    mensajeFinal: "Todas las parejas encontradas. La mejor, la nuestra.",   // ✏️ EDITA
    mensajeWhatsApp: "He encontrado todas las parejas en {intentos} intentos 😎"
  },


  /* ══════════════ 6. RASCA Y GANA (pestaña Inicio) ═════════════════════════
     Boleto sobrio, de lámina plateada. Hay que rascar casi toda la zona (82 %) para
     descubrirlo: se puede ajustar con SCRATCH_REVEAL al principio de js/scratch.js.
     ═══════════════════════════════════════════════════════════════════════════ */
  rascaYGana: {
    titulo: "Rasca para ver tu sorpresa",          // texto bajo el título de la sección
    textoCapa: "RASCA AQUÍ",                       // texto grabado sobre la lámina plateada
    mensajeOculto: "TIENES UNA SORPRESA QUE RECLAMAR",
    imagenSorpresa: "assets/sorpresa.jpg",         // ✏️ EDITA · imagen que se descubre al rascar ("" = solo el texto). Se puede tocar para verla grande y guardarla   // ✏️ EDITA · la sorpresa
    textoPista: "Rasca la zona plateada",          // texto bajo el boleto antes de rascar
    textoBoton: "Reclamar mi sorpresa",              // botón que sale al descubrir la sorpresa
    mensajeWhatsApp: "Hola, he rascado el boleto y tengo una sorpresa que reclamar 😊"   // ✏️ EDITA · mensaje que te llega por WhatsApp
  },


  /* ══════════════ 7. SECRETO · contraseña y carta (pestaña Secreto) ═══════
     La contraseña se compara SIN mayúsculas, tildes, espacios ni símbolos:
     "10/12/2023" y "10122023" cuentan igual. Pon todas las variantes que aceptes.
     ═══════════════════════════════════════════════════════════════════════════ */
  easterEgg: {
    tituloSeccion: "🔐 Tenemos un secreto guardado...",
    pista: "Día: XX-XX-XX",                     // ✏️ EDITA · lo que ve ella (no la contraseña)
    pistaExtra: "El día en que empezó todo, día-mes-año ❤️",   // ✏️ EDITA · pista escrita a mano
    labelInput: "Contraseña:",
    placeholder: "Escribe aquí la contraseña...",
    boton: "Abrir Secreto ❤️✨",
    passwordsValidas: ["101223", "10122023", "10/12/2023", "10-12-2023", "10 de diciembre", "10 de diciembre de 2023", "10 de diciembre del 2023"],   // ✏️ EDITA · contraseñas válidas
    mensajeError: "¡Ups! Esa no es la contraseña mi amor... mira bien la pista, piensa en nuestro día 🥺💙",
    tituloSecreto: "❤️ ¡Desbloqueaste mi carta secreta! ❤️",
    mensajeSecreto: "Gracias por estos 3 años increíbles. Eres lo mejor que me ha pasado y quería dejarte este rincón secreto solo para nosotros...\n\nLo siento por eso y por los enfados. Entiendo que la broma no te ha gustado, pero son mis bromitas. Te amo.\n\nTe quiero hoy, mañana y siempre.",   // ✏️ EDITA · la carta
    fotoSecreta: "assets/fotos/beso-luces.jpg"   // ✏️ EDITA · foto → "assets/fotos/secreta.jpg"
  },


  /* ══════════════ 8. NOTA DEL DÍA (pestaña Inicio) ══════════════════════════
     Cada día sale una distinta, por orden, y al acabar vuelve a empezar.
     Cuantas más pongas, más tarda en repetirse.
     ═══════════════════════════════════════════════════════════════════════════ */
  notasDelDia: [],                              // ✏️ EDITA · vacío = no se muestra la nota


  /* ══════════════ 9. NOSOTROS EN NÚMEROS (pestaña Inicio) ═══════════════════
     Los días, horas y fines de semana se calculan solos con fechaInicio.
     Aquí añades los tuyos: valor (número o texto corto) + lo que significa.
     ═══════════════════════════════════════════════════════════════════════════ */
  numeros: [                                    // ✏️ EDITA
    { valor: 18, texto: "fotos nuestras en este regalo" },
    { valor: "∞", texto: "ganas de seguir sumando" }
  ],


  /* ══════════════ 10. ÁLBUM (pestaña Historia) ══════════════════════════════
     Todas las fotos que quieras, con un pie opcional. Lista vacía [] = no se muestra.
     ═══════════════════════════════════════════════════════════════════════════ */
  galeria: [
    {
      "foto": "assets/fotos/colegio.jpg",
      "pie": "Tenerte en mi galería"
    },
    {
      "foto": "assets/fotos/merienda.jpg",
      "pie": "Una de mis favoritas"
    },
    {
      "foto": "assets/fotos/bus.jpg",
      "pie": "Villaviciosa"
    },
    {
      "foto": "assets/fotos/elefante.jpg",
      "pie": "El zoo"
    },
    {
      "foto": "assets/fotos/probador.jpg",
      "pie": "Sudaderas iguales iguales"
    },
    {
      "foto": "assets/fotos/panda.jpg",
      "pie": "Modo panda"
    },
    {
      "foto": "assets/fotos/pandas.jpg",
      "pie": "Los dos pandas"
    },
    {
      "foto": "assets/fotos/cosmico.jpg",
      "pie": "Nuestro primer viajecillo"
    },
    {
      "foto": "assets/fotos/restaurante.jpg",
      "pie": "Eres preciosa"
    },
    {
      "foto": "assets/fotos/acueducto.jpg",
      "pie": "Segovia"
    },
    {
      "foto": "assets/fotos/cama.jpg",
      "pie": "Por todas las veces prohibidas…"
    },
    {
      "foto": "assets/fotos/valencia.jpg",
      "pie": "Valencia"
    },
    {
      "foto": "assets/fotos/concierto.jpg",
      "pie": "Nuestro primer concierto"
    },
    {
      "foto": "assets/fotos/valencia2.jpg",
      "pie": "Valencia 2"
    },
    {
      "foto": "assets/fotos/eclipse.jpg",
      "pie": "Nuestro primer eclipse"
    },
    {
      "foto": "assets/fotos/beso-luces.jpg",
      "pie": ""
    },
    {
      "foto": "assets/fotos/espejo-beso.jpg",
      "pie": "El campamento"
    }
  ],


  /* ══════════════ 11. SORPRESA FINAL (pestaña Inicio → «Tu regalo») ═════════
     Se desbloquea cuando ella completa todas las sorpresas de la web.
     ═══════════════════════════════════════════════════════════════════════════ */
  final: {
    titulo: "Lo has encontrado todo",
    mensaje: "Has abierto cada rincón de este regalo, igual que llevas tres años abriendo cada rincón de mi vida.\n\nGracias por estos años. Me quedan muchas ganas de los siguientes.",   // ✏️ EDITA
    boton: "Decirle que lo he completado",
    mensajeWhatsApp: "He completado todo el regalo ❤️ Gracias por cada detalle."   // ✏️ EDITA
  }
};
