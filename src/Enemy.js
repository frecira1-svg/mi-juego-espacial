import Entity from './Entity.js';

export default class Enemy extends Entity {
    constructor(gameWidth, gameHeight) {
        super();
        this.gameWidth = gameWidth;
        this.gameHeight = gameHeight;
        this.width = 60;
        this.height = 60;
        this.x = this.gameWidth; // Aparece justo fuera de la pantalla a la derecha
        this.y = Math.random() * (this.gameHeight - this.height); // Altura aleatoria
        this.speedX = Math.random() * 2 + 2; // Velocidad aleatoria entre 1 y 3
        this.markedForDeletion = false;
    }

    update() {
        this.x -= this.speedX; // Se mueve hacia la izquierda
        // Si sale de la pantalla por la izquierda, lo marcamos para borrar
        if (this.x + this.width < 0) this.markedForDeletion = true;
    }

   // En Enemy.js
draw(ctx, image) {
    if (image && image.complete && image.naturalWidth !== 0) {
        ctx.drawImage(image, this.x, this.y, this.width, this.height);
    } else {
        // RESPALDO: Cuadro rojo si la nave enemiga falla
        ctx.fillStyle = '#ff0000';
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}
}