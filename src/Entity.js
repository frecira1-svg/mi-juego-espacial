export default class Entity {
    constructor(x, y, width, height) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.vx = 0; // Velocidad en X
        this.vy = 0; // Velocidad en Y
    }

    // Método que será compartido por todos
    draw(ctx) {
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}