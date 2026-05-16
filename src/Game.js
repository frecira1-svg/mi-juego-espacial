import Player from './Player.js';
import Enemy from './Enemy.js';

export default class Game {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.player = new Player(this.width, this.height);
        this.projectiles = [];
        this.enemies = []; 
        this.enemyTimer = 0;
        this.enemyInterval = 1000; 
        this.score = 0;
        this.lives = 3;         
        this.gameOver = false;  
        this.highScore = localStorage.getItem('highScore') || 0; 

        // --- CARGA DE IMÁGENES ---
        this.playerImage = new Image();
        this.playerImage.src = './assets/player.png'; // Ruta a tu archivo local
        this.enemyImage = new Image();
        this.enemyImage.src = './assets/enemy.png'; // Ruta a tu archivo local
    }

    update(input) {
        if (this.gameOver || !input) return;

        this.player.update(input);
        
        // Dificultad progresiva
        this.enemyInterval = Math.max(300, 1000 - (this.score * 0.5));

        // Disparar con Espacio
        if (input.includes(' ')) {
            const p = this.player.shoot();
            if (p) this.projectiles.push(p);
            input.splice(input.indexOf(' '), 1);
        }

        // Generar enemigos
        if (this.enemyTimer > this.enemyInterval) {
            this.enemies.push(new Enemy(this.width, this.height));
            this.enemyTimer = 0;
        } else {
            this.enemyTimer += 16; 
        }

        this.enemies.forEach(enemy => {
            enemy.update();

            // Colisión Jugador vs Enemigo
            if (this.checkCollision(this.player, enemy)) {
                enemy.markedForDeletion = true; 
                this.lives--;
                if (this.lives <= 0) {
                    this.gameOver = true;
                    this.checkHighScore();
                }
            }

            // Colisión Proyectil vs Enemigo
            this.projectiles.forEach(projectile => {
                if (this.checkCollision(projectile, enemy)) {
                    enemy.markedForDeletion = true;
                    projectile.markedForDeletion = true;
                    this.score += 10;
                    this.playExplosionSound();
                }
            });
        });

        this.projectiles.forEach(p => p.update());

        // Limpiar objetos marcados
        this.enemies = this.enemies.filter(e => !e.markedForDeletion);
        this.projectiles = this.projectiles.filter(p => !p.markedForDeletion);
    }

    checkHighScore() {
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('highScore', this.highScore);
        }
    }

    checkCollision(rect1, rect2) {
        return (
            rect1.x < rect2.x + rect2.width &&
            rect1.x + rect1.width > rect2.x &&
            rect1.y < rect2.y + rect2.height &&
            rect1.y + rect1.height > rect2.y
        );
    }

    draw(ctx) {
        // 1. Limpiar pantalla con fondo negro total
        ctx.fillStyle = 'black';
        ctx.fillRect(0, 0, this.width, this.height);

        // 2. Dibujar Jugador (usando la variable correcta)
        if (this.player) {
            this.player.draw(ctx, this.playerImage);
        }

        // 3. Dibujar Enemigos
        this.enemies.forEach(e => {
            e.draw(ctx, this.enemyImage); 
        });

        // 4. Dibujar Proyectiles
        this.projectiles.forEach(p => p.draw(ctx));

        // 5. Interfaz de usuario
        ctx.fillStyle = 'white';
        ctx.font = '20px Arial';
        ctx.textAlign = 'left';
        ctx.fillText('Puntaje: ' + this.score, 20, 40);
        ctx.fillText('Vidas: ' + '❤️'.repeat(Math.max(0, this.lives)), 20, 70);
        
        ctx.fillStyle = 'yellow';
        ctx.fillText('Récord: ' + this.highScore, 20, 100);

        if (this.gameOver) {
            this.drawGameOver(ctx);
        }
    }

    drawGameOver(ctx) {
        ctx.fillStyle = 'rgba(0,0,0,0.8)';
        ctx.fillRect(0, 0, this.width, this.height);
        ctx.fillStyle = 'white';
        ctx.textAlign = 'center';
        ctx.font = '50px Arial';
        ctx.fillText('GAME OVER', this.width / 2, this.height / 2);
    }

    playExplosionSound() {
        // Sonido rápido de explosión
        const audio = new Audio('https://www.soundjay.com/buttons/sounds/button-10.mp3');
        audio.volume = 0.1;
        audio.play().catch(() => {});
    }
}