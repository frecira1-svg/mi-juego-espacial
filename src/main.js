import Game from './Game.js';
import InputHandler from './InputHandler.js'; // 1. IMPORTAR EL MANEJADOR

window.addEventListener('load', function() {
    const canvas = document.getElementById('canvas1');
    const ctx = canvas.getContext('2d');
    
    canvas.width = 800;
    canvas.height = 500;

    const game = new Game(canvas.width, canvas.height);
    const input = new InputHandler(); // 2. CREAR LA INSTANCIA DE INPUT

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 3. PASAR LAS TECLAS AL JUEGO
        // Ahora game.update() recibirá las teclas y no dará error "undefined"
        game.update(input.keys); 
        
        game.draw(ctx); 
        requestAnimationFrame(animate); 
    }
    
    animate(); 
});