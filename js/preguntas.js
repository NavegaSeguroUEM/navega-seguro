const PREGUNTAS = [
  {
    id: 1,
    bloque: "Ciberacoso",
    tipo: "chat",
    origen: "Grupo de clase · WhatsApp",
    texto: "Suben un meme burlándose de un compañero y varios piden pasarlo a otros grupos.",
    pista: "Piensa qué pasa si el meme sigue circulando por más chats.",
    pregunta: "¿Qué haces?",
    opciones: [
      { texto: "Pasarlo solo por privado a un par de amigos.", bien: false },
      { texto: "Poner una risa para no quedar mal.", bien: false },
      { texto: "No reenviarlo, cortar la broma y avisar a un adulto o a un profe.", bien: true }
    ],
    explicacion: "Reenviar o seguir el rollo hace que el acoso crezca y duela más."
  },
  {
    id: 2,
    bloque: "Ciberacoso",
    tipo: "chat",
    origen: "Chat de partida · Juego online",
    texto: "Un jugador empieza a insultar sin parar a otro y dice que sabe a qué cole va.",
    pista: "Contestar a los insultos suele darle más ganas de seguir.",
    pregunta: "¿Qué es lo mejor?",
    opciones: [
      { texto: "Bloquear, reportar en el juego y avisar si hay amenazas.", bien: true },
      { texto: "Responderle con más insultos.", bien: false },
      { texto: "Decir en el chat dónde está el cole para picarle.", bien: false }
    ],
    explicacion: "No entres en discusiones: bloquea, reporta y pide ayuda."
  },
  {
    id: 3,
    bloque: "Grooming",
    tipo: "chat",
    origen: "Cuenta nueva · Mensaje directo",
    texto: "Te escribe alguien sin fotos en su perfil diciendo que tiene 12 años y te pide tu número o dónde vives.",
    pista: "Fíjate en que no se ve quién es y pide datos personales rápido.",
    pregunta: "¿Qué haces?",
    opciones: [
      { texto: "Darle el número si dice que vive cerca.", bien: false },
      { texto: "No dar datos ni pasar a otra app, bloquear y contarlo.", bien: true },
      { texto: "Decirle solo el barrio pero no la calle.", bien: false }
    ],
    explicacion: "Si piden datos o pasar a privado en internet, corta y cuéntalo a un adulto."
  },
  {
    id: 4,
    bloque: "Grooming",
    tipo: "chat",
    origen: "Perfil desconocido · Red social",
    texto: "Te pide que sea un secreto entre los dos y que mandes una foto privada a cambio de un pase del juego.",
    pista: "Pedir secretos y fotos privadas a cambio de regalos es una señal de alerta.",
    pregunta: "¿Cómo actúas?",
    opciones: [
      { texto: "Mandar algo suave por el regalo.", bien: false },
      { texto: "Pedir el código primero y ver qué pasa.", bien: false },
      { texto: "Decir que no, cortar el contacto y avisar rápido a un adulto.", bien: true }
    ],
    explicacion: "Nunca mandes fotos privadas ni guardes secretos raros: pide ayuda enseguida."
  },
  {
    id: 5,
    bloque: "Estafas / Phishing",
    tipo: "aviso",
    origen: "SMS · Reparto",
    texto: "No hemos podido entregar tu paquete. Paga 1,99 € y pon tus datos aquí: http://correos-envio-seguro-info.xyz",
    pista: "Fíjate en la dirección rara acabada en .xyz y en la prisa por pagar.",
    pregunta: "¿Qué haces?",
    opciones: [
      { texto: "No entrar al enlace y mirar el envío en la web o app oficial.", bien: true },
      { texto: "Entrar rápido para que no devuelvan el paquete.", bien: false },
      { texto: "Poner la tarjeta porque menos de dos euros no pasa nada.", bien: false }
    ],
    explicacion: "Los enlaces raros con prisas o pagos pequeños suelen ser trampas para robar datos."
  },
  {
    id: 6,
    bloque: "Estafas / Phishing",
    tipo: "aviso",
    origen: "Anuncio · Sorteo",
    texto: "Consola gratis si entras con tu cuenta principal en: https://login-premiossorteo.com",
    pista: "Nadie regala una consola pidiendo la clave de tu cuenta en otra web.",
    pregunta: "¿Qué conviene hacer?",
    opciones: [
      { texto: "Probar con la contraseña de siempre.", bien: false },
      { texto: "Desconfiar y no poner nunca tu usuario y contraseña en enlaces de sorteos.", bien: true },
      { texto: "Pasar el enlace al grupo de clase por si funciona.", bien: false }
    ],
    explicacion: "Las webs falsas de inicio de sesión buscan robar tu cuenta y tu contraseña."
  },
  {
    id: 7,
    bloque: "Privacidad / Huella digital",
    tipo: "publicacion",
    origen: "Cuenta pública · Foto",
    texto: "Subes una foto con la ropa del cole, la ubicación activada y la hora exacta a la que sales.",
    pista: "Con esos datos cualquiera sabe dónde estás y a qué hora sales.",
    pregunta: "¿Qué problema tiene subirlo así?",
    opciones: [
      { texto: "Ninguno, porque a las 24 horas se borra solo.", bien: false },
      { texto: "Solo importa si tienes muchos seguidores.", bien: false },
      { texto: "Cualquiera puede ver tus horarios, dónde estás y datos de tu cole.", bien: true }
    ],
    explicacion: "La ubicación y las horas muestran tus rutinas y dan pistas de dónde estás."
  },
  {
    id: 8,
    bloque: "Privacidad / Huella digital",
    tipo: "publicacion",
    origen: "Historial · Redes y juegos",
    texto: "Usas siempre el mismo apodo y subes cosas en varios sitios sin fijarte en qué queda visible.",
    pista: "Cualquiera puede hacer captura de pantalla antes de que borres nada.",
    pregunta: "¿Qué pasa con lo que subes?",
    opciones: [
      { texto: "Deja huella y otros pueden guardarlo aunque tú lo borres.", bien: true },
      { texto: "Si lo borras desaparece de todos lados al momento.", bien: false },
      { texto: "Solo hay huella digital si compras por internet.", bien: false }
    ],
    explicacion: "Aunque borres algo, otras personas pueden haberlo guardado o reenviado."
  },
  {
    id: 9,
    bloque: "IA / Desinformación",
    tipo: "publicacion",
    origen: "Vídeo corto · Redes",
    texto: "Sale alguien conocido diciendo algo fuerte, con gestos raros en la boca y el audio un poco desfasado.",
    pista: "Los fallos en la boca, el audio raro o no saber de dónde sale apuntan a edición o IA.",
    pregunta: "¿Qué haces antes de compartirlo?",
    opciones: [
      { texto: "Compartirlo rápido para ser el primero.", bien: false },
      { texto: "Comprobar en sitios fiables y fijarte si parece falso o hecho con IA.", bien: true },
      { texto: "Creértelo si tiene muchos likes.", bien: false }
    ],
    explicacion: "Hoy se pueden crear vídeos y voces falsas muy parecidos a la realidad: comprueba antes."
  },
  {
    id: 10,
    bloque: "IA / Desinformación",
    tipo: "chat",
    origen: "Mensaje reenviado · Chat",
    texto: "Te llega un mensaje alarmista diciendo que hoy cierran o cambian algo importante sin enlace oficial.",
    pista: "Si algo es verdad y oficial, saldrá en la web o canales del cole o del servicio.",
    pregunta: "¿Qué es lo mejor?",
    opciones: [
      { texto: "Reenviarlo a todos por si acaso.", bien: false },
      { texto: "Creerlo si dice que lo van a borrar pronto.", bien: false },
      { texto: "No reenviarlo sin comprobar y mirar en los canales oficiales.", bien: true }
    ],
    explicacion: "Los mensajes urgentes reenviados suelen ser bulos para que corran sin comprobarse."
  }
];
