import { Subscriber } from "./Subscriber";
import { YouTubeChannel } from "./YouTubeChannel";

//==================================================
// CLIENTE
// Punto de entrada del programa.
// Aquí se crean los objetos y se prueba
// el patrón Observer.
//==================================================

// Crear el Subject (Canal)
const channel =
    new YouTubeChannel(
        "Viajando por el Mundo"
    );

// Crear los Observers (Suscriptores)
const franco =
    new Subscriber("Franco");

const jose =
    new Subscriber("Jose");

const luis =
    new Subscriber("Luis");
const andres =
    new Subscriber("Andres");

//==================================================
// Registrar observadores
//==================================================
channel.subscribe(franco);
channel.subscribe(jose);
channel.subscribe(luis);

//==================================================
// Publicar primer video
// Todos los suscriptores serán notificados.
//==================================================
channel.uploadVideo(
    "Visitando Japón"
);

console.log("\n");

//==================================================
// Jose deja de seguir el canal.
//==================================================
channel.unsubscribe(jose);

//==================================================
// Publicar segundo video
// Solo Franco y Luis recibirán la notificación.
//==================================================
channel.uploadVideo(
    "Explorando Tokio de Noche");

channel.subscribe(andres);

channel.uploadVideo(
    "De regreso a casa");