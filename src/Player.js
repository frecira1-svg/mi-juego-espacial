import Entity from './Entity.js';
import Projectile from './Projectile.js';

export default class Player extends Entity {
    constructor(gameWidth, gameHeight) {
        super(); 
        this.gameWidth = gameWidth;
        this.gameHeight = gameHeight;
        this.width = 60;  // Subimos un poco el tamaño para que la nave se vea mejor
        this.height = 60;
        this.x = 100; 
        this.y = 200;
        this.speed = 0;
        this.maxSpeed = 5;
    }

    shoot() {
        return new Projectile(this.x + this.width, this.y + this.height / 2);
    }

    update(input) {
        if (input.includes('ArrowRight')) this.speed = this.maxSpeed;
        else if (input.includes('ArrowLeft')) this.speed = -this.maxSpeed;
        else this.speed = 0;

        this.x += this.speed;

        if (input.includes('ArrowUp')) this.y -= this.maxSpeed;
        if (input.includes('ArrowDown')) this.y += this.maxSpeed;

        if (this.x < 0) this.x = 0;
        if (this.x > this.gameWidth - this.width) this.x = this.gameWidth - this.width;
        if (this.y < 0) this.y = 0;
        if (this.y > this.gameHeight - this.height) this.y = this.gameHeight - this.height;
    }

   draw(ctx, image) {
    // Verificamos si la imagen existe, cargó bien y no está rota
    if (image && image.complete && image.naturalWidth !== 0) {
        ctx.drawImage(image, this.x, this.y, this.width, this.height);
    } else {
        // RESPALDO: Si la imagen falla, dibujamos el cuadro verde
        ctx.fillStyle = '#00ff00';
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        // Detalle de la cabina para que no sea solo un cuadro
        ctx.fillStyle = 'white';
        ctx.fillRect(this.x + this.width - 10, this.y + this.height/2 - 5, 10, 10);
    }
}
}