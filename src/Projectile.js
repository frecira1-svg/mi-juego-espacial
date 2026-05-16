import Entity from './Entity.js';

export default class Projectile extends Entity {
    constructor(x, y) {
        super(x, y, 10, 5); // Enviamos los datos a Entity
        this.x = x;         // Aseguramos la posición local
        this.y = y;
        this.width = 15;    // Un poco más grande para verlo mejor
        this.height = 8;
        this.speed = 10;
        this.markedForDeletion = false;
    }

    update() {
        this.x += this.speed;
        if (this.x > 800) this.markedForDeletion = true;
    }

    // En Projectile.js (método draw)
draw(ctx) {
    ctx.fillStyle = '#ecec20'; // Amarillo neón
    ctx.beginPath();
    ctx.arc(this.x, this.y, 3, 0, Math.PI * 2); // Una bala circular pequeña
    ctx.fill();
    
    // Un pequeño brillo alrededor
    ctx.shadowBlur = 10;
    ctx.shadowColor = 'yellow';
}
}