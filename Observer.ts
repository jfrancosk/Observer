//==================================================
// INTERFAZ OBSERVER
// Define el contrato que todos los observadores
// deben implementar.
//==================================================

export interface Observer {

    // Método que será llamado cuando el Subject
    // tenga una actualización.
    notify(videoTitle: string): void;
}