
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


// 💡 LIGAR INDIVIDUAL
function ligar(comodo) {
    if (!conectado) {
        console.log("Ainda não conectou")
        return
    }

    document.getElementById("lp-" + comodo).classList.add('acesa')

    const msg = new Paho.MQTT.Message('')
    msg.destinationName = `senai510/lampada/${comodo}/ligar`
    clienteWeb.send(msg)
}

// 💡 DESLIGAR INDIVIDUAL
function desligar(comodo) {
    if (!conectado) {
        console.log("Ainda não conectou")
        return
    }

    document.getElementById("lp-" + comodo).classList.remove('acesa')

    const msg = new Paho.MQTT.Message('')
    msg.destinationName = `senai510/lampada/${comodo}/desligar`
    clienteWeb.send(msg)
}



function ligarTodas() {
    if (!conectado) {
        console.log("Ainda não conectou")
        return
    }

    const msg = new Paho.MQTT.Message('')
    msg.destinationName = "senai510/lampada/ligar"
    clienteWeb.send(msg)

    // efeito visual
    document.querySelectorAll('.lampada')
        .forEach(l => l.classList.add('acesa'))
}

function desligarTodas() {
    if (!conectado) {
        console.log("Ainda não conectou")
        return
    }

    const msg = new Paho.MQTT.Message('')
    msg.destinationName = "senai510/lampada/desligar"
    clienteWeb.send(msg)

    document.querySelectorAll('.lampada')
        .forEach(l => l.classList.remove('acesa'))
}


function ativarAlerta() {
    if (!conectado) {
        console.log("Ainda não conectou")
        return
    }

    // tocar som
    const som = document.getElementById("alertSound")
    if (som) {
        som.currentTime = 0
        som.play().catch(() => console.log("Som bloqueado pelo navegador"))
    }

    let estado = false

    const intervalo = setInterval(() => {
        estado = !estado

        const msg = new Paho.MQTT.Message('')
        
        if (estado) {
            msg.destinationName = "senai510/lampada/todas/ligar"

            // efeito visual
            document.querySelectorAll('.lampada')
                .forEach(l => l.classList.add('acesa'))
        } else {
            msg.destinationName = "senai510/lampada/todas/desligar"

            document.querySelectorAll('.lampada')
                .forEach(l => l.classList.remove('acesa'))
        }

        clienteWeb.send(msg)

    }, 400)

    setTimeout(() => {
        clearInterval(intervalo)

        // garante que termina desligado
        const msgFinal = new Paho.MQTT.Message('')
        msgFinal.destinationName = "senai510/lampada/todas/desligar"
        clienteWeb.send(msgFinal)

        document.querySelectorAll('.lampada')
            .forEach(l => l.classList.remove('acesa'))

    }, 5000)
}

