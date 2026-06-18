import { Observer } from "./Observer";

//==================================================
// SUBJECT
// Representa un canal de YouTube.
// Mantiene una lista de observadores y los
// notifica cuando publica un nuevo video.
//==================================================

export class YouTubeChannel {

    // Lista de observadores suscritos al canal
    private subscribers: Observer[] = [];

    // Nombre del canal
    constructor(private name: string) {}

    //==================================================
    // SUBSCRIBE
    // Agrega un observador a la lista.
    //==================================================
    subscribe(observer: Observer): void {

        this.subscribers.push(observer);

        console.log(
            `Nuevo suscriptor al canal ${this.name}`
        );
    }

    //==================================================
    // UNSUBSCRIBE
    // Elimina un observador de la lista.
    //==================================================
    unsubscribe(observer: Observer): void {

        this.subscribers =
            this.subscribers.filter(
                sub => sub !== observer
            );

        console.log(
            `Un suscriptor se ha dado de baja del canal ${this.name}`
        );
    }

    //==================================================
    // UPLOAD VIDEO
    // Simula la publicación de un nuevo video.
    //==================================================
    uploadVideo(videoTitle: string): void {

        console.log(
            `\nCanal ${this.name} ha subido un nuevo video: ${videoTitle}`
        );

        //==================================================
        // Recorre todos los observadores registrados
        // y los notifica del nuevo video.
        //==================================================
        for (const subscriber of this.subscribers) {

            subscriber.notify(videoTitle);
        }
    }
}