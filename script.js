// Base de conocimientos del chatbot
const knowledgeBase = {
  colegio: {
    nombre: "Colegio Santísimo Rosario de Monteros",
    ubicacion: "Monteros, Tucumán, Argentina",
    niveles: ["Nivel Inicial", "Educación Primaria", "Educación Secundaria"],
    horarios: {
      turnoManana: "7:30 a 12:30 hs",
      turnoTarde: "13:30 a 18:30 hs",
    },
    contacto: {
      telefono: "(0381) 4XX-XXXX",
      email: "info@santisimorosario.edu.ar",
      direccion: "Av. San Martín 123, Monteros, Tucumán",
    },
    servicios: ["Biblioteca", "Laboratorio de Informática", "Comedor", "Transporte Escolar", "Actividades Deportivas"],
    valores: ["Excelencia Académica", "Formación Integral", "Valores Cristianos", "Compromiso Social"],
  },
  monteros: {
    descripcion: "Monteros es una ciudad ubicada en el sur de la provincia de Tucumán, Argentina.",
    poblacion: "Aproximadamente 25,000 habitantes",
    economia: ["Agricultura", "Ganadería", "Industria Azucarera", "Turismo Rural"],
    atractivos: ["Dique La Angostura", "Cerro del Bolsón", "Museo Regional", "Plaza Principal", "Iglesia San José"],
    clima: "Subtropical con estación seca",
    historia: "Fundada en 1750, rica historia colonial y tradiciones gauchas",
  },
}

// Respuestas predefinidas
const responses = {
  saludo: [
    "¡Hola! Bienvenido al Colegio Santísimo Rosario de Monteros. ¿En qué puedo ayudarte?",
    "¡Qué bueno verte por aquí! Soy el asistente del Colegio Santísimo Rosario. ¿Qué necesitas saber?",
    "¡Hola! Estoy aquí para ayudarte con información sobre nuestro colegio y Monteros.",
  ],
  despedida: [
    "¡Hasta luego! Espero haberte ayudado. ¡Que tengas un excelente día!",
    "¡Nos vemos pronto! No dudes en volver si tienes más preguntas.",
    "¡Adiós! Fue un placer ayudarte. ¡Vuelve cuando quieras!",
  ],
  comoEstas: [
    "¡Estoy muy bien, gracias por preguntar! Listo para ayudarte con cualquier información que necesites.",
    "¡Excelente! Siempre dispuesto a ayudar. ¿En qué puedo asistirte hoy?",
    "¡Perfecto! Aquí estoy para resolver todas tus dudas sobre el colegio y Monteros.",
  ],
  noSe: [
    "No lo sé, estoy en proceso de aprender más sobre ese tema. ¿Hay algo más en lo que pueda ayudarte?",
    "Disculpa, no tengo esa información disponible. Estoy en proceso de ampliar mis conocimientos. ¿Te puedo ayudar con algo más?",
    "No lo sé con certeza, estoy en proceso de mejora continua. ¿Quieres que te ayude con información del colegio o Monteros?",
  ],
}

// Elementos del DOM
let chatMessages, messageInput, sendButton, typingIndicator

// Inicializar cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  chatMessages = document.getElementById("chatMessages")
  messageInput = document.getElementById("messageInput")
  sendButton = document.getElementById("sendButton")
  typingIndicator = document.getElementById("typingIndicator")

  if (messageInput) {
    messageInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        sendMessage()
      }
    })
  }

  if (sendButton) {
    sendButton.addEventListener("click", sendMessage)
  }
})

// Función principal para enviar mensajes
function sendMessage() {
  if (!messageInput || !chatMessages) return

  const message = messageInput.value.trim()
  if (message === "") return

  addMessage(message, "user")
  messageInput.value = ""

  showTypingIndicator()

  setTimeout(
    () => {
      hideTypingIndicator()
      const response = generateResponse(message.toLowerCase())
      addMessage(response, "bot")
    },
    1500 + Math.random() * 1000,
  )
}

// Función para mensajes rápidos
function sendQuickMessage(message) {
  if (!chatMessages) return

  addMessage(message, "user")

  showTypingIndicator()

  setTimeout(
    () => {
      hideTypingIndicator()
      const response = generateResponse(message.toLowerCase())
      addMessage(response, "bot")
    },
    1000 + Math.random() * 500,
  )
}

// Función para agregar mensajes al chat
function addMessage(text, sender) {
  if (!chatMessages) return

  const messageDiv = document.createElement("div")
  messageDiv.className = `message ${sender}-message`

  const avatar = document.createElement("div")
  avatar.className = "message-avatar"
  avatar.textContent = sender === "bot" ? "🤖" : "👤"

  const content = document.createElement("div")
  content.className = "message-content"

  const paragraph = document.createElement("p")
  paragraph.textContent = text
  content.appendChild(paragraph)

  messageDiv.appendChild(avatar)
  messageDiv.appendChild(content)

  chatMessages.appendChild(messageDiv)
  chatMessages.scrollTop = chatMessages.scrollHeight
}

// Función para generar respuestas
function generateResponse(message) {
  // Saludos
  if (
    message.includes("hola") ||
    message.includes("buenos días") ||
    message.includes("buenas tardes") ||
    message.includes("buenas noches") ||
    message.includes("hey") ||
    message.includes("hi")
  ) {
    return getRandomResponse(responses.saludo)
  }

  // Cómo estás
  if (
    message.includes("cómo estás") ||
    message.includes("como estas") ||
    message.includes("qué tal") ||
    message.includes("que tal") ||
    message.includes("cómo andas") ||
    message.includes("como andas")
  ) {
    return getRandomResponse(responses.comoEstas)
  }

  // Despedidas
  if (
    message.includes("adiós") ||
    message.includes("adios") ||
    message.includes("chau") ||
    message.includes("hasta luego") ||
    message.includes("nos vemos") ||
    message.includes("bye")
  ) {
    return getRandomResponse(responses.despedida)
  }

  // Información del colegio
  if (
    message.includes("colegio") ||
    message.includes("información del colegio") ||
    message.includes("escuela") ||
    message.includes("institución") ||
    message.includes("santísimo rosario") ||
    message.includes("santisimo rosario")
  ) {
    return `El ${knowledgeBase.colegio.nombre} es una institución educativa ubicada en ${knowledgeBase.colegio.ubicacion}. Ofrecemos ${knowledgeBase.colegio.niveles.join(", ")}. Nuestros valores fundamentales son: ${knowledgeBase.colegio.valores.join(", ")}.`
  }

  // Horarios
  if (message.includes("horario") || message.includes("horarios") || message.includes("hora")) {
    return `Nuestros horarios son:\n🌅 Turno Mañana: ${knowledgeBase.colegio.horarios.turnoManana}\n🌆 Turno Tarde: ${knowledgeBase.colegio.horarios.turnoTarde}`
  }

  // Inscripciones
  if (
    message.includes("inscripción") ||
    message.includes("inscripciones") ||
    message.includes("matricula") ||
    message.includes("matrícula") ||
    message.includes("anotar") ||
    message.includes("apuntar")
  ) {
    return `Para inscripciones, puedes contactarnos:\n📞 Teléfono: ${knowledgeBase.colegio.contacto.telefono}\n📧 Email: ${knowledgeBase.colegio.contacto.email}\n📍 Dirección: ${knowledgeBase.colegio.contacto.direccion}\n\nLas inscripciones están abiertas todo el año. ¡Te esperamos!`
  }

  // Contacto
  if (
    message.includes("contacto") ||
    message.includes("teléfono") ||
    message.includes("telefono") ||
    message.includes("dirección") ||
    message.includes("direccion") ||
    message.includes("email") ||
    message.includes("mail")
  ) {
    return `Puedes contactarnos por:\n📞 ${knowledgeBase.colegio.contacto.telefono}\n📧 ${knowledgeBase.colegio.contacto.email}\n📍 ${knowledgeBase.colegio.contacto.direccion}`
  }

  // Servicios
  if (
    message.includes("servicio") ||
    message.includes("servicios") ||
    message.includes("actividades") ||
    message.includes("qué ofrecen") ||
    message.includes("que ofrecen")
  ) {
    return `Nuestros servicios incluyen: ${knowledgeBase.colegio.servicios.join(", ")}. ¡Brindamos una educación integral para el desarrollo completo de nuestros estudiantes!`
  }

  // Información sobre Monteros
  if (
    message.includes("monteros") ||
    message.includes("ciudad") ||
    message.includes("tucumán") ||
    message.includes("tucuman")
  ) {
    return `${knowledgeBase.monteros.descripcion} Tiene ${knowledgeBase.monteros.poblacion} y su economía se basa en: ${knowledgeBase.monteros.economia.join(", ")}. ${knowledgeBase.monteros.historia}`
  }

  // Turismo en Monteros
  if (
    message.includes("turismo") ||
    message.includes("lugares") ||
    message.includes("visitar") ||
    message.includes("atractivos") ||
    message.includes("pasear") ||
    message.includes("conocer")
  ) {
    return `Los principales atractivos turísticos de Monteros son:\n🏞️ ${knowledgeBase.monteros.atractivos.join("\n🏛️ ")}\n\n¡Monteros es un lugar hermoso para visitar!`
  }

  // Clima
  if (message.includes("clima") || message.includes("tiempo")) {
    return `El clima de Monteros es ${knowledgeBase.monteros.clima}. ¡Perfecto para disfrutar de actividades al aire libre durante todo el año!`
  }

  // Niveles educativos
  if (
    message.includes("nivel") ||
    message.includes("primaria") ||
    message.includes("secundaria") ||
    message.includes("inicial") ||
    message.includes("jardín") ||
    message.includes("jardin")
  ) {
    return `Ofrecemos los siguientes niveles educativos:\n📚 ${knowledgeBase.colegio.niveles.join("\n📖 ")}\n\nCada nivel está diseñado para brindar la mejor educación según la edad y necesidades de nuestros estudiantes.`
  }

  // Agradecimientos
  if (message.includes("gracias") || message.includes("muchas gracias") || message.includes("te agradezco")) {
    return "¡De nada! Es un placer ayudarte. Si tienes más preguntas sobre el colegio o Monteros, no dudes en consultarme."
  }

  // Respuesta por defecto - "no lo sé, estoy en proceso"
  return getRandomResponse(responses.noSe)
}

// Función para obtener respuesta aleatoria
function getRandomResponse(responseArray) {
  return responseArray[Math.floor(Math.random() * responseArray.length)]
}

// Funciones para el indicador de escritura
function showTypingIndicator() {
  if (typingIndicator && chatMessages) {
    typingIndicator.style.display = "flex"
    chatMessages.scrollTop = chatMessages.scrollHeight
  }
}

function hideTypingIndicator() {
  if (typingIndicator) {
    typingIndicator.style.display = "none"
  }
}
