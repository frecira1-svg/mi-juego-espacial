export default class InputHandler {
    constructor() {
        this.keys = []; // Lista de teclas activas

        // Escuchamos cuando se presiona una tecla
        window.addEventListener('keydown', (e) => {
            if ((e.key === ' ' ||
                 e.key === 'ArrowDown' || 
                 e.key === 'ArrowUp' || 
                 e.key === 'ArrowLeft' || 
                 e.key === 'ArrowRight') &&
                this.keys.indexOf(e.key) === -1) {
                this.keys.push(e.key);
            }
        });

        // Escuchamos cuando se suelta la tecla
        window.addEventListener('keyup', (e) => {
            if (e.key === ' ' ||
                e.key === 'ArrowDown' || 
                e.key === 'ArrowUp' || 
                e.key === 'ArrowLeft' || 
                e.key === 'ArrowRight') {
                this.keys.splice(this.keys.indexOf(e.key), 1);
            }
        });
    }
}