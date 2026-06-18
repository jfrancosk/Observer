# Patrón de Diseño Observer en TypeScript

## Integrantes

* Jose Franco Roca
* (Agregar integrantes si corresponde)

---

# 1. Introducción

El patrón Observer es un patrón de diseño de comportamiento que define una dependencia de uno a muchos entre objetos. Cuando el estado de un objeto cambia, todos los objetos que dependen de él son notificados automáticamente.

Este patrón permite reducir el acoplamiento entre los componentes de un sistema, ya que el objeto principal no necesita conocer detalles específicos de los objetos que reciben las notificaciones.

---

# 2. Problema a Resolver

Supongamos que existe un canal de YouTube que publica nuevos videos.

Cada vez que se sube un video, todos los suscriptores deben recibir una notificación.

Sin el patrón Observer, el canal tendría que conocer individualmente a cada suscriptor y enviar las notificaciones manualmente, generando un alto acoplamiento entre las clases.

El patrón Observer permite que los suscriptores se registren en el canal y reciban automáticamente las notificaciones cuando se publique nuevo contenido.

---
# 3. Codigos Fuentes
1 Observer.ts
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

2 Subscriber.ts
import { Observer } from "./Observer";

//==================================================
// CONCRETE OBSERVER
// Representa a un suscriptor que recibirá
// notificaciones del canal.
//==================================================

export class Subscriber implements Observer {

    // Nombre del suscriptor
    constructor(private name: string) {}

    //==================================================
    // NOTIFY
    // Se ejecuta cuando el canal publica un video.
    //==================================================
    notify(videoTitle: string): void {

        console.log(
            `${this.name} ha sido notificado: Nuevo video -> ${videoTitle}`
        );
    }
}

3 YouTubeChannel.ts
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


4 index.ts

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
    "Explorando Tokio de Noche"
);

# 4. Aplicación del Patrón Observer

En este proyecto se simula un sistema de suscripción a un canal de YouTube.

## Participantes del Patrón

### Observer

Archivo:

```text
Observer.ts
```

Define la interfaz que deben implementar todos los observadores.

Método principal:

```ts
notify(videoTitle: string): void
```

---

### Concrete Observer

Archivo:

```text
Subscriber.ts
```

Representa a los usuarios suscritos al canal.

Implementa la interfaz Observer y recibe las notificaciones mediante el método notify().

---

### Subject / Concrete Subject

Archivo:

```text
YouTubeChannel.ts
```

Representa el canal de YouTube.

Responsabilidades:

* Registrar observadores.
* Eliminar observadores.
* Mantener una lista de suscriptores.
* Notificar a todos los observadores cuando se publica un video.

Métodos principales:

```ts
subscribe()
unsubscribe()
uploadVideo()
```

---

### Client

Archivo:

```text
index.ts
```

Es el punto de entrada del programa.

Aquí se crean los objetos y se prueba el funcionamiento del patrón Observer.

---

# 5. Funcionamiento del Sistema

## Paso 1

Se crea un canal de YouTube.

```ts
const channel =
    new YouTubeChannel(
        "Viajando por el Mundo"
    );
```

---

## Paso 2

Se crean los observadores.

```ts
const franco =
    new Subscriber("Franco");

const jose =
    new Subscriber("Jose");

const luis =
    new Subscriber("Luis");
```

---

## Paso 3

Los observadores se registran en el canal.

```ts
channel.subscribe(franco);
channel.subscribe(jose);
channel.subscribe(luis);
```

---

## Paso 4

El canal publica un nuevo video.

```ts
channel.uploadVideo(
    "Visitando Japón"
);
```

---

## Paso 5

Todos los observadores reciben una notificación.

```text
Franco ha sido notificado
Jose ha sido notificado
Luis ha sido notificado
```

---

## Paso 6

Un observador deja de seguir el canal.

```ts
channel.unsubscribe(jose);
```

---

## Paso 7

Se publica un nuevo video.

```ts
channel.uploadVideo(
    "Explorando Tokio de Noche"
);
```

---

## Paso 8

Solo los observadores registrados reciben la notificación.

```text
Franco ha sido notificado
Luis ha sido notificado
```

---


