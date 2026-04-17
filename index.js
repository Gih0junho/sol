// ================= MQTT =================
const broker = "broker.hivemq.com";
const port = 8000;

const client = new Paho.MQTT.Client(
    broker,
    port,
    "web_" + Math.random()
);

client.onConnectionLost = (response) => {
    console.log("Conexão perdida:", response.errorMessage);
};

client.onMessageArrived = (message) => {
    console.log("Recebido:", message.destinationName, message.payloadString);
};

// conectar
client.connect({
    onSuccess: () => {
        console.log("Conectado ao broker MQTT");

        // escuta tudo da casa
        client.subscribe("casa/lampadas/#");
    }
});

// enviar mensagem MQTT
function enviar(topico, texto) {
    const message = new Paho.MQTT.Message(texto);
    message.destinationName = topico;
    client.send(message);
}

// ================= FUNÇÕES =================

function ligar(comodo) {
    const astro = document.getElementById(
        comodo === "sala" ? "astroSala" : "astroCozinha"
    );

    astro.classList.remove("lua");
    astro.classList.add("sol");

    astro.classList.remove("descer");
    astro.classList.add("subir");

    enviar("casa/lampadas/" + comodo, "ligar");
}

function desligar(comodo) {
    const astro = document.getElementById(
        comodo === "sala" ? "astroSala" : "astroCozinha"
    );

    astro.classList.remove("subir");
    astro.classList.add("descer");

    setTimeout(() => {
        astro.classList.remove("sol");
        astro.classList.add("lua");

        astro.classList.remove("descer");
        astro.classList.add("subir");
    }, 700);

    enviar("casa/lampadas/" + comodo, "desligar");
}