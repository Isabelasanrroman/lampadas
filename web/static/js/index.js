let clienteWeb = null
let conectado = false

const clienteId = "WebClient_" + Math.floor(Math.random() * 100000)

clienteWeb = new Paho.MQTT.Client(
    "broker.hivemq.com",
    8884,
    clienteId
)

clienteWeb.onConnectionLost = function (responseObject) {
    conectado = false
    console.log("Conexão perdida:", responseObject.errorMessage)
}

clienteWeb.connect({
    useSSL: true,
    onSuccess: function () {
        conectado = true
        console.log("Conexão OK")
        alert("Conectado ao MQTT!")
    },
    onFailure: function (erro) {
        conectado = false
        console.log("Conexão falhou:", erro)
        alert("Falha ao conectar no MQTT!")
    }
})

function ligarLampada(comodo) {

    if (!conectado) {
        alert("Ainda não conectou no MQTT! Aguarde...")
        return
    }

    document.getElementById("lp-" + comodo).classList.add("acesa")

    const msg = new Paho.MQTT.Message("1")
    msg.destinationName = "senai510/lampada/" + comodo + "/ligar"
    clienteWeb.send(msg)
}

function desligarLampada(comodo) {

    if (!conectado) {
        alert("Ainda não conectou no MQTT! Aguarde...")
        return
    }

    document.getElementById("lp-" + comodo).classList.remove("acesa")

    const msg = new Paho.MQTT.Message("0")
    msg.destinationName = "senai510/lampada/" + comodo + "/desligar"
    clienteWeb.send(msg)
}

function ligarTodas() {
    ligarLampada("sala")
    ligarLampada("cozinha")
    ligarLampada("quarto1")
    ligarLampada("quarto2")
}

function desligarTodas() {
    desligarLampada("sala")
    desligarLampada("cozinha")
    desligarLampada("quarto1")
    desligarLampada("quarto2")
}