let clienteWeb = null
let conectado = false

const clienteId = "WebClient_" + Math.floor(Math.random() * 100000)

clienteWeb = new Paho.MQTT.Client(
    "broker.hivemq.com",
    8884,
    clienteId
)

// ===== FUNÇÃO DE VIBRAÇÃO =====
function vibrar() {
    if (navigator.vibrate) {
        navigator.vibrate(70) // vibração curtinha
    }
}

// ===== PERDA DE CONEXÃO =====
clienteWeb.onConnectionLost = function (responseObject) {
    conectado = false
    console.log("Conexão perdida:", responseObject.errorMessage)
}

// ===== CONECTAR MQTT =====
clienteWeb.connect({
    useSSL: true,
    onSuccess: function () {
        conectado = true
        console.log("Conectado ao MQTT!")
    },
    onFailure: function (erro) {
        conectado = false
        console.log("Falha ao conectar no MQTT:", erro)
    }
})

// ===== FUNÇÃO PARA ENVIAR MQTT =====
function enviarMensagem(topico, valor) {
    if (!conectado) {
        console.log("Ainda não conectado no MQTT...")
        return
    }

    const msg = new Paho.MQTT.Message(valor)
    msg.destinationName = topico
    clienteWeb.send(msg)

    console.log("Enviado:", topico)
}

// ===== CONTROLE INDIVIDUAL =====
function ligarLampada(comodo) {
    vibrar()

    document.getElementById("lp-" + comodo).classList.add("acesa")
    enviarMensagem("senai510/lampada/" + comodo + "/ligar", "1")
}

function desligarLampada(comodo) {
    vibrar()

    document.getElementById("lp-" + comodo).classList.remove("acesa")
    enviarMensagem("senai510/lampada/" + comodo + "/desligar", "0")
}

// ===== CONTROLE GERAL =====
function ligarTodas() {
    vibrar()

    ligarLampada("sala")
    ligarLampada("cozinha")
    ligarLampada("quarto1")
    ligarLampada("quarto2")
}

function desligarTodas() {
    vibrar()

    desligarLampada("sala")
    desligarLampada("cozinha")
    desligarLampada("quarto1")
    desligarLampada("quarto2")
}