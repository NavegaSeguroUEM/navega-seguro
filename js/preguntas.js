const PREGUNTAS = [
  {
    id: 1,
    bloque: "Ciberacoso",
    tipo: "chat",
    origen: "Grupo clase · WhatsApp",
    texto: "Suben una foto retocada de un compañero para burlarse y varios piden pasarla a otros grupos.",
    pista: "Piensa qué pasa si la imagen sigue circulando por más chats.",
    pregunta: "¿Qué haces?",
    opciones: [
      { texto: "Pasarla solo por privado a un par de colegas.", bien: false },
      { texto: "Poner un emoji de risa para no quedar mal.", bien: false },
      { texto: "No reenviarla, no seguir la broma y avisar a un adulto o al centro.", bien: true }
    ],
    explicacion: "Reenviar o seguir el juego hace que el problema crezca y afecta directamente a la persona."
  },
  {
    id: 2,
    bloque: "Ciberacoso",
    tipo: "chat",
    origen: "Chat de partida · Juego online",
    texto: "Un usuario empieza a insultar sin parar a otro jugador y dice que sabe a qué instituto va.",
    pista: "Cuando hay insultos o amenazas, entrar al trapo da más juego.",
    pregunta: "¿Cómo conviene actuar?",
    opciones: [
      { texto: "Bloquear, reportar en el juego y avisar si hay amenazas.", bien: true },
      { texto: "Responderle con más insultos.", bien: false },
      { texto: "Decir en el chat dónde está el instituto para retarle.", bien: false }
    ],
    explicacion: "Discutir en el chat suele empeorarlo; cortar contacto, reportar y pedir ayuda es lo más sensato."
  },
  {
    id: 3,
    bloque: "Grooming",
    tipo: "chat",
    origen: "Cuenta nueva · Mensaje directo",
    texto: "Te habla alguien sin fotos en el perfil diciendo que tiene tu edad y te pide el teléfono o dónde vives.",
    pista: "Fíjate en que no tiene perfil real y pide datos personales rápido.",
    pregunta: "¿Qué es lo más seguro?",
    opciones: [
      { texto: "Darle el número si dice que vive cerca.", bien: false },
      { texto: "No dar datos ni pasar a otra app, bloquear y contarlo.", bien: true },
      { texto: "Decirle el barrio pero no la calle.", bien: false }
    ],
    explicacion: "Si insisten en datos privados o cambiar de aplicación, lo mejor es cortar y avisar a alguien de confianza."
  },
  {
    id: 4,
    bloque: "Grooming",
    tipo: "chat",
    origen: "Perfil desconocido · Red social",
    texto: "Te pide que sea un secreto entre los dos y que mandes una foto privada a cambio de un regalo o pase del juego.",
    pista: "Pedir secretos y fotos íntimas a cambio de recompensas es una señal clara.",
    pregunta: "¿Qué haces?",
    opciones: [
      { texto: "Mandar algo sin que se vea mucho por el regalo.", bien: false },
      { texto: "Pedir el código primero y ver qué pasa.", bien: false },
      { texto: "Decir que no, cortar el contacto y avisar rápido a un adulto.", bien: true }
    ],
    explicacion: "Pedir secretos frente a adultos o fotos íntimas a cambio de algo es una señal clara de peligro."
  },
  {
    id: 5,
    bloque: "Estafas / Phishing",
    tipo: "aviso",
    origen: "SMS · Reparto",
    texto: "No hemos podido entregar tu paquete. Paga 1,99 € y confirma datos aquí: http://correos-envio-seguro-info.xyz",
    pista: "Mira el dominio acabado en .xyz y el pago urgente de poco dinero.",
    pregunta: "¿Cómo reaccionas?",
    opciones: [
      { texto: "No entrar en el enlace y revisar el envío en la web o app oficial.", bien: true },
      { texto: "Entrar rápido para que no devuelvan el paquete.", bien: false },
      { texto: "Poner la tarjeta porque menos de dos euros no pasa nada.", bien: false }
    ],
    explicacion: "Dominios raros, prisas y pagos pequeños son habituales en estafas para robar datos de tarjeta."
  },
  {
    id: 6,
    bloque: "Estafas / Phishing",
    tipo: "aviso",
    origen: "Anuncio · Sorteo",
    texto: "Consola gratis si inicias sesión con tu cuenta principal en: https://login-premiossorteo.com",
    pista: "Nadie regala una consola pidiendo la contraseña de tu cuenta principal en una web externa.",
    pregunta: "¿Qué conviene hacer?",
    opciones: [
      { texto: "Probar con la contraseña que usas siempre.", bien: false },
      { texto: "Desconfiar y no meter nunca tu usuario y contraseña desde enlaces de sorteos.", bien: true },
      { texto: "Mandar el enlace al grupo de clase por si funciona.", bien: false }
    ],
    explicacion: "Las páginas falsas de login intentan quedarse con tus claves para entrar en tus cuentas."
  },
  {
    id: 7,
    bloque: "Privacidad / Huella digital",
    tipo: "publicacion",
    origen: "Cuenta pública · Foto",
    texto: "Publicas una foto con la ropa del centro, ubicación activa y la hora exacta a la que sales.",
    pista: "Con esa foto cualquiera sabe dónde estás y a qué hora sales.",
    pregunta: "¿Qué problema tiene hacerlo en abierto?",
    opciones: [
      { texto: "Ninguno, porque a las 24 horas se borra solo.", bien: false },
      { texto: "Solo importa si tienes muchos seguidores.", bien: false },
      { texto: "Cualquiera puede ver tus horarios, ubicación y datos de tu entorno.", bien: true }
    ],
    explicacion: "La ubicación y los horarios dejan rastro y muestran rutinas del día a día."
  },
  {
    id: 8,
    bloque: "Privacidad / Huella digital",
    tipo: "publicacion",
    origen: "Historial · Redes y foros",
    texto: "Llevas tiempo usando el mismo nick y subiendo cosas en varios sitios sin mirar qué queda visible.",
    pista: "En internet es muy fácil guardar una captura antes de que borres nada.",
    pregunta: "¿Qué pasa con lo que subes?",
    opciones: [
      { texto: "Deja huella y otros pueden guardarlo aunque tú luego lo borres.", bien: true },
      { texto: "Si lo borras desaparece de todos lados al instante.", bien: false },
      { texto: "Solo existe huella digital si compras online.", bien: false }
    ],
    explicacion: "Aunque borres una publicación, otras personas pueden haber hecho capturas o haberla guardado."
  },
  {
    id: 9,
    bloque: "IA / Desinformación",
    tipo: "publicacion",
    origen: "Vídeo corto · Redes",
    texto: "Sale alguien conocido diciendo algo fuerte, con gestos raros en la boca y el audio un poco desfasado, sin fuente clara.",
    pista: "Los fallos en la boca, el audio raro y la falta de fuente apuntan a edición o IA.",
    pregunta: "¿Qué haces antes de compartirlo?",
    opciones: [
      { texto: "Compartirlo rápido para ser el primero.", bien: false },
      { texto: "Comprobar en fuentes fiables y fijarte si hay señales de edición o IA.", bien: true },
      { texto: "Creértelo si tiene muchos likes.", bien: false }
    ],
    explicacion: "Hoy se pueden hacer vídeos y audios falsos muy creíbles; conviene verificar antes de difundir."
  },
  {
    id: 10,
    bloque: "IA / Desinformación",
    tipo: "chat",
    origen: "Mensaje reenviado · Chat",
    texto: "Llega un mensaje alarmista diciendo que hoy cierran o cambian algo importante sin enlace oficial.",
    pista: "Si algo es oficial, saldrá en la web o canales reales del organismo, no solo en una cadena.",
    pregunta: "¿Cuál es la mejor opción?",
    opciones: [
      { texto: "Reenviarlo a todos por si acaso.", bien: false },
      { texto: "Creerlo si dice que lo borran pronto.", bien: false },
      { texto: "No reenviar cadenas sin contrastar y mirar canales oficiales.", bien: true }
    ],
    explicacion: "Los mensajes reenviados con tono urgente suelen buscar que se compartan sin comprobar si son ciertos."
  }
];