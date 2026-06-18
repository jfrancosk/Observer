import { Observer } from "./Observer";

//==================================================
// CONCRETE OBSERVER
// Representa a un suscriptor que recibirá
// notificaciones del canal.
//==================================================

export class Subscriber implements Observer {

    // Nombre del suscriptor
    constructor(private name: string) {
        
    }

    notify(videoTitle: string): void {

        console.log(
            `${this.name} ha sido notificado: Nuevo video -> ${videoTitle}`
        );
    }
}